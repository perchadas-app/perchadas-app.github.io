(function(){
  /* Textos */
  Object.assign(D,{
    am_find:['Apodo de tu amigo','Friend nickname','Apelido do amigo'],
    am_add:['Enviar solicitud','Send request','Enviar pedido'],
    am_req:['Solicitudes recibidas','Requests received','Pedidos recebidos'],
    am_snt:['Solicitudes enviadas','Requests sent','Pedidos enviados'],
    am_fr:['Mis amigos','My friends','Meus amigos'],
    am_none:['Aún no tienes amigos','No friends yet','Ainda sem amigos'],
    am_yes:['Aceptar','Accept','Aceitar'],
    am_no:['Rechazar','Decline','Recusar'],
    am_cnl:['Cancelar','Cancel','Cancelar'],
    am_chat:['Chat','Chat','Chat'],
    am_rm:['Quitar','Remove','Remover'],
    am_ok:['Solicitud enviada','Request sent','Pedido enviado'],
    am_nf:['No existe ese apodo','That nickname does not exist','Esse apelido não existe'],
    am_me:['Ese eres tú','That is you','Esse é você'],
    am_dup:['Ya hay una solicitud o ya son amigos','A request already exists or you are already friends','Já existe um pedido ou já são amigos'],
    am_acc:['¡Ahora son amigos!','You are now friends!','Agora vocês são amigos!'],
    am_fmt:['Escribe un apodo válido','Type a valid nickname','Digite um apelido válido'],
    ch_ph:['Escribe un mensaje','Type a message','Digite uma mensagem'],
    ch_send:['Enviar','Send','Enviar'],
    ch_bad:['Ese mensaje tiene palabras no permitidas','That message has words that are not allowed','Essa mensagem tem palavras não permitidas'],
    ch_rep:['Reportar','Report','Denunciar'],
    ch_repd:['Reporte enviado al administrador','Report sent to the admin','Denúncia enviada ao administrador'],
    ch_empty:['Escribe el primer mensaje','Write the first message','Escreva a primeira mensagem']
  });
  var AM={es:'Amigos',en:'Friends',pt:'Amigos'};

  /* Estilos */
  var st=document.createElement('style');
  st.textContent=
   '.cho{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,10,15,.95);z-index:70}'+
   '.chb{display:flex;flex-direction:column;width:100%;max-width:480px;height:100%;margin:auto;background:var(--bg)}'+
   '.chh{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--cd);gap:8px}'+
   '.chm{flex:1;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:6px}'+
   '.mg{max-width:80%;padding:8px 12px;border-radius:14px;background:var(--in);align-self:flex-start;word-wrap:break-word;overflow-wrap:anywhere}'+
   '.mg.me{align-self:flex-end;background:var(--ac);color:#1a1200}'+
   '.chf{display:flex;gap:6px;padding:8px;background:var(--cd)}.chf input{margin:0;flex:1;min-width:0}'+
   '.chf button{width:auto!important;margin:0!important;padding:0 16px!important}'+
   '.fr{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--in)}'+
   '.fr .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}'+
   '.fr button{width:auto!important;margin:0!important;padding:8px 12px!important;font-size:14px}';
  document.head.appendChild(st);

  /* Pantalla y botón nuevos */
  var pane=document.createElement('div');pane.id='am';pane.className='hide';
  var adp=$('ad');adp.parentNode.insertBefore(pane,adp.nextSibling);
  var nb=document.createElement('button');nb.id='n_am';nb.className='g';nb.onclick=function(){tab('am')};
  var nav=document.querySelector('.nav');nav.insertBefore(nb,$('n_ad'));

  /* Estado */
  var uid=null,reqIn=[],reqOut=[],unsub=[],info={},chatUn=null,lastMsgs=[];
  function mapDocs(s){return s.docs.map(function(d){var x=d.data();x.id=d.id;return x})}
  function stopWatch(){unsub.forEach(function(f){try{f()}catch(e){}});unsub=[];uid=null;reqIn=[];reqOut=[]}
  function startWatch(){
    var u=auth.currentUser;if(!u||uid===u.uid)return;
    stopWatch();uid=u.uid;
    unsub.push(db.collection('requests').where('to','==',uid).onSnapshot(function(s){reqIn=mapDocs(s);refresh()},function(){}));
    unsub.push(db.collection('requests').where('from','==',uid).onSnapshot(function(s){reqOut=mapDocs(s);refresh()},function(){}));
  }
  function pendIn(){return reqIn.filter(function(r){return r.st==='pending'})}
  function pendOut(){return reqOut.filter(function(r){return r.st==='pending'})}
  function friends(){
    return reqIn.filter(function(r){return r.st==='accepted'}).map(function(r){return{uid:r.from,name:r.fromName,id:r.id}})
      .concat(reqOut.filter(function(r){return r.st==='accepted'}).map(function(r){return{uid:r.to,name:r.toName,id:r.id}}));
  }
  function refresh(){
    var n=pendIn().length;
    nb.textContent=AM[lg]+(n?' ('+n+')':'');
    if(cur==='am')render();
  }
  function loadInfo(){
    friends().forEach(function(f){
      if(info[f.uid]!==undefined)return;
      info[f.uid]=null;
      db.collection('users').doc(f.uid).get().then(function(d){info[f.uid]=d.exists?d.data():{rp:0};if(cur==='am')render()}).catch(function(){});
    });
  }

  /* Pantalla de amigos */
  function render(){
    var old=$('am_in'),val=old?old.value:'',om=$('am_msg'),mt=om?om.textContent:'';
    var h='<div class="c"><input id="am_in" maxlength="16" autocapitalize="off" autocomplete="off" placeholder="'+t('am_find')+'"><button onclick="amAdd()">'+t('am_add')+'</button><div id="am_msg" class="mu"></div></div>';
    var pi=pendIn();
    if(pi.length){
      h+='<div class="c"><b>'+t('am_req')+'</b>'+pi.map(function(r){
        return '<div class="fr"><span class="nm">'+esc(r.fromName)+'</span><button onclick="amAcc(\''+r.id+'\')">'+t('am_yes')+'</button><button class="g" onclick="amDel(\''+r.id+'\')">'+t('am_no')+'</button></div>'}).join('')+'</div>';
    }
    var fl=friends();
    h+='<div class="c"><b>'+t('am_fr')+'</b>'+(fl.map(function(f){
      var i=info[f.uid],rp=i?i.rp:0,k=ri(rp),e=window.emb?window.emb(k,34):'';
      return '<div class="fr">'+e+'<span class="nm">'+esc(f.name)+'<br><span class="mu" style="font-size:12px">'+rank(rp)+'</span></span><button onclick="amChat(\''+f.uid+'\',\''+esc(f.name)+'\')">'+t('am_chat')+'</button><button class="g" onclick="amDel(\''+f.id+'\')">'+t('am_rm')+'</button></div>'}).join('')||'<div class="mu">'+t('am_none')+'</div>')+'</div>';
    var po=pendOut();
    if(po.length){
      h+='<div class="c"><b>'+t('am_snt')+'</b>'+po.map(function(r){
        return '<div class="fr"><span class="nm">'+esc(r.toName)+'</span><button class="g" onclick="amDel(\''+r.id+'\')">'+t('am_cnl')+'</button></div>'}).join('')+'</div>';
    }
    $('am').innerHTML=h;
    $('am_in').value=val;$('am_msg').textContent=mt;
    loadInfo();
  }

  window.amAdd=async function(){
    var v=($('am_in').value||'').trim();function setM(x){var e=$('am_msg');if(e)e.textContent=x}
    if(!/^[A-Za-z0-9_]{3,16}$/.test(v)){setM(t('am_fmt'));return}
    setM('');
    try{
      var n=await db.collection('names').doc(v.toLowerCase()).get();
      var to=null;
      if(n.exists)to=n.data().uid;
      else{
        var tries=[v,v.charAt(0).toUpperCase()+v.slice(1).toLowerCase(),v.toLowerCase()];
        for(var i=0;i<tries.length&&!to;i++){
          var q=await db.collection('users').where('name','==',tries[i]).limit(1).get();
          if(q.docs.length)to=q.docs[0].id;
        }
      }
      if(!to){setM(t('am_nf'));return}
      if(to===uid){setM(t('am_me'));return}
      var a=await db.collection('requests').doc(uid+'_'+to).get();
      var b=await db.collection('requests').doc(to+'_'+uid).get();
      if(a.exists){setM(t('am_dup'));return}
      if(b.exists){
        if(b.data().st==='pending'){await db.collection('requests').doc(to+'_'+uid).update({st:'accepted'});setM(t('am_acc'))}
        else setM(t('am_dup'));
        return;
      }
      var u=await db.collection('users').doc(to).get();
      await db.collection('requests').doc(uid+'_'+to).set({from:uid,to:to,fromName:me.name,toName:u.exists?u.data().name:v,st:'pending',t:TS()});
      setM(t('am_ok'));var ai=$('am_in');if(ai)ai.value='';
    }catch(e){setM(t('err'))}
  };
  window.amAcc=function(id){db.collection('requests').doc(id).update({st:'accepted'}).catch(function(){})};
  window.amDel=function(id){db.collection('requests').doc(id).delete().catch(function(){})};

  /* Chat */
  function badText(s){
    var toks=String(s).split(/[^A-Za-z0-9\u00C0-\u00FF@$]+/);
    for(var i=0;i<toks.length;i++){
      var w=toks[i].normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]/g,'');
      for(var j=0;j<w.length;j+=16){
        var p=w.slice(j,j+16);
        if(p.length>=3&&window.nickCheck&&window.nickCheck(p)==='nk_bad')return true;
      }
    }
    return false;
  }
  window.closeChat=function(){
    if(chatUn){try{chatUn()}catch(e){}chatUn=null}
    var o=document.getElementById('chov');if(o)o.remove();
  };
  window.amChat=function(fu,fname){
    closeChat();
    var cid=[uid,fu].sort().join('_'),col=db.collection('chats').doc(cid).collection('m');
    var o=document.createElement('div');o.className='cho';o.id='chov';
    o.innerHTML='<div class="chb"><div class="chh"><b>'+esc(fname)+'</b><span style="display:flex;gap:6px"><button class="sm g" id="ch_rp">'+t('ch_rep')+'</button><button class="sm g" id="ch_x">✕</button></span></div>'+
      '<div class="chm" id="ch_m"></div><div class="mu" id="ch_e" style="padding:0 10px;min-height:18px"></div>'+
      '<div class="chf"><input id="ch_i" maxlength="300" autocomplete="off" placeholder="'+t('ch_ph')+'"><button id="ch_s">'+t('ch_send')+'</button></div></div>';
    document.body.appendChild(o);
    var box=$('ch_m'),er=$('ch_e'),inp=$('ch_i');
    $('ch_x').onclick=closeChat;
    chatUn=col.orderBy('t').limitToLast(50).onSnapshot(function(s){
      lastMsgs=s.docs.map(function(d){return d.data({serverTimestamps:'estimate'})});
      box.innerHTML=lastMsgs.map(function(x){return '<div class="mg'+(x.from===uid?' me':'')+'">'+esc(x.text)+'</div>'}).join('')||'<div class="mu" style="text-align:center">'+t('ch_empty')+'</div>';
      box.scrollTop=box.scrollHeight;
    },function(){});
    async function send(){
      var v=inp.value.trim();if(!v)return;
      if(badText(v)){er.textContent=t('ch_bad');return}
      er.textContent='';inp.value='';
      try{await col.add({from:uid,text:v,t:TS()})}catch(e){er.textContent=t('err')}
    }
    $('ch_s').onclick=send;
    inp.onkeydown=function(e){if(e.key==='Enter')send()};
    $('ch_rp').onclick=async function(){
      var ev=lastMsgs.filter(function(m){return m.from===fu}).slice(-5).map(function(m){return m.text}).join(' | ').slice(0,300);
      try{
        await db.collection('reports').add({uid:uid,name:me.name,target:fu,why:'Chat ('+fname+'): '+ev,t:TS()});
        er.textContent=t('ch_repd');
      }catch(e){er.textContent=t('err')}
    };
  };

  /* Pestañas: agrega "am" */
  window.tab=function(x){
    cur=x;
    ['tr','tp','pf','ad','am'].forEach(function(y){
      var e=$(y);if(e)e.classList.toggle('hide',y!==x);
      var b=$('n_'+y);if(b)b.classList.toggle('g',y!==x);
    });
    if(x==='tp')tops();
    if(x==='ad')admin();
    if(x==='pf')prof();
    if(x==='am')render();
  };

  try{auth.onAuthStateChanged(function(u){if(!u){stopWatch();closeChat()}})}catch(e){}
  var h1=window.head;
  window.head=function(){
    h1.apply(this,arguments);
    startWatch();
    refresh();
  };
})();
