/* Perchadas - tema2: escudos nuevos con identidad propia */
(function(){
'use strict';
function safe(n,f){try{f()}catch(e){console.warn('tema2 '+n,e)}}
var G=function(i){return document.getElementById(i)};

/* ================= ESCUDOS ================= */
var PAL=[['#ffd9b0','#d98a47','#6a3714','#ffb36b'],['#ffffff','#cfd8e2','#6f7a86','#9fd0ff'],['#fff4b0','#ffbd20','#9a5800','#fff6c8'],['#e8fcff','#5fd6ee','#1f6f86','#aef0ff'],['#e9f0ff','#6f9cff','#2540b8','#bcd0ff'],['#f6e6ff','#b86bff','#5a22a6','#e6b8ff'],['#fff0d0','#ff5a4a','#8f1010','#ffd34d']];
var N3=0;
function spark(x,y,r,f,j){
  return '<path class="sp" style="animation-delay:'+(j*.4)+'s;transform-origin:'+x+'px '+y+'px" d="M'+x+' '+(y-r)+'L'+(x+r*.3)+' '+(y-r*.3)+'L'+(x+r)+' '+y+'L'+(x+r*.3)+' '+(y+r*.3)+'L'+x+' '+(y+r)+'L'+(x-r*.3)+' '+(y+r*.3)+'L'+(x-r)+' '+y+'L'+(x-r*.3)+' '+(y-r*.3)+'Z" fill="'+f+'"/>';
}
function emb3(i,s){
  i=Math.max(0,Math.min(6,i|0));
  var P=PAL[i],L=P[0],M=P[1],D=P[2],A=P[3],n=++N3,o='',G2='#ffd34d';
  var SH=i<2?'M60 16L90 27V62C90 82 76 96 60 106C44 96 30 82 30 62V27Z':'M60 14L70 21L92 25V62C92 83 77 97 60 107C43 97 28 83 28 62V25L50 21Z';
  var d='<defs>'
   +'<linearGradient id="m'+n+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+L+'"/><stop offset=".45" stop-color="'+M+'"/><stop offset="1" stop-color="'+D+'"/></linearGradient>'
   +'<linearGradient id="i'+n+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+M+'"/><stop offset="1" stop-color="'+D+'"/></linearGradient>'
   +'<linearGradient id="w'+n+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+L+'"/><stop offset="1" stop-color="'+D+'"/></linearGradient>'
   +'<radialGradient id="a'+n+'"><stop offset="0" stop-color="'+A+'" stop-opacity=".75"/><stop offset="1" stop-color="'+A+'" stop-opacity="0"/></radialGradient>'
   +'<clipPath id="c'+n+'"><path d="'+SH+'"/></clipPath></defs>';
  if(i>=2)o+='<circle class="aura" cx="60" cy="62" r="'+(46+i*2.5)+'" fill="url(#a'+n+')"/>';
  if(i>=4){
    var ry='';for(var k=0;k<12;k++)ry+='<path d="M60 62L'+(60+80*Math.cos(k*Math.PI/6-.09)).toFixed(1)+' '+(62+80*Math.sin(k*Math.PI/6-.09)).toFixed(1)+'L'+(60+80*Math.cos(k*Math.PI/6+.09)).toFixed(1)+' '+(62+80*Math.sin(k*Math.PI/6+.09)).toFixed(1)+'Z"/>';
    o+='<g class="ry" fill="'+A+'" opacity=".22">'+ry+'</g>';
  }
  if(i==6)o+='<circle class="ring3" cx="60" cy="62" r="57" fill="none" stroke="'+G2+'" stroke-width="1.6" stroke-dasharray="3 6" opacity=".8"/>';
  /* laureles (bajos) o alas (altos) */
  if(i<=1){
    var lf='';for(var k=0;k<6;k++){var yy=96-k*9,xx=26-k*1.6+(k>3?k:0);
      lf+='<ellipse cx="'+(xx-2).toFixed(1)+'" cy="'+yy+'" rx="4.2" ry="8" transform="rotate('+(-30-k*7)+' '+(xx-2).toFixed(1)+' '+yy+')" fill="url(#w'+n+')" stroke="'+D+'" stroke-width=".7"/>';}
    o+='<g>'+lf+'</g><g transform="translate(120 0) scale(-1 1)">'+lf+'</g>';
  }else{
    var nf=[0,0,4,5,6,7,8][i],sc=[0,0,.82,.92,1,1.08,1.18][i],w='';
    for(var k=0;k<nf;k++){
      var a=-(14+k*(88/(nf-1))),l=sc*(48-k*2.4),ww=6+sc*3.2;
      w+='<g transform="translate(46 62) rotate('+a.toFixed(1)+')"><path d="M0 0C'+(-ww)+' '+(-l*.3)+' '+(-ww*.7)+' '+(-l*.85)+' 0 '+(-l)+'C'+(ww*.7)+' '+(-l*.85)+' '+ww+' '+(-l*.3)+' 0 0Z" fill="url(#w'+n+')" stroke="'+D+'" stroke-width=".8"/><path d="M0 -4L0 '+(-l*.8)+'" stroke="#fff" stroke-width=".9" opacity=".5"/></g>';
    }
    o+='<g class="wg">'+w+'</g><g class="wg" transform="translate(120 0) scale(-1 1)">'+w+'</g>';
  }
  if(i==5||i==6){
    var h='<path d="M36 34C22 22 24 8 38 2C33 13 38 22 49 27Z" fill="url(#w'+n+')" stroke="'+D+'" stroke-width=".8"/>';
    o+=h+'<g transform="translate(120 0) scale(-1 1)">'+h+'</g>';
  }
  if(i==6)o+='<path class="fcr" d="M60-4C49 8 66 10 55 22L68 22C76 10 67 6 60-4Z" fill="'+G2+'" stroke="'+D+'" stroke-width="1"/><path d="M60 5C57 11 62 13 59 19L63 19C66 12 62 10 60 5Z" fill="#fff" opacity=".75"/>';
  /* cuerpo del escudo */
  o+='<path d="'+SH+'" fill="url(#m'+n+')" stroke="'+D+'" stroke-width="2.6" stroke-linejoin="round"/>';
  o+='<g clip-path="url(#c'+n+')"><path d="M60 14L28 25V62L60 107Z" fill="#fff" opacity=".2"/><path d="M60 107C43 97 28 83 28 62L60 62Z" fill="#000" opacity=".12"/>'
    +'<rect class="shn" x="-20" y="6" width="20" height="110" fill="#fff" opacity=".55"/></g>';
  o+='<g transform="translate(60 62) scale(.83) translate(-60 -62)"><path d="'+SH+'" fill="url(#i'+n+')" stroke="'+(i>=2?A:L)+'" stroke-width="1.8" stroke-linejoin="round"/><path d="'+SH+'" fill="none" stroke="#000" stroke-width=".8" opacity=".25" transform="translate(60 62) scale(.86) translate(-60 -62)"/></g>';
  o+='<path d="'+SH+'" fill="none" stroke="#fff" stroke-width="1.4" opacity=".6" stroke-dasharray="46 400" stroke-linecap="round"/>';
  if(i<=1)[[38,32],[82,32],[38,72],[82,72]].forEach(function(q){o+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="2.3" fill="'+L+'" stroke="'+D+'" stroke-width=".9"/>'});
  if(i>=2)o+='<circle cx="60" cy="20" r="5" fill="'+A+'" stroke="'+D+'" stroke-width="1.6"/><circle cx="58.5" cy="18.5" r="1.6" fill="#fff"/>';
  /* figura central */
  if(i<=2){
    var c=i+1,y0=56-(c-1)*6;
    for(var k=0;k<c;k++){var y=y0+k*12,p='M41 '+y+'L60 '+(y+12)+'L79 '+y;
      o+='<path d="'+p+'" fill="none" stroke="'+D+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="'+(i==2?'#fff6c8':L)+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6" transform="translate(0 -1.2)" stroke-linecap="round"/>';}
  }else if(i==3){
    o+='<polygon points="60,38 66.5,54 83,55 70,66 74.5,82 60,72.5 45.5,82 50,66 37,55 53.5,54" fill="url(#m'+n+')" stroke="'+D+'" stroke-width="2.2" stroke-linejoin="round"/><polygon points="60,38 53.5,54 37,55 60,64" fill="#fff" opacity=".4"/><polygon class="gl" points="60,50 63,58 60,64 57,58" fill="#fff" opacity=".85"/>';
  }else if(i==4){
    o+='<polygon points="60,36 84,60 60,90 36,60" fill="'+D+'"/><polygon points="60,40 80,60 60,86 40,60" fill="'+M+'"/><polygon points="60,40 40,60 60,60" fill="'+L+'"/><polygon points="60,40 80,60 60,60" fill="#fff" opacity=".6"/><polygon points="40,60 80,60 60,86" fill="'+D+'" opacity=".5"/><polygon class="gl" points="50,50 55,45 57,55" fill="#fff"/>';
  }else{
    var cr=i==6?G2:L,rb=i==6?'#ff4a4a':A;
    o+='<path d="M38 80L42 48L52 62L60 38L68 62L78 48L82 80Z" fill="'+cr+'" stroke="'+D+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 80H82V87H38Z" fill="'+cr+'" stroke="'+D+'" stroke-width="2" stroke-linejoin="round"/><path d="M42 48L52 62L60 38L45 80Z" fill="#fff" opacity=".3"/>';
    o+='<circle class="gl" cx="60" cy="40" r="4" fill="'+rb+'" stroke="'+D+'" stroke-width="1.2"/><circle cx="42" cy="48" r="3.2" fill="'+A+'" stroke="'+D+'" stroke-width="1"/><circle cx="82" cy="48" r="3.2" fill="'+A+'" stroke="'+D+'" stroke-width="1"/><circle class="gl" cx="60" cy="74" r="4.6" fill="'+rb+'" stroke="'+D+'" stroke-width="1.2"/>';
  }
  if(i>=3){[[12,22,5.5],[108,26,4.5],[14,94,4],[106,92,5],[60,4,0]].forEach(function(q,j){if(q[2])o+=spark(q[0],q[1],q[2],A,j)})}
  return '<svg class="emb v3 e'+i+'" width="'+s+'" height="'+s+'" viewBox="0 0 120 112" style="--rc:'+M+'">'+d+o+'</svg>';
}
window.emb=emb3;

var CSS=''
+'.emb .ry{transform-origin:60px 62px;animation:ry3 16s linear infinite}@keyframes ry3{to{transform:rotate(360deg)}}'
+'.emb .ring3{transform-origin:60px 62px;animation:ry3 24s linear infinite reverse}'
+'.emb .gl{animation:gl3 2.2s ease-in-out infinite}@keyframes gl3{0%,100%{opacity:.5}50%{opacity:1}}'
+'.emb .wg{transform-origin:60px 62px;animation:wg3 3.4s ease-in-out infinite}.emb .wg+.wg{animation-delay:-.2s}@keyframes wg3{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}'
+'.emb .fcr{animation:gl3 1.3s ease-in-out infinite}'
+'.emb.v3{filter:drop-shadow(0 3px 3px rgba(0,0,0,.55))}'
+'.emb.v3.e2,.emb.v3.e3,.emb.v3.e4,.emb.v3.e5,.emb.v3.e6{filter:drop-shadow(0 3px 3px rgba(0,0,0,.5)) drop-shadow(0 0 8px var(--rc))}'
+'.emb.mini .ry,.emb.mini .sp,.emb.mini .ring3,.emb.mini .aura{display:none}.emb.mini *{animation:none!important}'
;
function swapEmb(){
  var l=document.querySelectorAll('svg.emb:not(.v3)');
  for(var i=0;i<l.length;i++){
    var s=l[i],m=/\be(\d)\b/.exec(s.getAttribute('class')||'');if(!m)continue;
    var mini=/\bmini\b/.test(s.getAttribute('class')||''),w=+s.getAttribute('width')||40;
    var d=document.createElement('div');d.innerHTML=emb3(+m[1],w);
    var n=d.firstChild;if(mini)n.setAttribute('class',n.getAttribute('class').replace('emb ','emb mini '));
    if(s.getAttribute('style')&&s.getAttribute('style').indexOf('--rc')<0)n.setAttribute('style',n.getAttribute('style')+';'+s.getAttribute('style'));
    s.parentNode.replaceChild(n,s);
  }
}
var busy=false;
function run(){if(busy)return;busy=true;requestAnimationFrame(function(){busy=false;safe('emb',swapEmb)})}
function init(){
  safe('css',function(){var e=document.createElement('style');e.textContent=CSS;document.head.appendChild(e)});
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
