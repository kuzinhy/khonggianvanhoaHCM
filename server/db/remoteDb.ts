import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Remote persistence for Vercel Serverless (private Vercel Blob store).
// Serverless filesystem (/var/task) is read-only; writable files live in /tmp:
//   - cold start: download latest blob -> /tmp/<filename> (fallback: bundled data/<filename>)
//   - after each mutating request: upload modified /tmp files back to Vercel Blob

const BLOB_PREFIX = 'hcm-space-db/';
const DB_FILENAME = 'hcm_space.db';
const JSON_FILES = ['community-submissions.json', 'site-navigation.json'] as const;

export function isVercelServerless(): boolean {
  return Boolean(process.env.VERCEL);
}

export function remoteDbFilePath(): string {
  return path.join(os.tmpdir(), DB_FILENAME);
}

export function remoteDataFilePath(filename: string): string {
  return isVercelServerless()
    ? path.join(os.tmpdir(), filename)
    : path.resolve('data', filename);
}

function bundledDataCandidates(filename: string): string[] {
  return [
    path.resolve('data', filename),
    path.resolve('/var/task/data', filename),
    path.resolve(process.cwd(), 'data', filename),
  ];
}

let readyPromise: Promise<void> | null = null;

export function ensureRemoteDbReady(): Promise<void> {
  if (!readyPromise) {
    readyPromise = doEnsureAllRemoteFiles().catch((err) => {
      readyPromise = null;
      throw err;
    });
  }
  return readyPromise;
}

async function restoreSingleFile(filename: string, isBinary: boolean): Promise<void> {
  const target = path.join(os.tmpdir(), filename);
  if (fs.existsSync(target) && fs.statSync(target).size > 0) return;

  // 1) Try latest snapshot from Vercel Blob
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token) {
    try {
      const { list, get } = await import('@vercel/blob');
      const { blobs } = await list({ prefix: BLOB_PREFIX, token });
      const latest = blobs
        .filter((b) => b.pathname.endsWith(filename))
        .sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt))[0];

      if (latest) {
        const result = await get(latest.pathname, {
          access: 'private',
          token,
          useCache: false,
        });
        if (result && result.statusCode === 200 && result.stream) {
          const chunks: Buffer[] = [];
          const reader = result.stream.getReader();
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) chunks.push(Buffer.from(value));
          }
          fs.writeFileSync(target, Buffer.concat(chunks));
          console.log(`[remoteDb] restored ${filename} from ${latest.pathname}`);
          return;
        }
      }
    } catch (err) {
      console.warn(`[remoteDb] blob restore failed for ${filename}, trying bundled file:`, err);
    }
  }

  // 2) Fallback: bundled file inside deployment bundle
  for (const candidate of bundledDataCandidates(filename)) {
    try {
      if (fs.existsSync(candidate) && fs.statSync(candidate).size > 0) {
        fs.copyFileSync(candidate, target);
        console.log(`[remoteDb] seeded ${filename} from bundled ${candidate}`);
        return;
      }
    } catch {
      // try next candidate
    }
  }

  // 3) Empty placeholder for SQLite (JSON files will self-seed via router)
  if (isBinary) {
    fs.writeFileSync(target, '');
    console.warn(`[remoteDb] no snapshot found for ${filename}; starting empty`);
  }
}

async function doEnsureAllRemoteFiles(): Promise<void> {
  await restoreSingleFile(DB_FILENAME, true);
  await Promise.all(JSON_FILES.map((f) => restoreSingleFile(f, false)));
}

let persistRunning = false;
let persistPending = false;
const lastPersistedHashes = new Map<string, string>();

function quickSignature(buf: Buffer): string {
  return `${buf.length}:${buf.subarray(0, 64).toString('hex')}:${buf.subarray(Math.max(0, buf.length - 64)).toString('hex')}`;
}

export function persistRemoteDb(): void {
  if (!isVercelServerless()) return;
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  if (persistRunning) {
    persistPending = true;
    return;
  }
  persistRunning = true;
  doPersistAllRemoteFiles()
    .catch((err) => console.error('[remoteDb] persist failed:', err))
    .finally(() => {
      persistRunning = false;
      if (persistPending) {
        persistPending = false;
        persistRemoteDb();
      }
    });
}

/** Đợi đồng bộ xong lên Vercel Blob trước khi đóng HTTP response (tránh serverless freeze). */
export async function persistRemoteDbNow(): Promise<void> {
  if (!isVercelServerless()) return;
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    await doPersistAllRemoteFiles();
  } catch (err) {
    console.error('[remoteDb] persistNow failed:', err);
  }
}

async function persistFileIfChanged(filename: string, contentType: string): Promise<void> {
  const file = path.join(os.tmpdir(), filename);
  if (!fs.existsSync(file) || fs.statSync(file).size === 0) return;

  const body = fs.readFileSync(file);
  const sig = quickSignature(body);
  if (lastPersistedHashes.get(filename) === sig) return;

  const { put } = await import('@vercel/blob');
  await put(`${BLOB_PREFIX}latest-${filename}`, body, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });
  lastPersistedHashes.set(filename, sig);
  console.log(`[remoteDb] persisted ${filename} (${body.length} bytes)`);
}

async function doPersistAllRemoteFiles(): Promise<void> {
  await persistFileIfChanged(DB_FILENAME, 'application/octet-stream');
  for (const jsonFile of JSON_FILES) {
    await persistFileIfChanged(jsonFile, 'application/json');
  }
}
