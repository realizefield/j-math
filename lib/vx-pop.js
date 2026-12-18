/* 中学数学 計算GAMBA：例題の「音声で解説（ポップ解説）」  VOICEVOX:四国めたん
   各単元の vx_data.js が window.VXDATA=[{at,nth,pos,title,q,steps:[{b,r,say,a,quiz}]}] を入れる */
(function(){
const D=window.VXDATA||[];if(!D.length)return;
const css=`
.vxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 12px;padding:8px 12px;border:2px solid #f5a3c7;border-radius:14px;background:linear-gradient(135deg,#fff0f6,#fff9db)}
.vxb .ava,.vxp .ava{width:38px;height:38px;border-radius:50%;background:#e64980;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:-.05em;flex:0 0 auto;box-shadow:0 2px 0 #a61e4d}
.vxb .t{font-weight:700;color:#a61e4d;font-size:.95em}
.vxb button,.vxp button{font-family:inherit;font-size:.92em;font-weight:700;border:none;border-radius:999px;padding:7px 14px;cursor:pointer;background:#e64980;color:#fff;box-shadow:0 2px 0 #a61e4d}
.vxb button:active,.vxp button:active{transform:translateY(2px);box-shadow:none}
.vxb .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxo{position:fixed;inset:0;background:rgba(30,41,59,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:10px;animation:vxfade .2s}
@keyframes vxfade{from{opacity:0}to{opacity:1}}
.vxp{background:#fff;border-radius:20px;width:min(720px,100%);max-height:96vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #f5a3c7;animation:vxin .35s cubic-bezier(.3,1.5,.6,1);font-family:'BIZ UDPGothic','BIZ UDP Gothic','Meiryo',sans-serif;color:#1e293b}
@keyframes vxin{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
.vxp .hd{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#fff0f6,#fff9db);border-bottom:1px solid #fcc2d7;position:sticky;top:0;z-index:2}
.vxp .hd .tt{font-weight:700;color:#a61e4d;flex:1;line-height:1.35}
.vxp .hd .x{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none;padding:4px 11px}
.vxp.play .hd .ava{animation:vxbob .5s ease-in-out infinite alternate}
@keyframes vxbob{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.vxp .qq{margin:12px 14px 0;padding:10px 14px;border-radius:12px;background:#dbeafe;color:#1a56a0;font-weight:700;font-size:1.05em;line-height:1.9}
.vxp .bd{margin:10px 14px 0;padding:12px 14px;min-height:96px;border-radius:12px;background:#24423a;color:#f8f9fa;font-size:1.22em;line-height:2.05;box-shadow:inset 0 0 0 4px #8d6e4a}
.vxp .bd .ln{padding:2px 8px;border-radius:8px;transition:background .3s}
.vxp .bd .ln.now{background:rgba(255,236,153,.18);box-shadow:inset 3px 0 0 #ffd43b}
.vxp .bd .ln.pop{animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
@keyframes vxpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
.vxp .bd .y{color:#ffd43b;font-weight:700}.vxp .bd .p{color:#ff8fab;font-weight:700}.vxp .bd .c{color:#74c0fc;font-weight:700}.vxp .bd .g{color:#8ce99a;font-weight:700}
.vxp .bd .ans{display:inline-block;margin-top:4px;padding:2px 12px;border:2px solid #ffd43b;border-radius:10px;color:#ffd43b;font-weight:700}
.vxp .bd .sm{font-size:.8em;opacity:.9}
.vxp .vf{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.08;margin:0 .14em;font-size:.92em}
.vxp .vf>span{display:block;padding:0 .2em}
.vxp .vf>span:first-child{border-bottom:2px solid currentColor}
.vxp .bub{margin:10px 14px 0;background:#fff;border:1.5px solid #fcc2d7;border-radius:14px;padding:9px 13px;font-size:1.02em;line-height:1.85;min-height:3.8em;position:relative}
.vxp .bub:before{content:'';position:absolute;top:-9px;left:22px;border:8px solid transparent;border-bottom-color:#fcc2d7;border-top:0}
.vxp .bub .rest{color:#c9ced6}
.vxp .qz{margin:8px 14px 0;display:none;gap:8px;flex-wrap:wrap;align-items:center}
.vxp .qz.on{display:flex;animation:vxpop .4s cubic-bezier(.3,1.7,.6,1)}
.vxp .qz .k{font-weight:700;color:#d9480f;width:100%;font-size:.95em}
.vxp .qz button{background:#fff;color:#1a56a0;border:2px solid #74c0fc;box-shadow:0 2px 0 #74c0fc;font-size:1.05em}
.vxp .qz button.ok{background:#d3f9d8;border-color:#40c057;color:#2b8a3e}
.vxp .qz button.ng{background:#ffe3e3;border-color:#fa5252;color:#c92a2a;animation:vxshake .35s}
@keyframes vxshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.vxp .qz .hint{width:100%;color:#c92a2a;font-size:.92em}
.vxp .ctl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:10px 14px 4px}
.vxp .ctl .g{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none}
.vxp .dots{display:flex;gap:5px;margin-left:auto;flex-wrap:wrap}
.vxp .dots i{width:10px;height:10px;border-radius:50%;background:#fcc2d7;cursor:pointer}
.vxp .dots i.on{background:#e64980;transform:scale(1.3)}
.vxp .bar{height:4px;background:#fcc2d7;border-radius:2px;margin:4px 14px 0;overflow:hidden}
.vxp .bar b{display:block;height:100%;width:0;background:#e64980}
.vxp .ft{display:flex;align-items:center;gap:8px;padding:8px 14px 12px}
.vxp .ft .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxp .try{display:none;background:#16a34a;box-shadow:0 2px 0 #0f7a36}
.vxp .try.on{display:inline-block;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const base=(document.currentScript&&document.currentScript.src)||'';
const LIB=base.replace(/[^\/]*$/,'');
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function open(ex,card){
  const ov=document.createElement('div');ov.className='vxo';
  const S=ex.steps;
  ov.innerHTML=`<div class="vxp" role="dialog"><div class="hd"><div class="ava">めたん</div><div class="tt">🔊 ${ex.title||'例題の解説'}</div><button class="x" data-x>✕ とじる</button></div>
  <div class="qq">${ex.q}</div><div class="bd"></div><div class="bub">▶ を押すと、めたんが一つずつ説明します。</div>
  <div class="qz"></div><div class="bar"><b></b></div>
  <div class="ctl"><button data-p>▶ 解説スタート</button><button class="g" data-b>◀ 前</button><button class="g" data-n>次 ▶</button>
  <span class="dots">${S.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</span></div>
  <div class="ft"><button class="try" data-t>${ex.tb||'✏️ 自分で解いてみる'}</button><span class="cr">VOICEVOX:四国めたん</span></div></div>`;
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  const P=ov.querySelector('.vxp'),bd=P.querySelector('.bd'),bub=P.querySelector('.bub'),qz=P.querySelector('.qz'),bar=P.querySelector('.bar b'),pb=P.querySelector('[data-p]');
  const dots=[...P.querySelectorAll('.dots i')];
  const au=new Audio(),fx=new Audio();au.preload='none';
  let cur=-1,playing=false,waitQ=false;
  function board(k){ // 0..k の板書を組み立てる
    const L=[];for(let i=0;i<=k;i++){const s=S[i];if(s.clr)L.length=0;if(s.b!=null){if(s.r&&L.length)L[L.length-1]=[s.b,i];else L.push([s.b,i]);}}
    bd.innerHTML=L.map(([h,i])=>`<div class="ln${i===k?' now pop':''}">${h}</div>`).join('');
  }
  function show(k,p){const t=S[k].say,n=Math.round(t.length*p);bub.innerHTML=esc(t.slice(0,n))+'<span class="rest">'+esc(t.slice(n))+'</span>';}
  function setPlay(on){playing=on;P.classList.toggle('play',on);pb.textContent=on?'⏸ 一時停止':(cur>=S.length-1&&au.ended?'↻ もう一度':'▶ つづき');}
  function quiz(k){const q=S[k].quiz;waitQ=true;
    qz.innerHTML=`<div class="k">🤔 ${q.ask||'どれでしょう？ タップしてください。'}</div>`+q.opts.map((o,i)=>`<button data-o="${i}">${o}</button>`).join('')+'<div class="hint"></div>';
    qz.classList.add('on');
    qz.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
      if(!waitQ)return;const i=+b.dataset.o;
      if(i===q.ok){b.classList.add('ok');waitQ=false;fx.src=LIB+'vx/ok.mp3';fx.play().catch(()=>{});
        qz.querySelector('.hint').innerHTML='<span style="color:#2b8a3e">⭕ 正解です！</span>';
        setTimeout(()=>{qz.classList.remove('on');go(k+1,true);},1500);}
      else{b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');fx.src=LIB+'vx/ng.mp3';fx.play().catch(()=>{});
        qz.querySelector('.hint').textContent='💡 '+(q.hint||'もう一度考えてみましょう。');}
    });
  }
  function go(k,auto){
    if(k<0||k>=S.length)return;cur=k;waitQ=false;qz.classList.remove('on');
    dots.forEach((d,i)=>d.classList.toggle('on',i===k));board(k);show(k,0);bar.style.width='0';
    P.querySelector('.try').classList.toggle('on',k===S.length-1);
    au.src=S[k].a;if(S[k+1]){const n=new Audio();n.preload='auto';n.src=S[k+1].a;}
    const nq=()=>{if(S[k].quiz)quiz(k);};
    if(auto)au.play().then(()=>setPlay(true)).catch(()=>{show(k,1);setPlay(false);nq();});else{au.pause();show(k,1);setPlay(false);nq();}
  }
  au.addEventListener('timeupdate',()=>{if(!au.duration)return;const r=au.currentTime/au.duration;bar.style.width=(r*100)+'%';show(cur,Math.min(1,r*1.08));});
  au.addEventListener('ended',()=>{show(cur,1);bar.style.width='100%';
    if(S[cur].quiz){setPlay(false);pb.textContent='▶ つづき';quiz(cur);return;}
    if(cur<S.length-1)setTimeout(()=>{if(playing)go(cur+1,true);},650);else setPlay(false);});
  pb.onclick=()=>{if(playing){au.pause();setPlay(false);return;}
    if(cur<0||(cur===S.length-1&&au.ended)){go(0,true);return;}
    if(waitQ)return;if(au.ended){go(cur+1,true);return;}
    au.play().then(()=>setPlay(true)).catch(()=>{});};
  P.querySelector('[data-b]').onclick=()=>go(Math.max(0,cur-1),playing);
  P.querySelector('[data-n]').onclick=()=>go(Math.min(S.length-1,cur+1),playing);
  dots.forEach(d=>d.onclick=()=>go(+d.dataset.i,playing));
  const close=()=>{au.pause();fx.pause();ov.remove();document.body.style.overflow='';};
  P.querySelector('[data-x]').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close();});
  P.querySelector('[data-t]').onclick=()=>{close();if(ex.tb){const nx=document.querySelector(ex.tgo||'body');if(nx)nx.scrollIntoView({behavior:'smooth',block:'start'});return;}const inp=card&&card.querySelector('input,button.next-btn,.next-btn');if(card)card.scrollIntoView({behavior:'smooth',block:'center'});if(inp&&inp.tagName==='INPUT')setTimeout(()=>inp.focus(),400);};
  document.addEventListener('keydown',function k(e){if(e.key==='Escape'&&document.body.contains(ov)){close();document.removeEventListener('keydown',k);}});
  go(0,true);
}
function run(){
  D.forEach((ex,i)=>{
    const els=document.querySelectorAll(ex.at);const c=els[ex.nth||0];
    if(!c){console.warn('vx: not found',ex.at,ex.nth);return;}
    const b=document.createElement('div');b.className='vxb';
    b.innerHTML=`<div class="ava">めたん</div><span class="t">音声で解説${(D.length>1||ex.lab)?'（'+(ex.lab||('例題'+(i+1)))+'）':''}</span><button>▶ ポップ解説をひらく</button><span class="cr">VOICEVOX:四国めたん</span>`;
    b.querySelector('button').onclick=()=>open(ex,c);
    if(ex.pos==='before')c.before(b);else if(ex.pos==='in')c.prepend(b);else if(ex.pos==='end')c.append(b);else c.after(b);
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
