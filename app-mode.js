
'use strict';
// Home Screen web apps use iOS system chrome settings; a Safari tab cannot hide it.
const installHelp=document.getElementById('install-help');
const standaloneMedia=matchMedia('(display-mode: standalone)');
const fullscreenMedia=matchMedia('(display-mode: fullscreen)');
function updateAppMode(){
 const installed=navigator.standalone===true||standaloneMedia.matches||fullscreenMedia.matches;
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 installHelp.hidden=!ios||installed;
 if(installHelp.hidden)installHelp.open=false;
}
standaloneMedia.addEventListener?.('change',updateAppMode);
fullscreenMedia.addEventListener?.('change',updateAppMode);
updateAppMode();
if('serviceWorker'in navigator&&location.protocol!=='file:'){
 const hadController=Boolean(navigator.serviceWorker.controller);
 const showUpdateNotice=()=>{
  if(document.getElementById('app-update-banner'))return;
  const bar=document.createElement('div');
  bar.id='app-update-banner';bar.className='app-update-banner';bar.setAttribute('role','status');
  const text=document.createElement('span');text.textContent='Đã có bản cập nhật mới — Tắt app mở lại hoặc bấm Cập nhật.';
  const apply=document.createElement('button');apply.type='button';apply.className='app-update-apply';apply.textContent='Cập nhật';
  apply.addEventListener('click',()=>location.reload());
  const close=document.createElement('button');close.type='button';close.className='app-update-close';close.setAttribute('aria-label','Đóng thông báo');close.textContent='×';
  close.addEventListener('click',()=>bar.remove());
  bar.append(text,apply,close);document.body.append(bar);
 };
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController)showUpdateNotice();});
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  reg.addEventListener('updatefound',()=>{
   const sw=reg.installing;
   sw?.addEventListener('statechange',()=>{if(sw.state==='activated'&&hadController)showUpdateNotice();});
  });
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{});});
 }).catch(()=>{});
}
