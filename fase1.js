(function(){
  var wl=null;
  async function lock(){
    try{
      if(!('wakeLock' in navigator))return;
      if(wl&&!wl.released)return;
      wl=await navigator.wakeLock.request('screen');
    }catch(e){}
  }
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='visible')lock();
  });
  document.addEventListener('click',lock);
  document.addEventListener('touchstart',lock,{passive:true});
  lock();
})();
