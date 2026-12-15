/* Perchadas · tema4.js · Top: avisa cuántos puntos faltan para entrar (solo apariencia) */
(function(){
  'use strict';
  var N=20;
  var UN={best:['días','days','dias'],total:['perchadas','reps','perchadas'],xp:['XP','XP','XP'],rp:['puntos','points','pontos']};
  var TX={es:'Te faltan {n} {u} para entrar al Top '+N,en:'You need {n} more {u} to enter the Top '+N,pt:'Faltam {n} {u} para entrar no Top '+N};
  var st=document.createElement('style');
  st.textContent='.topgap{margin:12px 0;padding:12px 14px;border-radius:14px;text-align:center;font-weight:700;color:#ffb020;background:rgba(255,176,32,.08);border:1px solid rgba(255,176,32,.35)}';
  document.head.appendChild(st);

  async function foot(f,s){
    var tp=document.getElementById('tp');
    if(!tp||typeof me==='undefined'||!me||typeof auth==='undefined'||!auth||!auth.currentUser||typeof db==='undefined'||!db)return;
    var rows=tp.querySelectorAll('.tr');
    if(rows.length<N)return;
    var uid=auth.currentUser.uid;
    for(var i=0;i<rows.length;i++){if((rows[i].getAttribute('onclick')||'').indexOf(uid)>-1)return}
    var q=db.collection('users');
    q=s=='r'?q.where('region','==',me.region).limit(200):q.orderBy(f,'desc').limit(30);
    var snap=await q.get();
    var a=snap.docs.map(function(d){return d.data()}).filter(function(u){return !u.banned}).sort(function(p,o){return (o[f]||0)-(p[f]||0)});
    if(a.length<N)return;
    if(typeof tt!=='undefined'&&(tt!==f||ts!==s))return;
    var last=a[N-1][f]||0,mine=me[f]||0;
    if(mine>last)return;
    var need=last-mine+1;
    var L=(typeof lg!=='undefined'&&TX[lg])?lg:'es',k=L=='en'?1:L=='pt'?2:0;
    var old=tp.querySelector('.topgap');if(old)old.remove();
    var d=document.createElement('div');d.className='topgap';
    d.textContent=TX[L].replace('{n}',need).replace('{u}',(UN[f]||UN.xp)[k]);
    tp.appendChild(d);
  }

  var o=window.tops;
  if(typeof o==='function')window.tops=async function(){
    var f=typeof tt!=='undefined'?tt:'best',s=typeof ts!=='undefined'?ts:'g';
    var r=await o.apply(this,arguments);
    try{await foot(f,s)}catch(e){try{console.warn('tema4',e)}catch(_){}}
    return r;
  };
})();
