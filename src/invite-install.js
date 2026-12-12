// Browser installation always requires a user gesture and platform confirmation.
export function installedMode(win=window,nav=navigator){
 return nav.standalone===true||['standalone','fullscreen','minimal-ui','window-controls-overlay'].some(mode=>win.matchMedia('(display-mode: '+mode+')').matches);
}
export function installPlatform(nav=navigator){
 const ua=String(nav.userAgent||'');
 const apple=/iPhone|iPad|iPod/i.test(ua)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1);
 const embedded=/WhatsApp|Instagram|FBAN|FBAV|FB_IAB|Line\/|wv\)/i.test(ua);
 return {apple,embedded,android:/Android/i.test(ua)};
}
export function shouldShowInstall(url,installed){
 return !installed&&new URL(url).searchParams.get('invite')==='1';
}
export function installInstructions(platform){
 if(platform.embedded)return 'Open this link in your phone’s browser using the menu: Chrome on Android or Safari on iPhone. Then install from there.';
 if(platform.apple)return 'In Safari, tap Share, choose Add to Home Screen, then tap Add. Open Business English from the new icon.';
 if(platform.android)return 'In Chrome, tap the three-dot menu, then Install app or Add to Home screen. Confirm the installation.';
 return 'In your browser, use Install app or Add to Home screen in the menu if available.';
}
export async function showInviteInstall(){
 const installed=installedMode(),url=new URL(location.href);
 const invited=url.searchParams.get('invite')==='1';
 if(!shouldShowInstall(url.href,installed))return {invited,installed};
 const panel=document.getElementById('inviteInstall'),button=document.getElementById('installApplication'),help=document.getElementById('installHelp'),status=document.getElementById('installStatus'),continueButton=document.getElementById('installContinue');
 const platform=installPlatform();
 const instruction=installInstructions(platform);
 panel.hidden=false;document.body.classList.add('invite-mode');
 help.textContent=instruction;
 button.hidden=platform.apple||platform.embedded;
 // The early listener in index.html retains the install event even before modules load.
 const refresh=()=>{if(window.englishInstallPrompt&&!platform.apple&&!platform.embedded){button.hidden=false;button.textContent='Install Application';status.textContent='Ready to install.'}};
 refresh();
 window.addEventListener('english-install-ready',refresh);
 // Register before continuing: a first-time invitation must become installable
 // while the invitation screen is open, not only after app startup.
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'}).catch(()=>{status.textContent='Installation may be unavailable in this browser. '+instruction});
 let completed=false;
 return new Promise(resolve=>{
  const finish=()=>{if(completed)return;completed=true;window.removeEventListener('english-install-ready',refresh);window.removeEventListener('appinstalled',onInstalled);panel.hidden=true;document.body.classList.remove('invite-mode');url.searchParams.delete('invite');url.hash='home';history.replaceState(history.state,'',url.href);resolve({invited:true,installed:installedMode()})};
  const onInstalled=()=>{window.englishInstallPrompt=null;button.hidden=true;status.textContent='Installation completed. Open the new Business English icon on your home screen.';continueButton.textContent='Continue in browser'};
  window.addEventListener('appinstalled',onInstalled);
  button.onclick=async()=>{
   const prompt=window.englishInstallPrompt;
   if(!prompt){status.textContent=instruction;return}
   button.disabled=true;
   try{window.englishInstallPrompt=null;await prompt.prompt();const choice=await prompt.userChoice;if(choice?.outcome==='accepted'){status.textContent='Installation accepted. Open the new icon when your phone finishes.';button.hidden=true}else{status.textContent='Installation was not completed. You can try the browser menu or continue in your browser.';button.hidden=true}}
   catch{status.textContent=instruction}
   finally{button.disabled=false}
  };
  continueButton.onclick=finish;
 });
}
