// NEON DRIFT EVOLVE v0.1
// 自律進化ラボ: 30分ごとに1機能ずつ追加する。テストは test.js を見る。
(function(){
  const canvas = typeof document !== 'undefined' ? document.getElementById('game') : null;
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  const state = {
    running:false, over:false, score:0, stars:0, lives:3, level:1,
    player:{x:W/2, y:H-90, r:16, speed:5},
    orbs:[], starItems:[], keys:{}, touchX:null, frame:0
  };

  function spawnOrb(){
    state.orbs.push({x:20+Math.random()*(W-40), y:-20, r:10+Math.random()*14, vy:2+Math.random()*2+state.level*0.4});
  }
  function spawnStar(){
    state.starItems.push({x:20+Math.random()*(W-40), y:-20, r:10, vy:2.2});
  }
  function dist(a,b){ const dx=a.x-b.x, dy=a.y-b.y; return Math.sqrt(dx*dx+dy*dy); }

  function update(){
    if(!state.running) return;
    state.frame++;
    if(state.frame%45===0) spawnOrb();
    if(state.frame%120===0) spawnStar();
    if(state.frame%600===0){ state.level++; document.getElementById('level').textContent=state.level; }

    const p=state.player;
    if(state.keys['ArrowLeft']||state.keys['a']) p.x-=p.speed;
    if(state.keys['ArrowRight']||state.keys['d']) p.x+=p.speed;
    if(state.keys['ArrowUp']||state.keys['w']) p.y-=p.speed;
    if(state.keys['ArrowDown']||state.keys['s']) p.y+=p.speed;
    if(state.touchX!==null){ p.x += (state.touchX-p.x)*0.2; }
    p.x=Math.max(p.r, Math.min(W-p.r, p.x));
    p.y=Math.max(p.r, Math.min(H-p.r, p.y));

    for(const o of state.orbs){ o.y+=o.vy; if(dist(o,p)<o.r+p.r-4){ hit(o); } }
    state.orbs=state.orbs.filter(o=>o.y<H+30);
    for(const s of state.starItems){ s.y+=s.vy; if(dist(s,p)<s.r+p.r){ state.stars++; state.score+=50; s.y=H+99; updateHud(); } }
    state.starItems=state.starItems.filter(s=>s.y<H+30);
    state.score+=1; updateHud();
  }
  function hit(o){
    o.y=H+99;
    state.lives--; updateHud();
    if(state.lives<=0){ gameOver(); }
  }
  function updateHud(){
    document.getElementById('score').textContent=state.score;
    document.getElementById('stars').textContent=state.stars;
    document.getElementById('lives').textContent=state.lives;
  }
  function draw(){
    ctx.fillStyle='#07071f'; ctx.fillRect(0,0,W,H);
    // grid
    ctx.strokeStyle='rgba(0,240,255,0.08)'; ctx.lineWidth=1;
    for(let x=0;x<W;x+=40){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
    for(let y=0;y<H;y+=40){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
    // stars
    for(const s of state.starItems){
      ctx.fillStyle='#ffe600'; ctx.shadowColor='#ffe600'; ctx.shadowBlur=14;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
    }
    ctx.shadowBlur=0;
    // orbs
    for(const o of state.orbs){
      ctx.fillStyle='#ff2e88'; ctx.shadowColor='#ff2e88'; ctx.shadowBlur=16;
      ctx.beginPath(); ctx.arc(o.x,o.y,o.r,0,Math.PI*2); ctx.fill();
    }
    ctx.shadowBlur=0;
    // player - neon triangle ship
    const p=state.player;
    ctx.fillStyle='#00f0ff'; ctx.shadowColor='#00f0ff'; ctx.shadowBlur=18;
    ctx.beginPath(); ctx.moveTo(p.x,p.y-18); ctx.lineTo(p.x-14,p.y+14); ctx.lineTo(p.x+14,p.y+14); ctx.closePath(); ctx.fill();
    ctx.shadowBlur=0;
  }
  function loop(){ update(); draw(); if(state.running||!state.over) requestAnimationFrame(loop); }
  function start(){
    state.running=true; state.over=false; state.score=0; state.stars=0; state.lives=3; state.level=1;
    state.orbs=[]; state.starItems=[]; state.frame=0;
    state.player.x=W/2; state.player.y=H-90;
    updateHud(); document.getElementById('level').textContent='1';
    document.getElementById('overlay').style.display='none';
    loop();
  }
  function gameOver(){
    state.running=false; state.over=true;
    const ov=document.getElementById('overlay');
    ov.style.display='flex';
    document.getElementById('overlay-title').textContent='GAME OVER';
    document.getElementById('overlay-text').innerHTML='SCORE: '+state.score+' · ★ '+state.stars+'<br>もう一回いける？';
    document.getElementById('start-btn').textContent='RETRY';
  }
  window.addEventListener('keydown',e=>{ state.keys[e.key]=true; if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)) e.preventDefault(); });
  window.addEventListener('keyup',e=>{ state.keys[e.key]=false; });
  canvas.addEventListener('pointerdown',e=>{ const r=canvas.getBoundingClientRect(); state.touchX=(e.clientX-r.left)*(W/r.width); });
  canvas.addEventListener('pointermove',e=>{ if(e.buttons){ const r=canvas.getBoundingClientRect(); state.touchX=(e.clientX-r.left)*(W/r.width); } });
  canvas.addEventListener('pointerup',()=>{ state.touchX=null; });
  document.getElementById('start-btn').addEventListener('click',start);
  draw();
  // expose for test.js in Node-like check (browser only)
  window.__NEON_DRIFT__={state, dist, spawnOrb, spawnStar};
})();
