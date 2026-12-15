/* Perchadas · tema.js v2 · solo apariencia (no cambia la lógica de la app) */
(function(){
  'use strict';
  function safe(n,f){try{f()}catch(e){try{console.warn('tema:'+n,e)}catch(_){}}}
  function G(i){return document.getElementById(i)}
  function R(a,b){return a+Math.random()*(b-a)}

  /* Fuentes y barra del navegador */
  safe('fuentes',function(){
    var fl=document.createElement('link');fl.rel='stylesheet';
    fl.href='https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Orbitron:wght@700;900&display=swap';
    document.head.appendChild(fl);
    var mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.setAttribute('content','#070d14');
  });

  function ico(p){return 'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'>"+p+"</svg>")+'")'}
  var I={
    tr:ico("<path d='M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12'/>"),
    tp:ico("<path d='M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3'/>"),
    pf:ico("<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4 4-6 8-6s8 2 8 6'/>"),
    am:ico("<circle cx='9' cy='8' r='3.5'/><path d='M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5'/><path d='M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2.2.6 3.5 2.3 3.5 5.2'/>"),
    ad:ico("<path d='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z'/>"),
    cam:ico("<path d='M3 8h4l2-3h6l2 3h4v11H3z'/><circle cx='12' cy='13' r='3.5'/>"),
    sun:ico("<circle cx='12' cy='12' r='4'/><path d='M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1'/>"),
    body:ico("<circle cx='12' cy='5' r='2.5'/><path d='M12 8v7M8 11h8M12 15l-3 6M12 15l3 6'/>")
  };
  var FLAME='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5z" fill="currentColor"/></svg>';

  var css=`
:root{--bg:#0a1118;--cd:#142030;--in:#1c2d41;--tx:#f1f5f9;--mu:#8ea4b8;--ac:#ffb020;--ok:#4be3a8;--no:#ff5d6c;--line:rgba(255,255,255,.09);--rk:#ffb020;--rkr:255,176,32;--fd:'Rajdhani','Barlow Condensed','Oswald','Arial Narrow',system-ui,sans-serif;--fn:'Orbitron','Rajdhani',system-ui,sans-serif}
html{-webkit-tap-highlight-color:transparent}
body{font-family:var(--fd)!important;font-size:17px;font-weight:500;letter-spacing:.2px;background:radial-gradient(900px 520px at 50% -8%,rgba(var(--rkr),.22),transparent 62%),radial-gradient(700px 500px at 105% 105%,rgba(80,130,255,.16),transparent 60%),radial-gradient(600px 420px at -10% 60%,rgba(255,90,60,.09),transparent 60%),#070d14!important;background-attachment:fixed!important;padding-bottom:120px!important}
body::before{content:'';position:fixed;left:0;top:0;right:0;bottom:0;z-index:-2;background:repeating-linear-gradient(135deg,rgba(255,255,255,.022) 0 2px,transparent 2px 16px);pointer-events:none}
.orbs,.embers{position:fixed;left:0;top:0;right:0;bottom:0;z-index:-1;overflow:hidden;pointer-events:none}
.orbs i{position:absolute;width:70vw;height:70vw;max-width:420px;max-height:420px;border-radius:50%;background:radial-gradient(circle,rgba(var(--rkr),.16),transparent 65%);animation:drift 22s ease-in-out infinite alternate}
.orbs i:nth-child(1){left:-15%;top:10%}.orbs i:nth-child(2){right:-20%;top:45%;background:radial-gradient(circle,rgba(90,130,255,.16),transparent 65%);animation-duration:28s}.orbs i:nth-child(3){left:20%;bottom:-15%;background:radial-gradient(circle,rgba(255,80,110,.10),transparent 65%);animation-duration:34s}
@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(40px,-60px) scale(1.2)}}
.embers i{position:absolute;bottom:-20px;border-radius:50%;background:rgba(var(--rkr),.95);box-shadow:0 0 10px 2px rgba(var(--rkr),.55);opacity:0;animation:rise linear infinite}
@keyframes rise{0%{transform:translate3d(0,0,0) scale(.6);opacity:0}12%{opacity:.9}100%{transform:translate3d(var(--dx,20px),-108vh,0) scale(1);opacity:0}}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
#tr,#tp,#pf,#ad,#am,#au{animation:fadeUp .4s ease both}
.hide{display:none!important}

.hd{margin:6px 0 12px!important;gap:12px!important}
.hd svg{width:42px;height:42px;filter:drop-shadow(0 4px 14px rgba(var(--rkr),.6));animation:bob 4s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(-4deg)}}
.hd h1{font-family:var(--fn)!important;font-size:21px!important;font-weight:900;letter-spacing:3px!important;text-transform:uppercase;background:linear-gradient(90deg,#fff 0%,#ffd27a 25%,#ff9a2e 50%,#ffd27a 75%,#fff 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 7s linear infinite}
@keyframes shine{to{background-position:-200% 0}}
.hd select{background:rgba(20,32,48,.7)!important;border:1px solid var(--line)!important;border-radius:12px!important;font-family:var(--fd);font-weight:600;color:var(--tx);padding:9px 10px!important}

.hero{display:flex;flex-direction:column;align-items:center;margin:2px 0 4px}
.hero svg.emb{animation:float 4.5s ease-in-out infinite;filter:drop-shadow(0 12px 30px rgba(var(--rkr),.55))}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.feats{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0 2px}
.feats span{padding:4px 12px;border-radius:99px;font-weight:700;font-size:14px;background:rgba(255,255,255,.06);border:1px solid var(--line);color:#dbe6ef}

.c{position:relative;background:linear-gradient(160deg,rgba(28,45,65,.80),rgba(14,24,36,.80))!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--line)!important;border-radius:20px!important;padding:16px!important;margin:12px 0!important;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06)}
.c::before{content:'';position:absolute;left:20px;right:20px;top:-1px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--rk),transparent);opacity:.95}

button{position:relative;overflow:hidden;font-family:var(--fd)!important;font-weight:700!important;font-size:17px;letter-spacing:1.2px;text-transform:uppercase;border-radius:14px!important;background:linear-gradient(180deg,#ffd470,#ffa21a 55%,#ff8a0a)!important;color:#2a1700!important;box-shadow:0 6px 18px rgba(255,150,20,.32),inset 0 1px 0 rgba(255,255,255,.55),inset 0 -3px 0 rgba(160,70,0,.35);transition:transform .08s,filter .2s;-webkit-user-select:none;user-select:none}
button:active{transform:translateY(1px) scale(.98);filter:brightness(.95)}
button.g{background:linear-gradient(180deg,rgba(40,60,85,.9),rgba(24,38,56,.9))!important;color:var(--tx)!important;border:1px solid var(--line);box-shadow:0 4px 12px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08)}
button:disabled{opacity:.45;filter:grayscale(.4)}
#b1::after,#b3::after,#au>button:not(.g)::after,#pf>button:not(.g)::after{content:'';position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:sweep 3.8s ease-in-out infinite;pointer-events:none}
@keyframes sweep{0%,55%{left:-60%}100%{left:130%}}
.rpl{position:absolute;border-radius:50%;background:rgba(255,255,255,.35);transform:scale(0);animation:rp .6s ease-out;pointer-events:none}
@keyframes rp{to{transform:scale(2.6);opacity:0}}
input,select{font-family:var(--fd)!important;font-size:17px;font-weight:600;background:rgba(6,12,20,.72)!important;border:1px solid var(--line)!important;border-radius:14px!important;color:var(--tx);box-shadow:inset 0 2px 6px rgba(0,0,0,.45);transition:border-color .2s,box-shadow .2s}
input:focus,select:focus{outline:none;border-color:#ffb020!important;box-shadow:0 0 0 3px rgba(255,176,32,.22),inset 0 2px 6px rgba(0,0,0,.45)}
::placeholder{color:#62788d}

.bar{height:12px!important;background:rgba(0,0,0,.45)!important;border-radius:8px!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.6)}
.bar i{position:relative;background:linear-gradient(90deg,#ff8a0a,#ffd470)!important;box-shadow:0 0 12px rgba(255,170,30,.7);animation:barin .9s cubic-bezier(.2,.8,.2,1) both}
@keyframes barin{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.bar i::after{content:'';position:absolute;left:0;top:0;right:0;bottom:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.28) 0 6px,transparent 6px 14px);animation:stripes 1.2s linear infinite}
@keyframes stripes{to{background-position:28px 0}}

.chips{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px}
.chip{display:inline-flex;align-items:center;gap:5px;padding:2px 10px 2px 9px;border-radius:99px;background:rgba(255,255,255,.07);border:1px solid var(--line);font-weight:700;font-size:14px;color:var(--tx)}
.chip b{font-family:var(--fn);font-size:13px}
.chip.fire{color:#ffb020;border-color:rgba(255,176,32,.45);background:rgba(255,176,32,.13)}
.chip.cold{color:var(--mu)}

.ringwrap{position:relative;width:min(230px,66vw);aspect-ratio:1/1;margin:10px auto 4px}
.ringwrap svg.ring{position:absolute;left:0;top:0;width:100%;height:100%;transform:rotate(-90deg)}
.ring circle{fill:none}
.ring .rb{stroke:rgba(255,255,255,.05);stroke-width:2}
.ring .sg{stroke:rgba(255,255,255,.10);stroke-width:10;stroke-linecap:butt;transition:stroke .2s,filter .2s}
.ring .sg.on{stroke:url(#rgG);filter:drop-shadow(0 0 6px rgba(255,170,30,.9))}
.big{font-family:var(--fn)!important;font-size:96px!important;font-weight:900;background:linear-gradient(180deg,#fff,#ffd270 45%,#ff8a1c);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 6px 22px rgba(255,150,20,.5));margin:8px 0 2px}
.ringwrap #ct{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;margin:0!important;line-height:1}
#ct.l3{font-size:68px!important}
.big.pop{animation:pop .28s ease-out}@keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.22)}100%{transform:scale(1)}}
.xpop{position:absolute;left:50%;top:16%;z-index:3;font-family:var(--fn);font-weight:900;font-size:20px;color:var(--ok);text-shadow:0 0 12px rgba(75,227,168,.8);pointer-events:none;animation:xpop .95s ease-out forwards}
@keyframes xpop{from{opacity:1;transform:translate(-50%,0)}to{opacity:0;transform:translate(-50%,-48px)}}
#ms{font-weight:600;font-size:16px;min-height:24px}

.vf{position:relative}
.vf #cv{display:block;width:100%}
#cv{border-radius:18px!important;border:2px solid rgba(var(--rkr),.55);box-shadow:0 0 0 4px rgba(var(--rkr),.08),0 12px 40px rgba(0,0,0,.6),0 0 40px rgba(var(--rkr),.18)}
.vf::before{content:'';position:absolute;left:12px;top:12px;right:12px;bottom:12px;pointer-events:none;z-index:2;background:linear-gradient(var(--rk),var(--rk)) top left/26px 3px no-repeat,linear-gradient(var(--rk),var(--rk)) top left/3px 26px no-repeat,linear-gradient(var(--rk),var(--rk)) top right/26px 3px no-repeat,linear-gradient(var(--rk),var(--rk)) top right/3px 26px no-repeat,linear-gradient(var(--rk),var(--rk)) bottom left/26px 3px no-repeat,linear-gradient(var(--rk),var(--rk)) bottom left/3px 26px no-repeat,linear-gradient(var(--rk),var(--rk)) bottom right/26px 3px no-repeat,linear-gradient(var(--rk),var(--rk)) bottom right/3px 26px no-repeat;opacity:.9}
.vf .live{position:absolute;top:20px;left:22px;z-index:3;display:none;align-items:center;gap:6px;font-family:var(--fn);font-size:11px;font-weight:700;letter-spacing:2px;color:#fff;background:rgba(0,0,0,.5);padding:4px 10px;border-radius:99px}
.vf .live i{width:8px;height:8px;border-radius:50%;background:var(--no);box-shadow:0 0 8px var(--no);animation:blink 1s ease-in-out infinite}
@keyframes blink{50%{opacity:.25}}
body.training .vf .live{display:flex}
.vf .scan{position:absolute;left:14px;right:14px;top:14px;height:2px;z-index:2;background:linear-gradient(90deg,transparent,rgba(var(--rkr),.9),transparent);opacity:0;pointer-events:none}
body.training .vf .scan{opacity:.5;animation:scan 3.2s linear infinite}
@keyframes scan{from{top:14px}to{top:calc(100% - 16px)}}

.dots{gap:14px!important;margin:14px 0 4px!important}
.dot{width:44px!important;height:44px!important;border-radius:14px!important;background:rgba(255,93,108,.12)!important;border:1px solid rgba(255,93,108,.5);color:var(--no);box-shadow:0 0 14px rgba(255,93,108,.3);display:flex;align-items:center;justify-content:center;transition:all .25s}
.dot::before{content:'';width:22px;height:22px;background:currentColor;-webkit-mask:var(--di) center/contain no-repeat;mask:var(--di) center/contain no-repeat}
.dot:nth-child(1){--di:${I.cam}}.dot:nth-child(2){--di:${I.sun}}.dot:nth-child(3){--di:${I.body}}
.dot.on{background:rgba(75,227,168,.14)!important;border-color:rgba(75,227,168,.6);color:var(--ok);box-shadow:0 0 16px rgba(75,227,168,.45)}

.k{padding:10px 0!important;border-bottom:1px solid rgba(255,255,255,.07)!important;font-weight:600}
.k b{font-family:var(--fn);font-size:15px;letter-spacing:.5px}
.mu{color:var(--mu)}
.tr{padding:10px 6px!important;border-bottom:1px solid rgba(255,255,255,.06)!important;border-radius:12px;transition:background .15s}
.tr:active{background:rgba(255,176,32,.12)}.tr .nm{font-weight:700;font-size:18px}
.c>.tr:nth-child(1){background:linear-gradient(90deg,rgba(255,200,60,.20),transparent)}
.c>.tr:nth-child(2){background:linear-gradient(90deg,rgba(200,210,225,.15),transparent)}
.c>.tr:nth-child(3){background:linear-gradient(90deg,rgba(205,127,50,.18),transparent)}
.c>.tr:nth-child(1)>.mu:first-child{color:#ffd24a!important;font-weight:800;font-size:19px}
.haspod>.tr:nth-child(-n+3){display:none}
.onlypod{display:none}
.skl{height:58px;border-radius:14px;margin:10px 0;background:linear-gradient(90deg,rgba(255,255,255,.04),rgba(255,255,255,.12),rgba(255,255,255,.04));background-size:200% 100%;animation:shim 1.2s linear infinite}
@keyframes shim{to{background-position:-200% 0}}

.podium{display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:16px 0 -4px;padding:0 4px;border-bottom:2px solid rgba(var(--rkr),.45);box-shadow:0 10px 24px -14px rgba(var(--rkr),.8)}
.pd{flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;cursor:pointer;min-width:0;animation:pdup .65s cubic-bezier(.2,.9,.3,1.2) both}
.pd.p1{animation-delay:.2s}.pd.p2{animation-delay:.05s}.pd.p3{animation-delay:.35s}
@keyframes pdup{from{opacity:0;transform:translateY(46px) scale(.9)}to{opacity:1;transform:none}}
.pd svg.emb{flex:none}
.pd.p1 svg.emb{filter:drop-shadow(0 0 18px rgba(255,200,60,.85))}
.pd .nm2{font-weight:700;font-size:16px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px}
.pd .vl{font-family:var(--fn);font-size:12px;font-weight:700;color:var(--mu);margin-bottom:6px;white-space:nowrap}
.pd .base{width:100%;border-radius:14px 14px 0 0;display:flex;align-items:flex-start;justify-content:center;padding-top:8px;font-family:var(--fn);font-weight:900;font-size:26px;border:1px solid transparent;border-bottom:0}
.pd.p1 .base{height:92px;background:linear-gradient(180deg,rgba(255,200,60,.55),rgba(255,176,32,.06));color:#ffe08a;border-color:rgba(255,200,60,.5);box-shadow:0 -8px 30px rgba(255,176,32,.25)}
.pd.p2 .base{height:68px;background:linear-gradient(180deg,rgba(200,215,230,.42),rgba(200,215,230,.04));color:#e6eef6;border-color:rgba(200,215,230,.35)}
.pd.p3 .base{height:52px;background:linear-gradient(180deg,rgba(205,127,50,.5),rgba(205,127,50,.05));color:#f0b98a;border-color:rgba(205,127,50,.4)}

.nav{left:10px!important;right:10px!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;max-width:460px!important;margin:auto!important;padding:7px!important;gap:4px!important;border-radius:26px!important;background:rgba(10,17,26,.84)!important;border:1px solid var(--line);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 14px 40px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.07)}
.nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:8px 2px 7px!important;font-size:11.5px!important;letter-spacing:.8px;border-radius:20px!important;transition:background .25s,color .25s,transform .08s}
.nav button.g{background:transparent!important;box-shadow:none!important;border:0;color:#8ea4b8!important}
.nav button::before{content:'';width:23px;height:23px;background:currentColor;-webkit-mask:var(--ic) center/contain no-repeat;mask:var(--ic) center/contain no-repeat}
#n_tr{--ic:${I.tr}}#n_tp{--ic:${I.tp}}#n_pf{--ic:${I.pf}}#n_am{--ic:${I.am}}#n_ad{--ic:${I.ad}}

.rkbox,.pfb,.ovb{background:linear-gradient(160deg,rgba(30,48,70,.97),rgba(12,20,32,.97))!important;border:1px solid var(--line);border-top:3px solid var(--rk)!important;border-radius:22px!important;box-shadow:0 24px 70px rgba(0,0,0,.7)}
.rk{border-radius:16px!important;background:rgba(10,17,26,.55)!important}
.chb{background:#09111a!important}.chh,.chf{background:rgba(20,32,48,.92)!important}
.mg{border-radius:18px 18px 18px 6px!important;background:rgba(40,60,85,.92)!important}
.mg.me{border-radius:18px 18px 6px 18px!important;background:linear-gradient(180deg,#ffc24a,#ff9a1a)!important}
::-webkit-scrollbar{width:0;height:0}
::selection{background:rgba(255,176,32,.35)}

#cel{position:fixed;left:0;top:0;right:0;bottom:0;z-index:120;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at 50% 40%,rgba(var(--rkr),.30),rgba(4,8,14,.94) 70%);animation:fade .35s ease both;transition:opacity .3s}
#cel.out{opacity:0}
@keyframes fade{from{opacity:0}to{opacity:1}}
#cel canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.cel-b{position:relative;width:100%;max-width:400px;text-align:center;padding:26px 18px 20px;border-radius:26px;background:linear-gradient(160deg,rgba(30,48,70,.97),rgba(12,20,32,.97));border:1px solid var(--line);border-top:3px solid var(--rk);box-shadow:0 30px 80px rgba(0,0,0,.7);animation:celin .6s cubic-bezier(.2,.9,.3,1.25) both}
@keyframes celin{from{opacity:0;transform:scale(.8) translateY(30px)}to{opacity:1;transform:none}}
.cel-b svg.emb{animation:spin 3.6s ease-in-out infinite alternate}
.cel-t{font-family:var(--fn);font-weight:900;font-size:23px;letter-spacing:1.5px;text-transform:uppercase;margin:8px 0 2px;background:linear-gradient(90deg,#fff,#ffd27a 60%,#ff9a2e);-webkit-background-clip:text;background-clip:text;color:transparent}
.cel-s{font-weight:700;font-size:20px;color:var(--mu);margin-bottom:4px}
.cel-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 18px}
.cel-chips span{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;background:rgba(255,255,255,.07);border:1px solid var(--line);font-weight:700}
.cel-chips span.fire{color:#ffb020;border-color:rgba(255,176,32,.45);background:rgba(255,176,32,.13)}
.cel-chips b{font-family:var(--fn);font-size:14px}

#splash{position:fixed;left:0;top:0;right:0;bottom:0;z-index:300;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 38%,rgba(var(--rkr),.30),rgba(5,10,16,0) 62%),#050a10;transition:opacity .5s ease,visibility .5s}
#splash.out{opacity:0;visibility:hidden}
.sp-in{text-align:center;animation:spin1 .9s cubic-bezier(.2,.9,.3,1.2) both}
@keyframes spin1{from{opacity:0;transform:scale(.7) translateY(20px)}to{opacity:1;transform:none}}
.sp-in svg.emb{animation:float 3s ease-in-out infinite;filter:drop-shadow(0 12px 30px rgba(var(--rkr),.6))}
.sp-t{font-family:var(--fn);font-weight:900;font-size:30px;letter-spacing:8px;margin:10px 0 4px;padding-left:8px;background:linear-gradient(90deg,#fff,#ffd27a 55%,#ff9a2e);-webkit-background-clip:text;background-clip:text;color:transparent}
.sp-s{color:var(--mu);font-weight:600;letter-spacing:1px}
.sp-bar{width:170px;height:4px;border-radius:4px;background:rgba(255,255,255,.1);margin:18px auto 0;overflow:hidden}
.sp-bar i{display:block;height:100%;transform-origin:left;background:linear-gradient(90deg,#ff8a0a,#ffd470);animation:load 1.2s ease-out both}
@keyframes load{from{transform:scaleX(0)}to{transform:scaleX(1)}}

body.training .embers,body.training .orbs{display:none}
body.training .c,body.training .nav{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
body.training .nav{background:rgba(10,17,26,.97)!important}
body.training .bar i::after,body.training .hd h1,body.training .hd svg,body.training #b1::after,body.training #b3::after{animation:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;
  safe('css',function(){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st)});

  /* Textos nuevos (es, en, pt) */
  safe('textos',function(){
    Object.assign(D,{
      f1:['Cuenta tus perchadas con IA','AI counts your push-ups','IA conta suas flexões'],
      f2:['7 rangos por conquistar','7 ranks to conquer','7 ranks para conquistar'],
      f3:['Tops mundiales y por país','Global and country tops','Tops mundial e por país'],
      c_sum:['¡Sesión guardada!','Session saved!','Sessão salva!'],
      c_lv:['¡Subiste de nivel!','Level up!','Subiu de nível!'],
      c_rk:['¡Nuevo rango!','New rank!','Novo rank!'],
      c_ok:['Seguir','Keep going','Continuar']
    });
  });

  /* Luces y brasas de fondo */
  safe('fondo',function(){
    var o=document.createElement('div');o.className='orbs';o.innerHTML='<i></i><i></i><i></i>';
    document.body.insertBefore(o,document.body.firstChild);
    var e=document.createElement('div');e.className='embers';
    for(var i=0;i<14;i++){var s=document.createElement('i'),z=R(3,7);
      s.style.cssText='left:'+R(2,98).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;--dx:'+R(-60,60).toFixed(0)+'px;animation-duration:'+R(9,19).toFixed(1)+'s;animation-delay:-'+R(0,16).toFixed(1)+'s';
                                e.appendChild(s)}
    document.body.insertBefore(e,document.body.firstChild);
  });

  /* Escudo y frases en la pantalla de entrada */
  safe('entrada',function(){
    var au=G('au');if(!au||!window.emb)return;
    var h=document.createElement('div');h.className='hero';
    h.innerHTML=window.emb(5,150)+'<div class="feats"><span data-i="f1"></span><span data-i="f2"></span><span data-i="f3"></span></div>';
    au.parentNode.insertBefore(h,au);
    var sync=function(){h.style.display=au.classList.contains('hide')?'none':''};
    sync();new MutationObserver(sync).observe(au,{attributes:true,attributeFilter:['class']});
    try{apply()}catch(e){}
  });

  /* El color de tu rango tiñe toda la app + chips de nivel y racha */
  function hex2rgb(h){h=String(h).replace('#','');return parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)}
  function setRank(k){
    var c=RC[k];if(!c)return;
    var s=document.body.style;s.setProperty('--rk',c);s.setProperty('--rkr',hex2rgb(c));
  }
  function chipify(hdc){
    var els=hdc.querySelectorAll('.mu');
    for(var i=0;i<els.length;i++){
      var e=els[i];if(e.getAttribute('data-ch'))continue;
      var tx=e.textContent;if(tx.indexOf('·')<0)continue;
      var m=tx.match(/\d+/g);if(!m||m.length<2)continue;
      var lv=tx.split('·')[0].replace(/\d+/g,'').trim();
      e.setAttribute('data-ch','1');e.className='chips';
      e.innerHTML='<span class="chip"><span>'+esc(lv)+'</span> <b>'+m[0]+'</b></span><span class="chip '+(+m[1]>0?'fire':'cold')+'">'+FLAME+' <b>'+m[1]+'</b></span>';
    }
  }
  safe('rango',function(){
    var hdc=G('hdc');if(!hdc)return;
    new MutationObserver(function(){safe('rango2',function(){
      var s=hdc.querySelector('svg.emb'),m=s&&/\be(\d)\b/.exec(s.getAttribute('class')||'');
      if(m)setRank(+m[1]);
      chipify(hdc);
    })}).observe(hdc,{childList:true,subtree:true});
  });

  /* Entrenar: visor de cámara, anillo de 10 y contador */
  var ringWrap=null;
  safe('entrenar',function(){
    var ct=G('ct');if(!ct)return;
    var cv=G('cv');
    if(cv){
      var vf=document.createElement('div');vf.className='vf';
      cv.parentNode.insertBefore(vf,cv);vf.appendChild(cv);
      vf.insertAdjacentHTML('beforeend','<div class="scan"></div><div class="live"><i></i>LIVE</div>');
    }
    var Rr=92,C=2*Math.PI*Rr,seg=C/10,s='<svg class="ring" viewBox="0 0 220 220"><defs><linearGradient id="rgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd470"/><stop offset="1" stop-color="#ff7a0a"/></linearGradient></defs><circle class="rb" cx="110" cy="110" r="'+Rr+'"/>';
    for(var i=0;i<10;i++)s+='<circle class="sg" cx="110" cy="110" r="'+Rr+'" stroke-dasharray="'+(seg-9).toFixed(2)+' '+C.toFixed(2)+'" stroke-dashoffset="'+(-(i*seg+4.5)).toFixed(2)+'"/>';
    s+='</svg>';
    var W=document.createElement('div');W.className='ringwrap';W.innerHTML=s;
    ct.parentNode.insertBefore(W,ct);W.appendChild(ct);ringWrap=W;
    var segs=W.querySelectorAll('.sg'),rst=0,prev=parseInt(ct.textContent,10)||0,last=ct.textContent;
    function paint(n,fin){
      clearTimeout(rst);
      var k=n%10,lit=(n>0&&k===0&&!fin)?10:k;
      for(var j=0;j<10;j++)segs[j].classList.toggle('on',j<lit);
      if(lit===10)rst=setTimeout(function(){paint(n,true)},650);
    }
    new MutationObserver(function(){
      var v=ct.textContent;if(v===last)return;last=v;
      var n=parseInt(v,10)||0;
      ct.classList.toggle('l3',n>=100);
      paint(n);
      if(n>prev){
        ct.classList.remove('pop');void ct.offsetWidth;ct.classList.add('pop');
        try{navigator.vibrate&&navigator.vibrate(35)}catch(e){}
        var p=document.createElement('div');p.className='xpop';p.textContent='+10';W.appendChild(p);setTimeout(function(){p.remove()},1000);
      }
      prev=n;
    }).observe(ct,{childList:true,characterData:true,subtree:true});
  });

  /* Modo ligero mientras la cámara está encendida (menos efectos = más fluidez) */
  safe('entrenando',function(){
    var b3=G('b3');if(!b3)return;
    var f=function(){document.body.classList.toggle('training',!b3.classList.contains('hide'))};
    f();new MutationObserver(f).observe(b3,{attributes:true,attributeFilter:['class']});
  });

  /* Esqueleto neón (si algo falla, se usa el dibujo original) */
  safe('esqueleto',function(){
    var od=window.draw;if(typeof od!=='function')return;
    var J=[11,12,13,14,15,16,23,24,25,26,27,28];
    window.draw=function(x,L){
      try{
        var hot=false;try{hot=!!dn}catch(e){}
        var c=hot?'255,176,32':'75,227,168',W=480,H=360,N=CN;
        var sg=N.filter(function(p){return L[p[0]].visibility>.4&&L[p[1]].visibility>.4});
        x.lineCap='round';x.lineJoin='round';
        function path(){x.beginPath();sg.forEach(function(p){x.moveTo(L[p[0]].x*W,L[p[0]].y*H);x.lineTo(L[p[1]].x*W,L[p[1]].y*H)})}
        path();x.strokeStyle='rgba('+c+',.22)';x.lineWidth=14;x.stroke();
        path();x.strokeStyle='rgba('+c+',.95)';x.lineWidth=5;x.stroke();
        path();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=1.6;x.stroke();
        J.forEach(function(i){var p=L[i];if(!p||p.visibility<=.4)return;
          x.beginPath();x.arc(p.x*W,p.y*H,6.5,0,6.3);x.fillStyle='rgba(8,14,22,.9)';x.fill();x.lineWidth=2.5;x.strokeStyle='rgb('+c+')';x.stroke();
          x.beginPath();x.arc(p.x*W,p.y*H,2.2,0,6.3);x.fillStyle='#fff';x.fill()});
      }catch(e){od(x,L)}
    };
  });

  /* Celebración al guardar */
  function confetti(cv,n){
    var x=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,cols=['#ffd470','#ff8a0a','#4be3a8','#6fd3e8','#c78bff','#ff6b6b','#ffffff'],P=[];
    for(var i=0;i<n;i++)P.push({x:W/2,y:H*.42,vx:R(-9,9),vy:R(-17,-4),s:R(5,10),c:cols[i%cols.length],r:R(0,6),vr:R(-.4,.4)});
    var t0=performance.now();
    (function f(now){
      if(!cv.isConnected)return;
      x.clearRect(0,0,W,H);
      P.forEach(function(p){p.vy+=.38;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
      if(now-t0<2800)requestAnimationFrame(f);else x.clearRect(0,0,W,H);
    })(t0);
  }
  function celebrate(b){
    var old=G('cel');if(old)old.remove();
    var lv=lvl(me.xp),rk=ri(me.rp),up=rk>b.rk,lu=lv>b.lv;
    var title=up?t('c_rk'):lu?t('c_lv'):t('c_sum');
    var sub=up?RN[lg][rk]:lu?t('lvl')+' '+lv:me.name;
    var o=document.createElement('div');o.id='cel';
    o.innerHTML='<canvas></canvas><div class="cel-b">'+(window.emb?window.emb(rk,132):'')+
      '<div class="cel-t">'+esc(title)+'</div><div class="cel-s"'+((up||lu)?' style="color:'+RC[rk]+'"':'')+'>'+esc(sub)+'</div>'+
      '<div class="cel-chips"><span><b>+'+(me.total-b.t)+'</b> '+esc(t('r_total'))+'</span><span><b>+'+(me.xp-b.xp)+'</b> XP</span><span class="fire">'+FLAME+' <b>'+curStreak()+'</b></span></div>'+
      '<button id="cel_ok">'+esc(t('c_ok'))+'</button></div>';
    document.body.appendChild(o);
    G('cel_ok').onclick=function(){o.classList.add('out');setTimeout(function(){o.remove()},320)};
    confetti(o.querySelector('canvas'),(up||lu)?170:90);
    try{navigator.vibrate&&navigator.vibrate((up||lu)?[60,40,60,40,140]:[40,30,40])}catch(e){}
  }
  safe('guardar',function(){
    var of=window.fin;if(typeof of!=='function')return;
    window.fin=async function(){
      var b=null;try{b={n:cnt,t:me.total,xp:me.xp,lv:lvl(me.xp),rk:ri(me.rp)}}catch(e){}
      var r=await of.apply(this,arguments);
      try{if(b&&b.n>0&&me.total>b.t)celebrate(b)}catch(e){}
      return r;
    };
  });

  /* Tops: esqueleto de carga y podio */
  safe('tops',function(){
    var tp=G('tp');if(!tp)return;
    var ot=window.tops;
    if(typeof ot==='function')window.tops=function(){
      if(!tp.children.length)tp.innerHTML='<div class="skl"></div><div class="skl"></div><div class="skl"></div><div class="skl"></div>';
      return ot.apply(this,arguments);
    };
    function podium(){
      if(tp.querySelector('.podium'))return;
      var list=tp.querySelector('.c');if(!list)return;
      var rows=list.querySelectorAll(':scope>.tr');if(rows.length<3)return;
      var html='<div class="podium">'+[1,0,2].map(function(i){
        var r=rows[i],sv=r.querySelector('svg.emb'),m=sv&&/\be(\d)\b/.exec(sv.getAttribute('class')||''),k=m?+m[1]:0;
        var nm=r.querySelector('.nm'),vl=r.querySelector('b'),oc=(r.getAttribute('onclick')||'').replace(/"/g,'&quot;');
        return '<div class="pd p'+(i+1)+'" onclick="'+oc+'">'+(window.emb?window.emb(k,i===0?88:66):'')+'<div class="nm2">'+(nm?nm.innerHTML:'')+'</div><div class="vl">'+(vl?vl.innerHTML:'')+'</div><div class="base">'+(i+1)+'</div></div>';
      }).join('')+'</div>';
      list.insertAdjacentHTML('beforebegin',html);
      list.classList.add('haspod');if(rows.length<=3)list.classList.add('onlypod');
    }
    new MutationObserver(function(){safe('podio',podium)}).observe(tp,{childList:true});
  });

  /* Perfil: los números suben contando */
  safe('numeros',function(){
    var pf=G('pf');if(!pf)return;
    function up(){
      pf.querySelectorAll('.k b').forEach(function(b){
        if(b.getAttribute('data-cu'))return;b.setAttribute('data-cu','1');
        var v=b.textContent.trim();if(!/^\d+$/.test(v))return;
        var n=+v,t0=performance.now();
        (function f(now){var p=Math.min(1,(now-t0)/800),e=1-Math.pow(1-p,3);b.textContent=Math.round(n*e);if(p<1)requestAnimationFrame(f)})(t0);
      });
    }
    new MutationObserver(function(){safe('numeros2',up)}).observe(pf,{childList:true});
  });

  /* Efecto al tocar y vibración suave en el menú */
  safe('toque',function(){
    document.addEventListener('pointerdown',function(e){
      var b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;
      var r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);
      s.className='rpl';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
      b.appendChild(s);setTimeout(function(){s.remove()},600);
      if(b.closest('.nav')){try{navigator.vibrate&&navigator.vibrate(10)}catch(x){}}
    },{passive:true});
  });

  /* Pantalla de bienvenida (toca para saltarla) */
  safe('splash',function(){
    var s=document.createElement('div');s.id='splash';
    s.innerHTML='<div class="sp-in">'+(window.emb?window.emb(6,128):'')+'<div class="sp-t">PERCHADAS</div><div class="sp-s" data-i="tag"></div><div class="sp-bar"><i></i></div></div>';
    document.body.appendChild(s);
    try{apply()}catch(e){}
    var done=function(){s.classList.add('out');setTimeout(function(){s.remove()},600)};
    s.addEventListener('click',done);setTimeout(done,1500);
  });
})();
