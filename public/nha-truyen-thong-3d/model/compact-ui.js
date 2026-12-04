// Keep controls available without covering the architecture.
export function mountCompactUI(){
 const style=document.createElement('style');style.textContent=`
 body header,body.focus-mode header{left:16px;top:16px;right:auto;max-width:calc(100% - 300px)}
 body header small,body header p{display:none}
 body header h1,body.focus-mode header h1,body.inside-view header h1{font-size:18px;line-height:1.25;margin:0;letter-spacing:0}
 body .tour-nav{left:16px;top:56px;bottom:auto;right:auto;width:208px;padding:0;background:transparent;border:0;box-shadow:none;z-index:4}
 body .tour-nav h2{display:none}.nav-toggle{width:auto;box-shadow:0 3px 15px #244a6512}
 body .tour-links{display:grid;gap:3px;background:#fffffff2;border:1px solid #d9e3eb;border-radius:12px;margin-top:5px;padding:7px;max-height:55vh;overflow:auto}
 body .tour-links[hidden]{display:none!important}body .tour-links button{font-size:14px;min-height:36px;padding:7px 9px;white-space:normal;text-align:left}
 body .note,body.focus-mode .note{top:58px;right:16px;bottom:auto;left:auto;width:260px;max-height:35vh;padding:12px;font-size:14px;line-height:1.45;z-index:4;overflow:auto}
 body .note p{font-size:14px;line-height:1.45}body .note[hidden]{display:none!important}
 .compact-info,.compact-hide{position:fixed;top:14px;right:128px;z-index:5;font-size:14px}
 .compact-hide{right:16px}body button{min-height:36px;padding:7px 11px;font-size:14px;border-radius:9px}
 body .panel{bottom:12px;padding:6px;border-radius:12px;box-shadow:0 3px 18px #17324c10}
 body .controls{gap:4px;flex-wrap:nowrap}body .controls button{min-height:36px;font-size:14px;padding:7px 10px;white-space:nowrap}
 body .hint{display:none}body .entrance-options{bottom:65px;gap:6px}body .entrance-options .visit-entry{min-height:36px;padding:7px 12px;font-size:14px}
 body.inside-view .compact-info{display:none}body.inside-view .compact-hide{top:auto;bottom:24px;right:200px}
 body.minimal-view header,body.minimal-view .tour-nav,body.minimal-view .note,body.minimal-view .compact-info,body.minimal-view .panel,body.minimal-view .entrance-options,body.minimal-view .visit-panel,body.minimal-view .visit-toggle{display:none!important}
 @media(max-width:650px){body header,body.focus-mode header{top:14px;left:12px;max-width:calc(100% - 230px)}body header h1,body.focus-mode header h1,body.inside-view header h1{font-size:15px}
 body .tour-nav{left:12px;top:62px;width:195px}body button,body .tour-links button{min-height:40px}.compact-info,.compact-hide{font-size:13px;padding:7px 9px;top:12px}.compact-info{right:113px}.compact-hide{right:10px}
 body .note,body.focus-mode .note{top:60px;right:10px;width:min(260px,calc(100% - 24px));max-height:33vh}body .panel{bottom:9px;max-width:calc(100% - 18px);overflow-x:auto}body .controls button{min-height:40px;font-size:13px;padding:7px 8px}body .entrance-options{bottom:68px}body .entrance-options .visit-entry{font-size:13px;min-height:40px;padding:7px 9px}
 body.inside-view .compact-hide{bottom:auto;top:12px;right:10px}body.inside-view header{max-width:calc(100% - 130px)}
 }
 `;document.head.append(style);
 const heading=document.querySelector('h1');const lineBreak=heading.querySelector('br');if(lineBreak)lineBreak.replaceWith(document.createTextNode(' · '));
 const nav=document.querySelector('.tour-nav'),links=nav.querySelector('.tour-links');links.id='compact-tour-links';links.hidden=true;
 const menu=document.createElement('button');menu.className='nav-toggle';menu.textContent='Điểm tham quan';menu.setAttribute('aria-controls',links.id);menu.setAttribute('aria-expanded','false');nav.prepend(menu);
 function closeMenu(){links.hidden=true;menu.setAttribute('aria-expanded','false');}menu.onclick=()=>{links.hidden=!links.hidden;menu.setAttribute('aria-expanded',String(!links.hidden));};
 links.addEventListener('click',event=>{if(event.target.closest('button[data-stop]'))closeMenu();});
 const note=document.querySelector('.note');note.id='compact-location-info';note.hidden=true;
 const info=document.createElement('button');info.className='compact-info';info.textContent='Thông tin';info.setAttribute('aria-controls',note.id);info.setAttribute('aria-expanded','false');info.onclick=()=>{note.hidden=!note.hidden;info.setAttribute('aria-expanded',String(!note.hidden));};document.body.append(info);
 const hide=document.createElement('button');hide.className='compact-hide';hide.textContent='Ẩn giao diện';hide.setAttribute('aria-pressed','false');hide.onclick=()=>{const hidden=document.body.classList.toggle('minimal-view');hide.textContent=hidden?'Hiện giao diện':'Ẩn giao diện';hide.setAttribute('aria-pressed',String(hidden));};document.body.append(hide);
 const reset=document.getElementById('reset');reset.textContent='Tổng thể';
 addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.remove('minimal-view');hide.textContent='Ẩn giao diện';hide.setAttribute('aria-pressed','false');closeMenu();note.hidden=true;info.setAttribute('aria-expanded','false');}});
}
