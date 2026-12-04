import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Remote SQLite persistence for Vercel Serverless.
// node:sqlite can only write to the ephemeral /tmp filesystem, so we keep a
// snapshot of data/hcm_space.db in a private Vercel Blob store:
//   - cold start: download latest blob -> /tmp/hcm_space.db
//               (fallback: bundled data/hcm_space.db shipped via includeFiles)
//   - after each mutating request: upload /tmp/hcm_space.db back to the blob

const BLOB_PREFIX = 'hcm-space-db/';
const DB_FILENAME = 'hcm_space.db';

export function isVercelServerless(): boolean {
  return Boolean(process.env.VERCEL);
}

export function remoteDbFilePath(): string {
  return path.join(os.tmpdir(), DB_FILENAME);
}

function bundledDbCandidates(): string[] {
  return [
    path.resolve('data', DB_FILENAME),
    path.resolve('/var/task/data', DB_FILENAME),
    path.resolve(process.cwd(), 'data', DB_FILENAME),
  ];
}

let readyPromise: Promise<void> | null = null;

export function ensureRemoteDbReady(): Promise<void> {
  if (!readyPromise) {
    readyPromise = doEnsureRemoteDb().catch((err) => {
      readyPromise = null;
      throw err;
    });
  }
  return readyPromise;
}

async function doEnsureRemoteDb(): Promise<void> {
  const target = remoteDbFilePath();
  if (fs.existsSync(target) && fs.statSync(target).size > 0) return;

  // 1) Latest snapshot from Vercel Blob
  try {
    const { list, get } = await import('@vercel/blob');
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    const { blobs } = await list({ prefix: BLOB_PREFIX, token });
    const latest = blobs
      .filter((b) => b.pathname.endsWith('.db'))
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
        console.log(`[remoteDb] restored snapshot ${latest.pathname}`);
        return;
      }
    }
  } catch (err) {
    console.warn('[remoteDb] blob restore failed, trying bundled snapshot:', err);
  }

  // 2) Bundled snapshot shipped inside the function bundle
  for (const candidate of bundledDbCandidates()) {
    try {
      if (fs.existsSync(candidate) && fs.statSync(candidate).size > 0) {
        fs.copyFileSync(candidate, target);
        console.log(`[remoteDb] seeded from bundled ${candidate}`);
        return;
      }
    } catch {
      // try next candidate
    }
  }

  // 3) Empty database — repositories create their schema lazily
  fs.writeFileSync(target, '');
  console.warn('[remoteDb] no snapshot found; starting with an empty database');
}

let persistRunning = false;
let persistPending = false;

export function persistRemoteDb(): void {
  if (!isVercelServerless()) return;
  if (persistRunning) {
    persistPending = true;
    return;
  }
  persistRunning = true;
  doPersistRemoteDb()
    .catch((err) => console.error('[remoteDb] persist failed:', err))
    .finally(() => {
      persistRunning = false;
      if (persistPending) {
        persistPending = false;
        persistRemoteDb();
      }
    });
}

async function doPersistRemoteDb(): Promise<void> {
  const file = remoteDbFilePath();
  if (!fs.existsSync(file) || fs.statSync(file).size === 0) return;

  // Snapshot the file before any await so concurrent writes are not lost
  // from this upload; a follow-up persist is scheduled via persistPending.
  const body = fs.readFileSync(file);

  const { put } = await import('@vercel/blob');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  await put(`${BLOB_PREFIX}${stamp}-${DB_FILENAME}`, body, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/octet-stream',
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });
  console.log(`[remoteDb] persisted ${body.length} bytes`);
}
