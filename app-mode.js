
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
 navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
