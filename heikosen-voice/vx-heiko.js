/* 平行線と角GAMBA：例題の「音声で解説（ポップ解説）」  VOICEVOX:四国めたん
   ページの exampleBlock が window.__VXEX に {el,t,q,s} をためる（build.py が差しこむ1行）。
   vx_heiko_data.js が window.VXH=[{k:問題文の頭, s:[字幕…], a:[mp3…], q:{at,ask,opts,ok,hint}}…]（例題の順）を入れる。
   板書と図は、ページの例題データ（steps の t・f）を、ページの renderFig() でそのまま描く。 */
(function(){
var D=window.VXH||[],EX=window.__VXEX||[];
var css=`
.vxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 10px;padding:8px 12px;border:2px solid #f5a3c7;border-radius:14px;background:linear-gradient(135deg,#fff0f6,#fff9db)}
.vxb .ava,.vxp .ava{width:38px;height:38px;border-radius:50%;background:#e64980;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:-.05em;flex:0 0 auto;box-shadow:0 2px 0 #a61e4d}
.vxb .t{font-weight:700;color:#a61e4d;font-size:.95em}
.vxb button,.vxp button{font-family:inherit;font-size:.92em;font-weight:700;border:none;border-radius:999px;padding:7px 14px;cursor:pointer;background:#e64980;color:#fff;box-shadow:0 2px 0 #a61e4d;margin:0}
.vxb button:active,.vxp button:active{transform:translateY(2px);box-shadow:none}
.vxb .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxo{position:fixed;inset:0;background:rgba(30,41,59,.55);z-index:9998;display:flex;align-items:center;justify-content:center;padding:8px;animation:vxfade .2s}
@keyframes vxfade{from{opacity:0}to{opacity:1}}
.vxp{background:#fff;border-radius:20px;width:min(880px,100%);max-height:97vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #f5a3c7;animation:vxin .35s cubic-bezier(.3,1.5,.6,1);color:#1e293b;line-height:1.8}
@keyframes vxin{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
.vxp .hd{display:flex;align-items:center;gap:10px;padding:9px 14px;background:linear-gradient(135deg,#fff0f6,#fff9db);border-bottom:1px solid #fcc2d7;position:sticky;top:0;z-index:2}
.vxp .hd .tt{font-weight:700;color:#a61e4d;flex:1;line-height:1.35}
.vxp .hd .x{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none;padding:4px 11px}
.vxp.play .hd .ava{animation:vxbob .5s ease-in-out infinite alternate}
@keyframes vxbob{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.vxp .qq{margin:10px 14px 0;padding:8px 14px;border-radius:12px;background:#e8f3ef;color:#14503f;font-weight:700;line-height:1.85;max-height:24vh;overflow:auto}
.vxp .qq table.t{font-weight:400;background:#fff}
.vxp .wk{display:flex;gap:12px;margin:10px 14px 0;align-items:flex-start}
.vxp .bd{flex:1 1 55%;min-width:0;min-height:120px;max-height:44vh;overflow:auto;position:relative;padding:8px 10px;border-radius:12px;background:#fffdf6;border:2px solid #e9d8a6}
.vxp .fg{flex:0 0 330px;max-width:330px}
.vxp .fg svg{width:100%;max-width:330px;height:auto;background:#fff;border:1px solid #d9e0ea;border-radius:10px;display:block;margin:0 auto}
.vxp .fg.chg svg{animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp .fg.chg svg path[fill-opacity]{animation:vxglow 1.1s ease-in-out 2}
@keyframes vxglow{50%{fill-opacity:.75;stroke-width:3.5}}
.vxp .fg:empty{display:none}
.vxp .bd .st{border-left:5px solid #e07a1f;background:#fffaf0;margin:6px 0;padding:4px 10px;border-radius:0 8px 8px 0;opacity:.5;transition:opacity .3s}
.vxp .bd .st.now{opacity:1;background:#fff3bf;box-shadow:0 0 0 2px #ffd43b inset;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp .bd .st .badge{font-weight:700;color:#fff;background:#e07a1f;border-radius:999px;padding:0 10px;font-size:13px;margin-right:6px}
.vxp .bd .sfig,.vxp .bd svg{display:none}
@keyframes vxpop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}
.vxp .bub{margin:10px 14px 0;background:#fff;border:1.5px solid #fcc2d7;border-radius:14px;padding:8px 13px;font-size:1.02em;line-height:1.85;min-height:3.6em;position:relative}
.vxp .bub:before{content:'';position:absolute;top:-9px;left:22px;border:8px solid transparent;border-bottom-color:#fcc2d7;border-top:0}
.vxp .bub .rest{color:#c9ced6}
.vxp .qz{margin:8px 14px 0;display:none;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 10px;border:2px dashed #ffa94d;border-radius:12px;background:#fff9f0}
.vxp .qz.on{display:flex;animation:vxpop .4s cubic-bezier(.3,1.7,.6,1)}
.vxp .qz .k{font-weight:700;color:#d9480f;width:100%;font-size:.98em}
.vxp .qz button{background:#fff;color:#1a56a0;border:2px solid #74c0fc;box-shadow:0 2px 0 #74c0fc;font-size:1.02em}
.vxp .qz button.ok{background:#d3f9d8;border-color:#40c057;color:#2b8a3e}
.vxp .qz button.ng{background:#ffe3e3;border-color:#fa5252;color:#c92a2a;animation:vxshake .35s}
@keyframes vxshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.vxp .qz .hint{width:100%;color:#c92a2a;font-size:.92em}
.vxp .ctl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:10px 14px 4px}
.vxp .ctl .g{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none}
.vxp .dots{display:flex;gap:5px;margin-left:auto;flex-wrap:wrap}
.vxp .dots i{width:10px;height:10px;border-radius:50%;background:#fcc2d7;cursor:pointer}
.vxp .dots i.on{background:#e64980;transform:scale(1.3)}
.vxp .bar{height:4px;background:#fcc2d7;border-radius:2px;margin:6px 14px 0;overflow:hidden}
.vxp .bar b{display:block;height:100%;width:0;background:#e64980}
.vxp .ft{display:flex;align-items:center;gap:8px;padding:8px 14px 12px}
.vxp .ft .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxp .try{display:none;background:#16a34a;box-shadow:0 2px 0 #0f7a36}
.vxp .try.on{display:inline-block;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
.vxp.dynm .wk{flex-direction:column-reverse}.vxp.dynm .fg{flex:none;max-width:none;width:100%}.vxp.dynm .bd{max-height:20vh}.vxp.dynm .qq{max-height:11vh}.vxp .fg .dyn svg.graph{max-height:28vh}.vxp .fg .dyn-info,.vxp .fg .dyn-note{font-size:.9em;line-height:1.6;margin:2px 0}
.vxp .fg .dyn-title,.vxp .fg .dyn input,.vxp .fg .dyn-btns,.vxp .fg .dyn-times{display:none}.vxp .fg .dyn{margin:0;padding:6px;border:2px solid #e9d8a6;border-radius:12px}.vxp .fg .dyn svg.graph{max-width:100%}
.vxp .scn .fg2{flex:1 1 55%;min-width:0}.vxp .scn .gr2{flex:1 1 45%;min-width:0}.vxp .scn svg.graph{margin:0 auto}
@media(max-width:700px){.vxp .wk.scn{flex-direction:column;align-items:center}.vxp .scn .fg2,.vxp .scn .gr2{flex:none;width:100%}.vxp .scn .gr2 svg.graph{max-width:270px}.vxp .bd .st:not(.now){display:none}.vxp .bd{min-height:0}.vxp .qq{font-size:.95em}.vxp .wk{flex-direction:column-reverse}.vxp .fg{flex:none;max-width:100%;width:100%}.vxp .fg svg.graph{max-width:250px}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var base=(document.currentScript&&document.currentScript.src)||'';
var LIB=base.replace(/[^\/]*$/,'');
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function txt(h){var e=document.createElement('div');e.innerHTML=h;return e.textContent;}
function open(ex,d){
  var S=ex.s,n=S.length,Q=d.q;
  var ov=document.createElement('div');ov.className='vxo';
  ov.innerHTML='<div class="vxp" role="dialog"><div class="hd"><div class="ava">めたん</div><div class="tt">🔊 '+esc(d.ttl)+'</div><button class="x" data-x>✕ とじる</button></div>'+
  '<div class="qq">'+ex.q+'</div><div class="wk"><div class="bd"></div><div class="fg"></div></div><div class="bub">▶ を押すと、めたんが一つずつ説明します。</div>'+
  '<div class="qz"></div><div class="bar"><b></b></div>'+
  '<div class="ctl"><button data-p>▶ 解説スタート</button><button class="g" data-b>◀ 前</button><button class="g" data-n>次 ▶</button>'+
  '<span class="dots">'+S.map(function(_,i){return '<i data-i="'+i+'"></i>';}).join('')+'</span></div>'+
  '<div class="ft"><button class="try" data-t>✏️ 自分で解いてみる</button><span class="cr">VOICEVOX:四国めたん</span></div></div>';
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  var P=ov.querySelector('.vxp'),bd=P.querySelector('.bd'),fg=P.querySelector('.fg'),bub=P.querySelector('.bub'),qz=P.querySelector('.qz'),bar=P.querySelector('.bar b'),pb=P.querySelector('[data-p]');
  var dots=[].slice.call(P.querySelectorAll('.dots i'));
  var au=new Audio(),fx=new Audio();au.preload='none';
  var cur=-1,playing=false,waitQ=false,lastF=null;
  function board(k){
    var h='';for(var i=0;i<=k;i++){var lab=(i===n-1&&n>1)?'まとめ':'STEP '+(i+1);h+='<div class="st'+(i===k?' now':'')+'"><span class="badge">'+lab+'</span>'+S[i].t+'</div>';}
    bd.innerHTML=h;var nw=bd.querySelector('.now');if(nw)requestAnimationFrame(function(){bd.scrollTop=Math.max(0,nw.offsetTop-8);});
    var f=null;for(var j=0;j<=k;j++)if(S[j].f)f=S[j].f;
    var key=f?JSON.stringify(f):'';
    if(key!==lastF){lastF=key;fg.classList.remove('chg');fg.innerHTML=f?renderFig(f):'';void fg.offsetWidth;fg.classList.add('chg');}
  }
  function show(k,p){var t=d.s[k],m=Math.round(t.length*p);bub.innerHTML=esc(t.slice(0,m))+'<span class="rest">'+esc(t.slice(m))+'</span>';}
  function setPlay(on){playing=on;P.classList.toggle('play',on);pb.textContent=on?'⏸ 一時停止':(cur>=n-1&&au.ended?'↻ もう一度':'▶ つづき');}
  function quiz(k){waitQ=true;
    qz.innerHTML='<div class="k">🤔 '+Q.ask+'</div>'+Q.opts.map(function(o,i){return '<button data-o="'+i+'">'+o+'</button>';}).join('')+'<div class="hint"></div>';
    qz.classList.add('on');
    [].forEach.call(qz.querySelectorAll('[data-o]'),function(b){b.onclick=function(){
      if(!waitQ)return;var i=+b.dataset.o;
      if(i===Q.ok){b.classList.add('ok');waitQ=false;fx.src=LIB+'voice/ok.mp3';fx.play().catch(function(){});
        qz.querySelector('.hint').innerHTML='<span style="color:#2b8a3e">⭕ 正解です！</span>';
        setTimeout(function(){qz.classList.remove('on');if(k<n-1)go(k+1,true);},1500);}
      else{b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');fx.src=LIB+'voice/ng.mp3';fx.play().catch(function(){});
        qz.querySelector('.hint').innerHTML='💡 '+(Q.hint||'もう一度考えてみましょう。');}
    };});
  }
  function hasQ(k){return Q&&Q.at===k;}
  function go(k,auto){
    if(k<0||k>=n)return;cur=k;waitQ=false;qz.classList.remove('on');
    dots.forEach(function(e,i){e.classList.toggle('on',i===k);});board(k);show(k,0);bar.style.width='0';
    P.querySelector('.try').classList.toggle('on',k===n-1);
    au.src=LIB+d.a[k];if(d.a[k+1]){var pre=new Audio();pre.preload='auto';pre.src=LIB+d.a[k+1];}
    if(auto){au.play().then(function(){setPlay(true);}).catch(function(){show(k,1);setPlay(false);if(hasQ(k))quiz(k);});}
    else{au.pause();show(k,1);setPlay(false);if(hasQ(k))quiz(k);}
  }
  au.addEventListener('timeupdate',function(){if(!au.duration)return;var r=au.currentTime/au.duration;bar.style.width=(r*100)+'%';show(cur,Math.min(1,r*1.08));});
  au.addEventListener('ended',function(){show(cur,1);bar.style.width='100%';
    if(hasQ(cur)){setPlay(false);pb.textContent='▶ つづき';quiz(cur);return;}
    if(cur<n-1)setTimeout(function(){if(playing)go(cur+1,true);},650);else setPlay(false);});
  pb.onclick=function(){if(playing){au.pause();setPlay(false);return;}
    if(cur<0||(cur===n-1&&au.ended)){go(0,true);return;}
    if(waitQ)return;if(au.ended){go(cur+1,true);return;}
    au.play().then(function(){setPlay(true);}).catch(function(){});};
  P.querySelector('[data-b]').onclick=function(){go(Math.max(0,cur-1),playing);};
  P.querySelector('[data-n]').onclick=function(){if(waitQ)return;go(Math.min(n-1,cur+1),playing);};
  dots.forEach(function(e){e.onclick=function(){go(+e.dataset.i,playing);};});
  function close(){au.pause();fx.pause();ov.remove();document.body.style.overflow='';document.removeEventListener('keydown',kd);}
  function kd(e){if(e.key==='Escape')close();}
  document.addEventListener('keydown',kd);
  P.querySelector('[data-x]').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close();});
  P.querySelector('[data-t]').onclick=function(){close();ex.el.scrollIntoView({behavior:'smooth',block:'start'});};
  go(0,true);
}
EX.forEach(function(ex,i){
  try{
    var d=D[i];if(!d)return;
    if(txt(ex.q).indexOf(d.k)!==0){console.warn('vx: 問題がちがう',i,d.k);return;}
    if(d.s.length!==ex.s.length){console.warn('vx: step数がちがう',i);return;}
    var sec=ex.el.closest('section'),h2=sec&&sec.querySelector('h2');
    d.ttl=(h2?h2.textContent:'')+(ex.t.indexOf('例題')===0&&ex.t!=='例題'?'':'　'+ex.t);
    var b=document.createElement('div');b.className='vxb';
    b.innerHTML='<div class="ava">めたん</div><span class="t">音声で解説（'+ex.t+'）</span><button type="button">▶ ポップ解説をひらく</button><span class="cr">VOICEVOX:四国めたん</span>';
    b.querySelector('button').onclick=function(){open(ex,d);};
    var qs=ex.el.querySelectorAll('p.q'),q=qs[qs.length-1];
    if(q)q.after(b);else ex.el.prepend(b);
  }catch(e){console.warn(e);}
});
})();
