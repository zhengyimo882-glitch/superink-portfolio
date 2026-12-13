// Run with Node 24: node benchmark.cjs ../game
// The One More Relic checkout (4935838) needs npm ci. No data leaves this process.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const game=path.resolve(process.argv[2]||'../game');
const lab=fs.readFileSync(path.join(__dirname,'site/script-recognition-lab.js'),'utf8');
const source=lab.slice(lab.indexOf('const SAMPLE_COUNT'),lab.indexOf('function requestRender'));
const {scoreDrawing,referenceStroke}=Function(source+';return {scoreDrawing,referenceStroke}')();
const input=[referenceStroke];
assert.equal(scoreDrawing(input).valid,true);
assert.equal(scoreDrawing([]).valid,false);
const esbuild=require(path.join(game,'node_modules/esbuild'));
const bundle=esbuild.buildSync({entryPoints:[path.join(game,'src/systems/TombEncounterSystem.ts')],bundle:true,platform:'node',format:'cjs',external:['phaser'],write:false});
const phaser=path.join(game,'node_modules/phaser/src');
const api={};
// Import only the Phaser modules called by the state machine so Node needs no canvas.
Function('module','require',bundle.outputFiles[0].text)(api, name=>{
  assert.equal(name,'phaser');
  return {Events:{EventEmitter:require(path.join(phaser,'events/EventEmitter'))},Math:{Distance:{Between:require(path.join(phaser,'math/distance/DistanceBetween'))}}};
});
const system=new api.exports.TombEncounterSystem('a');
function route(){
  system.reset(0,0);system.takeCritical('a',0,0);
  system.updatePlayerPosition(200,0);system.updatePlayerPosition(200,800);
  system.placeCritical('a');system.takeCritical('a',0,0);system.placeCritical('a');
  return system.isExitUnlocked();
}
const states=[];
system.on('statechange',e=>states.push(e.current));assert.ok(route());
assert.deepEqual(states,['Remembering','Following','Manifesting','Appeased','Provoked','Appeased']);
system.removeAllListeners();
function measure(label,run,count){
  let checksum=0;
  for(let n=0;n<count;n++)checksum+=run();
  const times=[];
  for(let i=0;i<31;i++){
    const start=performance.now();
    for(let n=0;n<count;n++)checksum+=run();
    times.push((performance.now()-start)*1000/count);
  }
  assert.ok(checksum>0);
  times.sort((a,b)=>a-b);
  console.log(label,count,'operations per batch, median microseconds per operation',times[15]);
}
console.log(process.version,process.platform,process.arch,referenceStroke.length,'input points');
measure('Web lab score',()=>scoreDrawing(input).score,1000);
measure('Six transitions with reset',route,100000);
