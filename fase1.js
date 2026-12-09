(function(){
  /* Pantalla encendida */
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

  /* Estilos */
  var st=document.createElement('style');
  st.textContent=
   '.badge{background-image:linear-gradient(180deg,rgba(255,255,255,.45),rgba(0,0,0,.12))!important;border:1px solid rgba(255,255,255,.45);box-shadow:0 2px 8px rgba(0,0,0,.45)}'+
   '.emb{overflow:visible;filter:drop-shadow(0 3px 3px rgba(0,0,0,.55))}'+
   '.emb.e2,.emb.e3,.emb.e4,.emb.e5,.emb.e6{filter:drop-shadow(0 3px 3px rgba(0,0,0,.5)) drop-shadow(0 0 7px var(--rc))}'+
   '.emb .aura{animation:pul 2.4s ease-in-out infinite;transform-origin:60px 62px}'+
   '@keyframes pul{0%,100%{transform:scale(.92);opacity:.7}50%{transform:scale(1.08);opacity:1}}'+
   '.emb .sp{animation:tw 1.6s ease-in-out infinite}'+
   '@keyframes tw{0%,100%{transform:scale(.4);opacity:.3}50%{transform:scale(1);opacity:1}}'+
   '.emb .shn{animation:shn 3.2s ease-in-out infinite}'+
   '@keyframes shn{0%{transform:translateX(-60px) skewX(-20deg)}50%,100%{transform:translateX(150px) skewX(-20deg)}}'+
   '@keyframes spin{from{transform:perspective(420px) rotateY(-24deg)}to{transform:perspective(420px) rotateY(24deg)}}'+
   '.rk{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;margin:6px 0;background:var(--in);border-left:4px solid var(--rc)}'+
   '.rk .mu{flex:1}.rk b{font-size:13px}'+
   '.rk.now{box-shadow:0 0 0 2px var(--rc),0 0 14px var(--rc)}'+
   '.rk.next{opacity:.8}.rk.done b{color:var(--ok)}'+
   '#rkov{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,10,15,.9);z-index:50;overflow:auto;padding:14px}'+
   '.rkbox{max-width:480px;margin:auto;background:var(--cd);border-radius:16px;padding:16px;position:relative}'+
   '.rkx{position:absolute;top:8px;right:14px;font-size:26px;color:var(--mu);cursor:pointer}'+
   '.rkhero{text-align:center;padding:6px 0 10px}'+
   '.rkhero .emb{animation:spin 3.6s ease-in-out infinite alternate}'+
   '.rkn{font-size:26px;font-weight:800;margin-top:4px}';
  document.head.appendChild(st);

  /* Textos */
  Object.assign(D,{
    rk_t:['Todos los rangos','All ranks','Todos os ranks'],
    rk_tap:['Toca para ver los rangos','Tap to see all ranks','Toque para ver os ranks'],
    rk_pts:['Tus puntos de rango: {p}','Your rank points: {p}','Seus pontos de rank: {p}'],
    rk_you:['Aquí estás','You are here','Você está aqui'],
    rk_miss:['Faltan {n}','{n} to go','Faltam {n}'],
    rk_how:['Puntos = perchadas totales + 10 por cada día de tu mejor racha','Points = total push-ups + 10 per day of your best streak','Pontos = flexões totais + 10 por dia da melhor sequência'],
    rk_max:['¡Rango máximo!','Max rank!','Rank máximo!']
  });

  /* Insignias */
  var EMBN=0;
  function emb(i,s){
    var P=[['#ffd0a0','#c9803f','#6a3714','#ffb36b'],['#ffffff','#c5cdd6','#6f7a86','#9fd0ff'],['#fff1a8','#ffb820','#a35f00','#fff6c8'],['#e0fbff','#58d0ea','#1f6f86','#aef0ff'],['#e3ecff','#6f9cff','#2540b8','#bcd0ff'],['#f3e0ff','#b86bff','#5a22a6','#e6b8ff'],['#ffe0c0','#ff5a4a','#8f1010','#ffd34d']][i];
    var L=P[0],M=P[1],D=P[2],A=P[3],G='#ffd34d',n=++EMBN,o='';
    var d='<defs>'
     +'<linearGradient id="m'+n+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+L+'"/><stop offset=".5" stop-color="'+M+'"/><stop offset="1" stop-color="'+D+'"/></linearGradient>'
     +'<linearGradient id="i'+n+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+M+'"/><stop offset="1" stop-color="'+D+'"/></linearGradient>'
     +'<linearGradient id="w'+n+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+L+'"/><stop offset="1" stop-color="'+D+'"/></linearGradient>'
     +'<radialGradient id="a'+n+'"><stop offset="0" stop-color="'+A+'" stop-opacity=".7"/><stop offset="1" stop-color="'+A+'" stop-opacity="0"/></radialGradient>'
     +'<clipPath id="c'+n+'"><path d="M60 18L90 28V62C90 82 76 96 60 104C44 96 30 82 30 62V28Z"/></clipPath></defs>';
    if(i>=2)o+='<circle class="aura" cx="60" cy="62" r="'+(46+i*2)+'" fill="url(#a'+n+')"/>';
    if(i>=1){
      var nf=[0,3,4,4,5,6,7][i],sc=[0,.7,.8,.9,1,1.08,1.15][i],w='';
      for(var k=0;k<nf;k++){
        var a=-(16+k*(84/(nf-1))),l=sc*(46-k*2.6),ww=6+sc*3;
        w+='<g transform="translate(48 62) rotate('+a.toFixed(1)+')"><path d="M0 0C'+(-ww)+' '+(-l*.3)+' '+(-ww*.7)+' '+(-l*.85)+' 0 '+(-l)+'C'+(ww*.7)+' '+(-l*.85)+' '+ww+' '+(-l*.3)+' 0 0Z" fill="url(#w'+n+')" stroke="'+D+'" stroke-width=".8"/></g>';
      }
      o+='<g>'+w+'</g><g transform="translate(120 0) scale(-1 1)">'+w+'</g>';
    }
    if(i>=5){
      var h='<path d="M36 34C24 22 26 10 38 4C34 14 38 22 48 27Z" fill="url(#w'+n+')" stroke="'+D+'" stroke-width=".8"/>';
      o+=h+'<g transform="translate(120 0) scale(-1 1)">'+h+'</g>';
    }
    if(i==6)o+='<path d="M60 0C50 10 64 12 54 24L68 24C74 12 66 8 60 0Z" fill="'+G+'" stroke="'+D+'" stroke-width="1"/><path d="M60 8C57 13 62 15 59 20L63 20C65 14 62 12 60 8Z" fill="#fff" opacity=".7"/>';
    o+='<path d="M60 18L90 28V62C90 82 76 96 60 104C44 96 30 82 30 62V28Z" fill="url(#m'+n+')" stroke="'+D+'" stroke-width="2.5" stroke-linejoin="round"/>';
    o+='<path d="M60 25L84 33V62C84 77 73 89 60 96C47 89 36 77 36 62V33Z" fill="url(#i'+n+')" stroke="'+(i>=2?A:L)+'" stroke-width="1.5" stroke-linejoin="round"/>';
    o+='<path d="M60 25L36 33V62C36 77 47 89 60 96Z" fill="#fff" opacity=".18"/>';
    o+='<path d="M60 31L79 37V62C79 74 70 84 60 90C50 84 41 74 41 62V37Z" fill="none" stroke="'+L+'" stroke-width=".8" opacity=".6"/>';
    o+='<path d="M60 18L30 28V62" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/><path d="M90 28V62C90 82 76 96 60 104" fill="none" stroke="#000" stroke-width="2" opacity=".25" stroke-linecap="round"/>';
    o+='<g clip-path="url(#c'+n+')"><rect class="shn" x="-20" y="10" width="22" height="100" fill="#fff" opacity=".5"/></g>';
    if(i>=2)o+='<circle cx="60" cy="22" r="4.5" fill="'+A+'" stroke="'+D+'" stroke-width="1.5"/><circle cx="58.7" cy="20.7" r="1.4" fill="#fff"/>';
    if(i<3){
      var c=i+1,y0=56-(c-1)*5.5;
      for(var k=0;k<c;k++){var y=y0+k*11,p='M43 '+y+'L60 '+(y+11)+'L77 '+y;
        o+='<path d="'+p+'" fill="none" stroke="'+D+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="'+L+'" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';}
    }else if(i==3){
      o+='<polygon points="60,40 65.5,54 80,54.6 68.6,63.6 72.6,78 60,69.6 47.4,78 51.4,63.6 40,54.6 54.5,54" fill="url(#m'+n+')" stroke="'+D+'" stroke-width="2" stroke-linejoin="round"/><polygon points="60,40 54.5,54 40,54.6 60,62" fill="#fff" opacity=".35"/>';
    }else if(i==4){
      o+='<polygon points="60,40 80,60 60,86 40,60" fill="'+D+'"/><polygon points="60,43 76,60 60,82 44,60" fill="'+M+'"/><polygon points="60,43 44,60 60,60" fill="'+L+'"/><polygon points="60,43 76,60 60,60" fill="#fff" opacity=".55"/><polygon points="44,60 76,60 60,82" fill="'+D+'" opacity=".45"/><polygon points="52,52 56,48 58,56" fill="#fff" opacity=".9"/>';
    }else{
      var cr=i==6?G:L;
      o+='<path d="M40 78L44 50L53 63L60 42L67 63L76 50L80 78Z" fill="'+cr+'" stroke="'+D+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 78H80V84H40Z" fill="'+cr+'" stroke="'+D+'" stroke-width="2" stroke-linejoin="round"/>';
      o+='<circle cx="60" cy="42" r="3.5" fill="'+(i==6?'#ff4a4a':A)+'" stroke="'+D+'" stroke-width="1.2"/><circle cx="44" cy="50" r="3" fill="'+A+'" stroke="'+D+'" stroke-width="1"/><circle cx="76" cy="50" r="3" fill="'+A+'" stroke="'+D+'" stroke-width="1"/><circle cx="60" cy="72" r="4" fill="'+(i==6?'#ff4a4a':A)+'" stroke="'+D+'" stroke-width="1.2"/>';
    }
    var sp='';
    if(i>=3){[[12,22,5],[108,26,4],[16,92,3.5],[104,90,4.5]].forEach(function(q,j){
      sp+='<path class="sp" style="animation-delay:'+(j*.4)+'s;transform-origin:'+q[0]+'px '+q[1]+'px" d="M'+q[0]+' '+(q[1]-q[2])+'L'+(q[0]+q[2]*.3)+' '+(q[1]-q[2]*.3)+'L'+(q[0]+q[2])+' '+q[1]+'L'+(q[0]+q[2]*.3)+' '+(q[1]+q[2]*.3)+'L'+q[0]+' '+(q[1]+q[2])+'L'+(q[0]-q[2]*.3)+' '+(q[1]+q[2]*.3)+'L'+(q[0]-q[2])+' '+q[1]+'L'+(q[0]-q[2]*.3)+' '+(q[1]-q[2]*.3)+'Z" fill="'+A+'"/>';});}
    o+=sp;
    return '<svg class="emb e'+i+'" width="'+s+'" height="'+s+'" viewBox="0 0 120 112" style="--rc:'+M+'">'+d+o+'</svg>';
  }

  window.emb=emb;

  /* Tarjeta de arriba */
  window.head=function(){
    var n=lvl(me.xp),a=50*(n-1)*(n-1),b=50*n*n,i=ri(me.rp);
    $('hdc').innerHTML='<div style="display:flex;align-items:center;gap:12px">'+
      '<div onclick="openRanks()" style="cursor:pointer;flex:none;text-align:center;width:76px">'+emb(i,76)+'<div style="font-weight:800;font-size:13px;color:'+RC[i]+'">'+rank(me.rp)+'</div></div>'+
      '<div style="flex:1;min-width:0"><b style="font-size:18px">'+esc(me.name)+'</b>'+
      '<div class="mu">'+t('lvl')+' '+n+' · '+t('streak')+' '+curStreak()+' '+t('days')+'</div>'+
      '<div class="mu">'+esc(me.region)+'</div>'+
      '<div class="bar"><i style="width:'+Math.round((me.xp-a)/(b-a)*100)+'%"></i></div>'+
      '<div class="mu" style="font-size:11px;margin-top:4px">'+t('rk_tap')+'</div></div></div>';
    if(me.banned){$('b1').disabled=true;ms(t('banned'))}
  };

  /* Ventana con todos los rangos */
  window.closeRanks=function(){var o=document.getElementById('rkov');if(o)o.remove()};
  window.openRanks=function(){
    closeRanks();
    var c=ri(me.rp),d=document.createElement('div');d.id='rkov';
    d.onclick=function(e){if(e.target===d)closeRanks()};
    var h='<div class="rkbox"><div class="rkx" onclick="closeRanks()">&times;</div>'+
      '<div class="rkhero">'+emb(c,150)+'<div class="rkn" style="color:'+RC[c]+'">'+RN[lg][c]+'</div>'+
      '<div class="mu">'+t('rk_pts').replace('{p}',me.rp)+'</div>';
    if(c<RT.length-1){
      var lo=RT[c],hi=RT[c+1],pc=Math.max(0,Math.min(100,Math.round((me.rp-lo)/(hi-lo)*100)));
      h+='<div class="bar"><i style="width:'+pc+'%"></i></div>';
    }else{
      h+='<div class="ok" style="margin-top:6px"><b>'+t('rk_max')+'</b></div>';
    }
    h+='<div class="mu" style="font-size:12px;margin-top:8px">'+t('rk_how')+'</div></div>';
    h+=RT.map(function(need,i){
      var s=i<c?'done':(i==c?'now':'next');
      var right=i<c?'✓':(i==c?t('rk_you'):t('rk_miss').replace('{n}',need-me.rp));
      return '<div class="rk '+s+'" style="--rc:'+RC[i]+'">'+emb(i,56)+'<div style="flex:1"><div style="font-weight:800;color:'+RC[i]+'">'+RN[lg][i]+'</div><div class="mu">'+need+' pts</div></div><b>'+right+'</b></div>';
    }).join('');
    h+='</div>';
    d.innerHTML=h;
    document.body.appendChild(d);
  };

  /* Perfil */
  window.prof=function(){
    var rows=[[t('lvl'),lvl(me.xp)],['XP',me.xp],[t('rk'),rank(me.rp)],[t('tot'),me.total],[t('streak'),curStreak()],[t('bst'),me.best]];
    $('pf').innerHTML='<div class="c">'+rows.map(function(r){return '<div class="k"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('')+'</div>'+
      '<button onclick="openRanks()">'+t('rk_t')+'</button>'+
      '<button class="g" onclick="auth.signOut()">'+t('out')+'</button>';
  };
})();
