/* Perchadas - tema3: llama animada y pestañas de Tops con identidad propia */
(function(){
'use strict';
function safe(n,f){try{f()}catch(e){console.warn('tema3 '+n,e)}}
var G=function(i){return document.getElementById(i)};

/* ================= LLAMA ================= */
function flame(n,s,still){
  n=+n||0;var tier=n<=0?0:n<7?1:n<30?2:3,w=Math.round(s*.8),b=tier==3,o;
  var pO=b?'g3bo':'g3o',pM=b?'g3bm':'g3m',pC=b?'g3bc':'g3c';
  o='<svg class="fl t'+tier+(still?' st':'')+'" width="'+w+'" height="'+s+'" viewBox="0 0 24 30" aria-hidden="true">'
   +'<g class="fo"><path d="M12 1C13 6 20 9 20 18C20 24 16.5 28.5 12 28.5C7.5 28.5 4 24 4 18C4 14.5 6 12 8 10C8.2 12.5 9.4 13.6 10.6 13.6C10.2 9 9.5 5 12 1Z" fill="url(#'+pO+')"/></g>'
   +'<g class="fm"><path d="M12 9C12.8 12.5 16.5 14.5 16.5 19.5C16.5 23.5 14.5 26 12 26C9.5 26 7.5 23.5 7.5 19.5C7.5 17 8.8 15.5 10 14.2C10.3 15.8 11 16.4 11.7 16.4C11.4 13.5 11 11 12 9Z" fill="url(#'+pM+')"/></g>'
   +'<g class="fc"><path d="M12 17C12.6 19 14.3 19.8 14.3 22.3C14.3 24.2 13.3 25.5 12 25.5C10.7 25.5 9.7 24.2 9.7 22.3C9.7 20.8 10.8 19.6 12 17Z" fill="url(#'+pC+')"/></g>';
  if(tier>=2)o+='<circle class="fs a" cx="9" cy="8" r="1" fill="'+(b?'#bfeaff':'#ffd34d')+'"/><circle class="fs b" cx="16" cy="10" r="0.9" fill="'+(b?'#fff':'#ffb020')+'"/>';
  return o+'</svg>';
}
window.flame3=flame;
function defs(){
  if(G('defs3'))return;
  var g=function(id,a){return '<linearGradient id="'+id+'" x1="0" y1="1" x2="0" y2="0">'+a.map(function(x,i){return '<stop offset="'+x[0]+'" stop-color="'+x[1]+'"/>'}).join('')+'</linearGradient>'};
  var d=document.createElement('div');d.id='defs3';
  d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
   +g('g3o',[[0,'#ff3a00'],[.5,'#ff8a14'],[1,'#ffcf40']])+g('g3m',[[0,'#ff8a14'],[.6,'#ffd23a'],[1,'#fff1a0']])+g('g3c',[[0,'#ffe27a'],[1,'#ffffff']])
   +g('g3e',[[0,'#5a2a14'],[1,'#b8602a']])
   +g('g3bo',[[0,'#1237ff'],[.5,'#2f8cff'],[1,'#8fd8ff']])+g('g3bm',[[0,'#2f8cff'],[.6,'#8fe0ff'],[1,'#e6fbff']])+g('g3bc',[[0,'#cfefff'],[1,'#ffffff']])
   +'</defs></svg>';
  document.body.insertBefore(d,document.body.firstChild);
}

var CSS=''
+'.fl{display:inline-block;vertical-align:middle;overflow:visible;flex:none}'
+'.fl .fo,.fl .fm,.fl .fc{transform-origin:12px 28px;transform-box:view-box}'
+'.fl .fo{animation:flk 1.1s ease-in-out infinite}.fl .fm{animation:flk 0.8s ease-in-out infinite reverse}.fl .fc{animation:flk 0.6s ease-in-out infinite}'
+'@keyframes flk{0%,100%{transform:scale(1,1) skewX(0)}25%{transform:scale(.95,1.08) skewX(-4deg)}50%{transform:scale(1.04,.95) skewX(3deg)}75%{transform:scale(.97,1.06) skewX(4deg)}}'
+'.fl.t1{filter:drop-shadow(0 0 3px rgba(255,120,20,.75))}.fl.t2{filter:drop-shadow(0 0 6px rgba(255,140,20,.95))}.fl.t3{filter:drop-shadow(0 0 7px rgba(80,170,255,.95))}'
+'.fl.t0{opacity:.55;filter:saturate(.55) drop-shadow(0 0 2px rgba(255,120,20,.4))}'
+'.fl .fs{animation:fs3 1.5s ease-out infinite}.fl .fs.b{animation-delay:-.7s}@keyframes fs3{0%{transform:translateY(4px);opacity:0}30%{opacity:1}100%{transform:translateY(-9px);opacity:0}}'
+'.tr .fl *,.fl.st *{animation:none!important}'
+'.chip .fl,.cel-chips .fl,.k .fl{margin:-3px 1px -3px 0}'
/* numeros: tipografia sin cero tachado */
+'.k b,.chip b,.tr b,.pd .vl,.pd .base,.big,.xpop,.cel-chips b,.u3,.tbn .tn{font-family:"Rajdhani",system-ui,sans-serif!important;font-weight:700!important;letter-spacing:.5px}'
+'.big{font-size:112px!important}.pd .base{font-size:30px!important}.chip b{font-size:16px!important}.k b{font-size:19px!important}.cel-chips b{font-size:18px!important}'
/* pestañas de Tops */
+'#tp[data-tab=best]{--ta:#ff7a1a;--tar:255,122,26}#tp[data-tab=total]{--ta:#3ddc97;--tar:61,220,151}#tp[data-tab=xp]{--ta:#5aa8ff;--tar:90,168,255}#tp[data-tab=rp]{--ta:#c78bff;--tar:199,139,255}'
+'#tp .row.tbs{gap:6px}#tp .row.tbs button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:12px!important;letter-spacing:.4px!important;padding:9px 2px 8px!important}'
+'#tp .row.tbs button .ti{display:flex;height:24px;align-items:center;color:inherit}'
+'#tp .row.tbs button:not(.g){background:linear-gradient(180deg,var(--tb1),var(--tb2))!important;box-shadow:0 6px 20px rgba(var(--tbr),.45),inset 0 1px 0 rgba(255,255,255,.35)!important;color:#fff!important}'
+'#tp .row.tbs button.g{opacity:.85}'
+'.tbn{display:flex;align-items:center;gap:14px;margin:10px 0 8px;padding:12px 14px;border-radius:18px;border:1px solid rgba(var(--tar),.4);background:radial-gradient(260px 120px at 0% 0%,rgba(var(--tar),.3),transparent 70%),rgba(14,24,36,.7);box-shadow:0 10px 30px -14px rgba(var(--tar),.9);animation:pdup .5s both}'
+'.tbn .ti2{flex:none;width:54px;height:54px;display:flex;align-items:center;justify-content:center;border-radius:16px;background:rgba(var(--tar),.16);border:1px solid rgba(var(--tar),.4);color:var(--ta)}'
+'.tbn .tn{font-size:22px;text-transform:uppercase;line-height:1;color:var(--ta);text-shadow:0 0 18px rgba(var(--tar),.6)}.tbn .ts2{color:var(--mu);font-size:14px;margin-top:3px;line-height:1.15}'
+'.tbn .bob{animation:bob3 1.1s ease-in-out infinite}@keyframes bob3{0%,100%{transform:translateY(2px)}50%{transform:translateY(-3px)}}'
+'.tbn .spn{animation:spn3 6s linear infinite}@keyframes spn3{to{transform:rotate(360deg)}}'
+'#tp .podium{border-bottom-color:rgba(var(--tar),.55)!important;box-shadow:0 10px 24px -14px rgba(var(--tar),.9)!important}'
+'#tp .pd.p1 .base{background:linear-gradient(180deg,rgba(var(--tar),.6),rgba(var(--tar),.05))!important;border-color:rgba(var(--tar),.65)!important;color:#fff!important;box-shadow:0 -8px 30px rgba(var(--tar),.35)!important}'
+'#tp .pd.p2 .base{background:linear-gradient(180deg,rgba(var(--tar),.38),rgba(var(--tar),.03))!important;border-color:rgba(var(--tar),.4)!important;color:#fff!important}'
+'#tp .pd.p3 .base{background:linear-gradient(180deg,rgba(var(--tar),.25),rgba(var(--tar),.02))!important;border-color:rgba(var(--tar),.28)!important;color:#fff!important}'
+'#tp .pd .vl{color:var(--ta)!important;font-size:15px!important}#tp .tr b{color:var(--ta)}#tp .tr>.mu{color:var(--ta)}'
+'.u3{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}.u3 small{font-size:.72em;opacity:.75;font-weight:600;letter-spacing:.3px}';

function st(){var e=document.createElement('style');e.textContent=CSS;document.head.appendChild(e)}

/* ================= PESTAÑAS DE TOPS ================= */
var TABS={best:['#ff9a3d','#e8580c','255,122,26'],total:['#4be3a8','#1da872','61,220,151'],xp:['#6db4ff','#2f78d8','90,168,255'],rp:['#d6a4ff','#8d49d8','199,139,255']};
var TXT={
  tb_best:['Días seguidos sin fallar','Days in a row without missing','Dias seguidos sem falhar'],
  tb_total:['Quién ha hecho más perchadas','Who has done the most push-ups','Quem fez mais flexões'],
  tb_xp:['La experiencia que has ganado','The experience you have earned','A experiência que você ganhou'],
  tb_rp:['Puntos de rango: perchadas + rachas','Rank points: push-ups + streaks','Pontos de rank: flexões + sequências'],
  u_day:['días','days','dias'],u_rep:['perch.','reps','flex.']
};
function ico(k,s){
  if(k=='best')return flame(5,s,1);
  if(k=='total')return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="8" r="2" fill="currentColor"/><path d="M7 10.5L18 14M18 14L21.5 19M18 14L14 19M7 10.5L4.5 19"/></svg>';
  if(k=='xp')return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>';
  return window.emb(4,s);
}
function T(k){var a=TXT[k]||[k,k,k];var i={es:0,en:1,pt:2}[typeof lg!=='undefined'?lg:'es']||0;return a[i]}
function lab(k){try{return t(TK[k])}catch(e){return k}}
function decoTops(){
  var tp=G('tp');if(!tp||typeof tt==='undefined')return;
  tp.setAttribute('data-tab',tt);
  var rows=tp.querySelectorAll('.row');
  var r1=rows[0];
  if(r1&&!r1.classList.contains('tbs')){
    r1.classList.add('tbs');
    var bs=r1.querySelectorAll('button'),ks=Object.keys(TT);
    for(var i=0;i<bs.length;i++){var k=ks[i],c=TABS[k];if(!k)continue;
      bs[i].style.setProperty('--tb1',c[0]);bs[i].style.setProperty('--tb2',c[1]);bs[i].style.setProperty('--tbr',c[2]);
      bs[i].innerHTML='<span class="ti">'+ico(k,22)+'</span><span>'+bs[i].textContent+'</span>';}
  }
  if(rows[1]&&!tp.querySelector('.tbn')){
    var big=tt=='best'?flame(5,40):tt=='total'?'<span class="bob">'+ico('total',34)+'</span>':tt=='xp'?'<span class="spn" style="display:flex">'+ico('xp',32)+'</span>':'<span class="bob">'+window.emb(Math.max(0,Math.min(6,(typeof ri==='function'&&typeof me!=='undefined'&&me?ri(me.rp):4))),46)+'</span>';
    rows[1].insertAdjacentHTML('afterend','<div class="tbn"><div class="ti2">'+big+'</div><div><div class="tn">'+esc(lab(tt))+'</div><div class="ts2">'+esc(T('tb_'+tt))+'</div></div></div>');
  }
  var els=tp.querySelectorAll('.tr b,.pd .vl');
  for(var j=0;j<els.length;j++){
    var e=els[j];if(e.querySelector('.u3,svg'))continue;
    var m=e.textContent.match(/\d+/);if(!m)continue;var n=+m[0];
    if(tt=='best')e.innerHTML='<span class="u3">'+flame(n,e.classList.contains('vl')?22:20,!e.classList.contains('vl'))+n+' <small>'+T('u_day')+'</small></span>';
    else if(tt=='total')e.innerHTML='<span class="u3">'+n+' <small>'+T('u_rep')+'</small></span>';
    else if(tt=='xp')e.innerHTML='<span class="u3">'+ico('xp',13)+e.textContent+'</span>';
  }
}

function swapFlames(){
  var l=document.querySelectorAll('.chip.fire svg:not(.fl),.chip.cold svg:not(.fl),.cel-chips .fire svg:not(.fl)');
  for(var i=0;i<l.length;i++){
    var s=l[i],b=s.parentNode.querySelector('b'),n=b?parseInt(b.textContent,10)||0:0;
    var d=document.createElement('div');d.innerHTML=flame(n,22);s.parentNode.replaceChild(d.firstChild,s);
  }
  /* fila de racha en perfiles */
  var bst='';try{bst=t('bst')}catch(e){}
  var ks=document.querySelectorAll('.k');
  for(var j=0;j<ks.length;j++){
    var k=ks[j],sp=k.querySelector('span'),bb=k.querySelector('b');
    if(!sp||!bb||k.getAttribute('data-fl')||sp.textContent.trim()!=bst)continue;
    k.setAttribute('data-fl','1');
    (function(sp,bb,txt){
      var up=function(){var n=parseInt(bb.textContent,10)||0;sp.innerHTML=flame(n,24)+' '+esc(txt)};
      up();setTimeout(up,900);setTimeout(up,1800);
    })(sp,bb,sp.textContent.trim());
  }
}

var busy=false;
function run(){
  if(busy)return;busy=true;
  requestAnimationFrame(function(){busy=false;
    safe('fl',swapFlames);safe('tops',decoTops);
  });
}
function init(){
  safe('css',st);safe('defs',defs);
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
  run();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
