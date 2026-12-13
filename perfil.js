(function(){
  /* Textos */
  Object.assign(D,{
    pf_id:['ID','ID','ID'],
    pf_copy:['Copiar','Copy','Copiar'],
    pf_done:['¡Copiado!','Copied!','Copiado!'],
    pf_add:['Agregar amigo','Add friend','Adicionar amigo'],
    pf_load:['Cargando...','Loading...','Carregando...']
  });
  function idOf(u){
    var h=2166136261,s=String(u);
    for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
    return String((h>>>0)%100000000).padStart(8,'0');
  }

  /* Estilos */
  var st=document.createElement('style');
  st.textContent=
   '.pfo{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,10,15,.93);z-index:65;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}'+
   '.pfb{position:relative;width:100%;max-width:420px;background:var(--cd);border-radius:16px;padding:18px;border-top:4px solid var(--ac);text-align:center}'+
   '.pfb h2{margin:6px 0 2px;font-size:24px}'+
   '.pfb .idr{display:flex;justify-content:center;align-items:center;gap:8px;margin:10px 0}'+
   '.pfb .idr b{font-size:18px;letter-spacing:1px}'+
   '.pfb .idr button{width:auto!important;margin:0!important}'+
   '.pfb .k{text-align:left}'+
   '.mini{filter:none!important}.mini .aura,.mini .sp,.mini .shn{animation:none!important}'+
   '.tr{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--in);cursor:pointer}'+
   '.tr .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}'+
   '.pfn{cursor:pointer}';
  document.head.appendChild(st);

  function mini(k,s){var e=window.emb?window.emb(k,s):'';return e.replace('class="emb ','class="emb mini ')}
  function copy(txt,btn){
    var ok=function(){var o=btn.textContent;btn.textContent=t('pf_done');setTimeout(function(){btn.textContent=o},1500)};
    try{navigator.clipboard.writeText(txt).then(ok).catch(function(){})}catch(e){}
  }

  /* Ventana de perfil de un jugador */
  window.closeProf=function(){var o=document.getElementById('pfov');if(o)o.remove()};
  window.openProfile=async function(u){
    closeProf();
    var o=document.createElement('div');o.className='pfo';o.id='pfov';
    o.onclick=function(e){if(e.target===o)closeProf()};
    o.innerHTML='<div class="pfb"><div class="mu">'+t('pf_load')+'</div></div>';
    document.body.appendChild(o);
    var d;
    try{d=await db.collection('users').doc(u).get()}catch(e){closeProf();return}
    if(!d.exists){closeProf();return}
    var x=d.data(),k=ri(x.rp||0),mine=auth.currentUser&&auth.currentUser.uid===u;
    var h='<div class="pfb"><div class="rkx" onclick="closeProf()">&times;</div>'+
      (window.emb?window.emb(k,130):'')+
      '<h2>'+esc(x.name)+'</h2>'+
      '<div style="font-weight:800;color:'+RC[k]+'">'+rank(x.rp||0)+'</div>'+
      '<div class="mu">'+esc(x.region||'')+'</div>'+
      '<div class="idr"><span class="mu">ID</span><b>'+idOf(u)+'</b><button class="sm g" id="pf_cp">'+t('pf_copy')+'</button></div>'+
      [[t('lvl'),lvl(x.xp||0)],[t('rk'),(x.rp||0)+' pts'],[t('tot'),x.total||0],[t('bst'),x.best||0]].map(function(r){return '<div class="k"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('')+
      (mine||!window.amAdd?'':'<button id="pf_ad" style="margin-top:12px">'+t('pf_add')+'</button>')+'</div>';
    o.innerHTML=h;
    var cp=document.getElementById('pf_cp');if(cp)cp.onclick=function(){copy(idOf(u),cp)};
    var ad=document.getElementById('pf_ad');
    if(ad)ad.onclick=function(){
      closeProf();tab('am');
      setTimeout(function(){var i=$('am_in');if(i){i.value=x.name;amAdd()}},80);
    };
  };

  /* Tops con escudo y perfil al tocar */
  window.tops=async function(){
    var f=tt,q=db.collection('users');
    q=ts=='r'?q.where('region','==',me.region).limit(200):q.orderBy(f,'desc').limit(30);
    var s=await q.get();
    var a=s.docs.map(function(d){var x=d.data();x.id=d.id;return x}).filter(function(u){return !u.banned}).sort(function(p,o){return o[f]-p[f]}).slice(0,20);
    $('tp').innerHTML='<div class="row">'+Object.keys(TT).map(function(k){return '<button class="'+(k==tt?'':'g')+'" onclick="tt=\''+k+'\';tops()">'+t(TK[k])+'</button>'}).join('')+'</div>'+
      '<div class="row"><button class="'+(ts=='g'?'':'g')+'" onclick="ts=\'g\';tops()">'+t('glob')+'</button><button class="'+(ts=='r'?'':'g')+'" onclick="ts=\'r\';tops()">'+esc(me.region)+'</button></div>'+
      '<div class="c">'+(a.map(function(u,i){
        var v=f=='xp'?t('lvl')+' '+lvl(u.xp):f=='rp'?'<span style="color:'+RC[ri(u.rp)]+'">'+rank(u.rp)+'</span>':u[f];
        return '<div class="tr" onclick="openProfile(\''+u.id+'\')"><span class="mu" style="width:22px">'+(i+1)+'</span>'+mini(ri(u.rp||0),30)+'<span class="nm">'+esc(u.name)+'</span><b>'+v+'</b></div>'}).join('')||'<div class="mu">'+t('empty')+'</div>')+'</div>';
  };

  /* Perfil propio: agrega el ID */
  var p0=window.prof;
  window.prof=function(){
    p0.apply(this,arguments);
    var u=auth.currentUser;if(!u)return;
    var box=$('pf');
    box.insertAdjacentHTML('afterbegin','<div class="c" style="text-align:center"><span class="mu">'+t('pf_id')+'</span> <b style="font-size:20px;letter-spacing:1px">'+idOf(u.uid)+'</b> <button class="sm g" id="pf_my">'+t('pf_copy')+'</button></div>');
    var b=document.getElementById('pf_my');if(b)b.onclick=function(){copy(idOf(u.uid),b)};
  };

  /* Amigos: tocar el nombre abre el perfil */
  var am=$('am');
  if(am)am.addEventListener('click',function(e){
    var n=e.target.closest&&e.target.closest('.fr .nm');if(!n)return;
    var row=n.closest('.fr'),bt=row&&row.querySelector('button[onclick^="amChat("]');
    var m=bt&&/amChat\('([^']+)'/.exec(bt.getAttribute('onclick'));
    if(m)openProfile(m[1]);
  });
  /* Chat: tocar el nombre arriba abre el perfil */
  var c0=window.amChat;
  if(c0)window.amChat=function(fu,name){
    c0(fu,name);
    var b=document.querySelector('#chov .chh b');
    if(b){b.style.cursor='pointer';b.onclick=function(){openProfile(fu)}}
  };
})();
