// v0.1 自動テスト: node test.js で実行。外部依存なし。
const fs=require('fs');
let fail=0;
function check(name, ok){ console.log((ok?'PASS':'FAIL')+' '+name); if(!ok) fail++; }
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('game.js','utf8');
const css=fs.readFileSync('style.css','utf8');
check('index.html に canvas#game がある', html.includes('id="game"'));
check('index.html に start-btn がある', html.includes('id="start-btn"'));
check('index.html に HUD がある', html.includes('id="score"') && html.includes('id="lives"'));
check('game.js に start / gameOver がある', js.includes('function start') && js.includes('function gameOver'));
check('game.js に衝突判定 dist がある', js.includes('function dist'));
check('style.css が空じゃない', css.length>200);
check('game.js に TODO の残骸がない', !js.includes('TODO'));
// 純粋ロジックの再現テスト
function dist(a,b){ const dx=a.x-b.x, dy=a.y-b.y; return Math.sqrt(dx*dx+dy*dy); }
check('dist(0,0)-(3,4)=5', dist({x:0,y:0},{x:3,y:4})===5);
check('衝突する距離', dist({x:100,y:100},{x:110,y:100}) < 16+10);
check('衝突しない距離', dist({x:100,y:100},{x:200,y:100}) > 16+10);
if(fail){ console.log('FAILED: '+fail); process.exit(1); }
console.log('ALL TESTS PASSED');
