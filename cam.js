// Camara estable: cuerpo completo, imagen clara y reto en vivo (anti-video)
Object.assign(D,{
c_cuerpo:['Ponte frente a la cámara y no apoyes las rodillas en el piso','Get in view and keep your knees off the floor','Fique à frente da câmera e não apoie os joelhos no chão'],
c_luz:['Busca un lugar más claro y limpia la lente','Find a brighter spot and clean the lens','Procure um lugar mais claro e limpe a lente'],
ch0:['Reto: levanta tu mano derecha','Challenge: raise your right hand','Desafio: levante a mão direita'],
ch1:['Reto: levanta tu mano izquierda','Challenge: raise your left hand','Desafio: levante a mão esquerda'],
ch2:['Reto: levanta las dos manos','Challenge: raise both hands','Desafio: levante as duas mãos'],
plank:['¡Bien! Ponte en plancha, empieza en 6 segundos','Good! Get in plank, it starts in 6 seconds','Boa! Fique em prancha, começa em 6 segundos'],
rst:['Reiniciando cámara...','Restarting camera...','Reiniciando câmera...'],
s1:['Apoya el celular a 2 metros y que se vea tu cuerpo completo.','Prop your phone 2 meters away, full body visible.','Apoie o celular a 2 metros, corpo inteiro visível.'],
s2:['Con los 3 puntos verdes, haz el reto que te pida.','With all 3 dots green, do the challenge it asks.','Com os 3 pontos verdes, faça o desafio pedido.'],
s3:['Luego ponte en plancha y empieza solo.','Then get in plank and it starts by itself.','Depois fique em prancha e começa sozinho.']});
const CK2=['cam','luz','cuerpo'];
let ph=0,ch=0,chT=0,okC=0,ctr=0,gen=0,busy=0,lastRes=0,lim=30000,wd=0,hold={},lastL=null,lastW=null,lastLT=0,ael=null,lostT=0;
function deb(k,raw,grace){
  const n=Date.now(),h=hold[k]||(hold[k]={v:false,f:0});
  if(raw){h.f=0;h.v=true}
  else{if(!h.f)h.f=n;if(n-h.f>grace)h.v=false}
  return h.v;
}
function ang3(a,b,c){
  const u=[a.x-b.x,a.y-b.y,a.z-b.z],v=[c.x-b.x,c.y-b.y,c.z-b.z];
  const d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2],n=Math.hypot(u[0],u[1],u[2])*Math.hypot(v[0],v[1],v[2]);
  return n?Math.acos(Math.max(-1,Math.min(1,d/n)))*180/Math.PI:180;
}
function bright(){const q=sm.getContext('2d');q.drawImage($('cv'),0,0,32,24);const d=q.getImageData(0,0,32,24).data,v=[];for(let i=0;i<d.length;i+=4)v.push(d[i]*.3+d[i+1]*.59+d[i+2]*.11);const m=v.reduce((a,b)=>a+b)/v.length;ctr=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/v.length);return m}
function mk(){
 gen++;busy=0;
 try{if(pose)Promise.resolve(pose.close()).catch(()=>{})}catch(x){}
 pose=new Pose({locateFile:f=>'https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5.1675469404/'+f});
 pose.setOptions({modelComplexity:1,smoothLandmarks:true,enableSegmentation:false,minDetectionConfidence:.5,minTrackingConfidence:.5});
 pose.onResults(res);lastRes=Date.now()}
async function cam(){
 if(me.banned)return;
  try{vd.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960},height:{ideal:720}}});await vd.play()}
 catch(x){ms(t('nocam'));return}
 lim=30000;mk();run=1;ph=0;hold={};lastL=null;lastW=null;ael=null;
 $('b1').classList.add('hide');$('b3').classList.remove('hide');
 clearInterval(wd);
 wd=setInterval(()=>{
  if(!run){clearInterval(wd);return}
  if(vd.paused)vd.play().catch(()=>{});
  if(Date.now()-lastRes>lim){ms(t('rst'));lim=12000;mk()}
 },2000);
 (function pump(){
  if(!run)return;
  if(!busy&&vd.readyState>=2){busy=1;const g=gen;pose.send({image:vd}).catch(()=>{}).then(()=>{if(g==gen)busy=0})}
  setTimeout(pump,30)
 })();
}
function res(r){
 const now=Date.now();lastRes=now;lim=4000;
  const x=$('cv').getContext('2d');x.setTransform(2,0,0,2,0,0);x.drawImage(r.image,0,0,480,360);
 if(now-lt>=1000){lt=now;lum=bright()}
 let L=r.poseLandmarks;
 let W=r.poseWorldLandmarks;
 if(L){lastL=L;lastW=W;lastLT=now}else if(lastL&&now-lastLT<700){L=lastL;W=lastW}
 const c={cam:vd.videoWidth>0,luz:deb('luz',lum>35&&lum<240&&ctr>10,900),cuerpo:false};let e=null;
 if(L){
  const sc=SD.map(s=>Math.min(...s.map(i=>L[i].visibility))),k=sc[0]>=sc[1]?0:1,P=SD[k].map(i=>L[i]);
        const kq=L[k?26:25],aq=L[k?28:27],hq=L[k?24:23],kneesDown=kq.visibility>.5&&aq.visibility>.5&&hq.visibility>.5&&ang(hq,kq,aq)<140,inside=!kneesDown;
    c.cuerpo=deb('cuerpo',inside,live?3000:1000);
  let el=ang(P[0],P[1],P[2]),bd=ang(P[0],P[3],P[4]);
  if(W&&W.length>=29){const Q=SD[k].map(i=>W[i]);el=Math.min(el,ang3(Q[0],Q[1],Q[2]));bd=Math.max(bd,ang3(Q[0],Q[3],Q[4]))}
  ael=ael==null?el:ael*.5+el*.5;
    e={el:ael,bd:(P[4].visibility<.5?180:bd)};
  draw(x,L);
 }else{c.cuerpo=deb('cuerpo',false,1000)}
 const bad=CK2.find(k=>!c[k]);
 $('ck').innerHTML=CK2.map(k=>'<i class="dot'+(c[k]?' on':'')+'"></i>').join('');
 okSince=bad?0:(okSince||now);
 if(!live){
  if(ph==2){if(!cd)ph=0;return}
  if(bad){ph=0;ms(t('c_'+bad));return}
  if(ph==0){ms(t('ready'));if(now-okSince>1000){ph=1;ch=Math.floor(Math.random()*3);chT=now;okC=0}return}
  ms(t('ch'+ch));
  if(!L)return;
  const up=w=>w.visibility>.4&&w.y<L[0].y-.03,l=up(L[15]),rt=up(L[16]),ok=ch==0?rt&&!l:ch==1?l&&!rt:l&&rt;
  okC=ok?(okC||now):0;
  if(okC&&now-okC>900){ph=2;ms(t('plank'));cd=setTimeout(go,6000)}
  else if(now-chT>25000){ph=0;okSince=0}
  return}
 if(bad){ms(t('paused')+': '+t('c_'+bad));return}
 if(!e)return;
 if(e.bd<=140){ms(t('straight')+' · '+Math.round(e.bd)+'°');return}
 ms(t('now')+' · '+Math.round(e.el)+'°');
 if(e.el<105)dn=1;
 if(dn&&e.el>145){dn=0;if(now-lastRep<600)fl++;else{cnt++;lastRep=now;$('ct').textContent=cnt}}
}
function go(){live=1;cd=0;ph=0;cnt=0;fl=0;dn=0;lastRep=0;ael=null;$('ct').textContent=0}
apply();
