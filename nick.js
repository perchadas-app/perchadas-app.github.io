(function(){
  /* Textos */
  Object.assign(D,{
    nk_t:['Elige tu apodo','Choose your nickname','Escolha seu apelido'],
    nk_h:['De 3 a 16 letras, números o _. Sin groserías. Es único y no se puede cambiar después.','3 to 16 letters, numbers or _. No bad words. It is unique and cannot be changed later.','De 3 a 16 letras, números ou _. Sem palavrões. É único e não pode ser mudado depois.'],
    nk_fmt:['Usa de 3 a 16 letras, números o _ (sin espacios ni acentos)','Use 3 to 16 letters, numbers or _ (no spaces or accents)','Use de 3 a 16 letras, números ou _ (sem espaços nem acentos)'],
    nk_res:['Ese apodo está reservado','That nickname is reserved','Esse apelido é reservado'],
    nk_bad:['Ese apodo no está permitido','That nickname is not allowed','Esse apelido não é permitido'],
    nk_taken:['Ese apodo ya está en uso','That nickname is already taken','Esse apelido já está em uso'],
    rl_t:['Reglas de la comunidad','Community rules','Regras da comunidade'],
    rl_b:['No se permiten groserías ni insultos en apodos ni mensajes. No hagas trampa: las perchadas falsas se reportan. Quien rompa las reglas puede ser baneado.','Bad words and insults are not allowed in nicknames or messages. Do not cheat: fake push-ups get reported. Rule breakers can be banned.','Não são permitidos palavrões nem insultos em apelidos ou mensagens. Não trapaceie: flexões falsas são denunciadas. Quem quebrar as regras pode ser banido.'],
    nk_go:['Continuar','Continue','Continuar'],
    nk_err:['Error, intenta de nuevo','Error, try again','Erro, tente de novo'],
    rl_ok:['Entendido','Got it','Entendi']
  });

  /* Estilos */
  var st=document.createElement('style');
  st.textContent=
   '.ovl{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,10,15,.93);z-index:60;display:flex;align-items:center;justify-content:center;padding:16px}'+
   '.ovb{width:100%;max-width:420px;background:var(--cd);border-radius:16px;padding:18px;border-top:4px solid var(--ac)}'+
   '.ovb h2{margin:0 0 8px;font-size:20px}'+
   '.nkerr{color:var(--no);min-height:20px;font-size:14px;margin:4px 0}';
  document.head.appendChild(st);

  /* Filtro de palabras */
  var BAD=['puta','puto','putas','putos','mierda','pendejo','pendeja','cabron','cabrona','verga','pinga','coño','chingar','chingada','chingado','culero','culera','marica','maricon','marico','joto','zorra','imbecil','hijueputa','hijoputa','hijodeputa','malparido','malparida','gonorrea','mamaguevo','mamahuevo','guevon','pajero','pajera','follar','culo','tetas','pene','vagina','sexo','porno','nazi','hitler','violador','pedofilo','negrata','fuck','fucker','shit','bitch','asshole','dick','pussy','cunt','nigger','nigga','faggot','whore','slut','rape','rapist','porn','cock','retard','caralho','porra','buceta','viado','foder','cuzao','merda','arrombado','filhodaputa'];
  var RES=['admin','administrador','administrator','moderador','moderator','staff','soporte','support','owner','perchadas','sistema','anthropic','claude'];
  function norm(s){
    s=String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    s=s.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/@/g,'a').replace(/\$/g,'s');
    return s.replace(/[^a-z]/g,'');
  }
  function hasBad(s){
    var a=norm(s),b=a.replace(/(.)\1+/g,'$1');
    for(var i=0;i<BAD.length;i++){
      var w=BAD[i].normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      if(w.length>=5){if(a.indexOf(w)>-1||b.indexOf(w)>-1)return true}
      else if(a===w||b===w)return true;
    }
    return false;
  }
  function check(v){
    if(!/^[A-Za-z0-9_]{3,16}$/.test(v))return 'nk_fmt';
    var l=v.toLowerCase();
    for(var i=0;i<RES.length;i++){if(l.indexOf(RES[i])>-1)return 'nk_res'}
    if(hasBad(v))return 'nk_bad';
    return '';
  }
  window.nickCheck=check;

  /* Pantalla para elegir apodo (cuentas nuevas) */
  function askNick(r,data){
    return new Promise(function(resolve){
      var u=auth.currentUser;
      var pre=String(localStorage.nk||u.displayName||u.email.split('@')[0]||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9_]/g,'').slice(0,16);
      var o=document.createElement('div');o.className='ovl';o.id='nkov';
      o.innerHTML='<div class="ovb"><h2>'+t('nk_t')+'</h2><div class="mu">'+t('nk_h')+'</div>'+
        '<input maxlength="16" autocapitalize="off" autocomplete="off" value="'+pre+'"><div class="nkerr"></div><button>'+t('nk_go')+'</button></div>';
      document.body.appendChild(o);
      var inp=o.querySelector('input'),err=o.querySelector('.nkerr'),btn=o.querySelector('button');
      btn.onclick=async function(){
        var v=inp.value.trim(),why=check(v);
        if(why){err.textContent=t(why);return}
        btn.disabled=true;err.textContent='';
        try{
          var k=v.toLowerCase();
          var s=await db.collection('names').doc(k).get();
          if(s.exists){err.textContent=t('nk_taken');btn.disabled=false;return}
          var b=db.batch();
          b.set(r,Object.assign({},data,{name:v,nk:k}));
          b.set(db.collection('names').doc(k),{uid:u.uid});
          await b.commit();
          o.remove();resolve();
        }catch(e){
          err.textContent=(e&&e.code==='permission-denied')?t('nk_taken'):t('nk_err');
          btn.disabled=false;
        }
      };
    });
  }
  try{
    var DR=firebase.firestore.DocumentReference.prototype,os=DR.set;
    DR.set=function(data,opt){
      if(this.path&&this.path.indexOf('users/')===0&&data&&data.total===0&&!data.nk)return askNick(this,data);
      return os.apply(this,arguments);
    };
  }catch(e){}

  /* Cuentas que ya existían: reservar su apodo una vez */
  var claiming=false;
  function claim(){
    if(claiming||!me||me.nk||me.banned)return;
    claiming=true;
    var k=String(me.name).toLowerCase();
    if(!/^[a-z0-9_]{3,16}$/.test(k))return;
    var b=db.batch();
    b.update(ref,{nk:k,lw:TS()});
    b.set(db.collection('names').doc(k),{uid:auth.currentUser.uid});
    b.commit().then(function(){me.nk=k}).catch(function(){});
  }

  /* Aviso de reglas al empezar la sesión */
  function notice(){
    try{if(sessionStorage.rl)return;sessionStorage.rl=1}catch(e){}
    var o=document.createElement('div');o.className='ovl';
    o.innerHTML='<div class="ovb"><h2>'+t('rl_t')+'</h2><div class="mu" style="font-size:15px;margin-bottom:10px">'+t('rl_b')+'</div><button>'+t('rl_ok')+'</button></div>';
    document.body.appendChild(o);
    o.querySelector('button').onclick=function(){o.remove()};
  }

  var h0=window.head;
  window.head=function(){
    h0.apply(this,arguments);
    claim();
    notice();
  };
})();
