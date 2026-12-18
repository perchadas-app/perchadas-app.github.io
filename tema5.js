/* Perchadas · tema5.js · Muestra el mensaje y el contador encima de la cámara (solo apariencia) */
(function(){
  'use strict';
  var st=document.createElement('style');
  st.textContent='.vmsg,.vcnt{position:absolute;z-index:4;pointer-events:none;display:none;color:#fff;font-weight:700}'+
    '.vmsg{left:14px;right:14px;bottom:16px;text-align:center;font-size:15px;background:rgba(0,0,0,.65);padding:8px 10px;border-radius:12px}'+
    '.vcnt{right:20px;top:18px;font-size:34px;line-height:1.3;color:#ffb020;background:rgba(0,0,0,.55);padding:0 14px;border-radius:14px}'+
    'body.training .vmsg.on,body.training .vcnt{display:block}';
  document.head.appendChild(st);

  function sync(){
    var vf=document.querySelector('.vf');if(!vf)return;
    var m=vf.querySelector('.vmsg'),c=vf.querySelector('.vcnt');
    if(!m){m=document.createElement('div');m.className='vmsg';vf.appendChild(m)}
    if(!c){c=document.createElement('div');c.className='vcnt';vf.appendChild(c)}
    var t=document.getElementById('ms'),n=document.getElementById('ct'),txt=t?t.textContent:'';
    m.textContent=txt;m.classList.toggle('on',!!txt);
    c.textContent=n?n.textContent:'0';
  }
  var ob=new MutationObserver(sync);
  ['ms','ct'].forEach(function(i){var el=document.getElementById(i);if(el)ob.observe(el,{childList:true,characterData:true,subtree:true})});
  setInterval(sync,1000);
  sync();
})();
