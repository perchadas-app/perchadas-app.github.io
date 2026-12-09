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

  /* Estilos de rangos */
  var st=document.createElement('style');
  st.textContent=
   '.badge{background-image:linear-gradient(180deg,rgba(255,255,255,.45),rgba(0,0,0,.12))!important;border:1px solid rgba(255,255,255,.45);box-shadow:0 2px 8px rgba(0,0,0,.45);letter-spacing:.3px}'+
   '.rk{display:flex;align-items:center;gap:8px;padding:10px 8px;border-radius:10px;margin:6px 0;background:var(--in);border-left:4px solid var(--rc)}'+
   '.rk .mu{flex:1}'+
   '.rk b{font-size:13px}'+
   '.rk.now{box-shadow:0 0 0 2px var(--rc),0 0 14px var(--rc)}'+
   '.rk.next{opacity:.75}'+
   '.rk.done b{color:var(--ok)}';
  document.head.appendChild(st);

  /* Textos */
  Object.assign(D,{
    rk_t:['Todos los rangos','All ranks','Todos os ranks'],
    rk_pts:['Tus puntos de rango: {p}','Your rank points: {p}','Seus pontos de rank: {p}'],
    rk_you:['Aquí estás','You are here','Você está aqui'],
    rk_miss:['Faltan {n}','{n} to go','Faltam {n}'],
    rk_how:['Puntos = perchadas totales + 10 por cada día de tu mejor racha','Points = total push-ups + 10 per day of your best streak','Pontos = flexões totais + 10 por dia da melhor sequência'],
    rk_max:['¡Rango máximo!','Max rank!','Rank máximo!']
  });

  /* Perfil con todos los rangos */
  window.prof=function(){
    var rows=[[t('lvl'),lvl(me.xp)],['XP',me.xp],[t('rk'),rank(me.rp)],[t('tot'),me.total],[t('streak'),curStreak()],[t('bst'),me.best]];
    var c=ri(me.rp);
    var h='<div class="c">'+rows.map(function(r){return '<div class="k"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('')+'</div>';
    h+='<div class="c"><b>'+t('rk_t')+'</b>';
    h+='<div class="mu" style="margin:4px 0">'+t('rk_pts').replace('{p}',me.rp)+'</div>';
    h+='<div class="mu" style="font-size:12px">'+t('rk_how')+'</div>';
    if(c<RT.length-1){
      var a=RT[c],b=RT[c+1],pc=Math.max(0,Math.min(100,Math.round((me.rp-a)/(b-a)*100)));
      h+='<div class="bar"><i style="width:'+pc+'%"></i></div>';
    }else{
      h+='<div class="ok" style="margin-top:8px"><b>'+t('rk_max')+'</b></div>';
    }
    h+=RT.map(function(need,i){
      var s=i<c?'done':(i==c?'now':'next');
      var right=i<c?'✓':(i==c?t('rk_you'):t('rk_miss').replace('{n}',need-me.rp));
      return '<div class="rk '+s+'" style="--rc:'+RC[i]+'"><span class="badge" style="background-color:'+RC[i]+'">'+RN[lg][i]+'</span><span class="mu">'+need+' pts</span><b>'+right+'</b></div>';
    }).join('');
    h+='</div><button class="g" onclick="auth.signOut()">'+t('out')+'</button>';
    $('pf').innerHTML=h;
  };
})();
