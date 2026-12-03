import * as THREE from 'three';

// THE LAST CLASSROOM — original browser-based 3D horror prototype
// Original synthesized lullaby motif; no commercial recording or copied melody.
const $ = (id) => document.getElementById(id);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030607);
scene.fog = new THREE.FogExp2(0x080d0e, 0.026);
const camera = new THREE.PerspectiveCamera(76, innerWidth / innerHeight, 0.1, 110);
camera.position.set(0, 1.65, 9);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.9;
$('game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x53636b, 0x100b09, 0.35));
scene.add(new THREE.AmbientLight(0x253033, 0.28));

const material = (color, roughness=.88, metalness=0, extra={}) => new THREE.MeshStandardMaterial({color, roughness, metalness, ...extra});
const M = {
  wall: material(0x303837), floor: material(0x1c2322), ceiling: material(0x101515), trim: material(0x454d49),
  wood: material(0x49392d), darkWood: material(0x241e1a), board: material(0x14231f), metal: material(0x394447,.48,.65),
  paper: material(0xb7ad91), red: material(0x8e211c), black: material(0x030505), gold: material(0xb89a58,.32,.72)
};
const colliders=[]; const interactables=[]; const lamps=[]; const chapters=[];
function cube(x,y,z,w,h,d,mat, opts={}) { const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); mesh.position.set(x,y,z); mesh.castShadow=opts.shadow!==false; mesh.receiveShadow=true; scene.add(mesh); if(opts.interact) interactables.push({mesh,...opts.interact}); return mesh; }
function pointLight(x,y,z,color=0xa4b8ac,intensity=1.2,dist=9){const l=new THREE.PointLight(color,intensity,dist,2);l.position.set(x,y,z);scene.add(l);lamps.push(l);return l;}

// Long connected school wing: five distinct zones along the same explorable corridor.
cube(0,-.18,-15,13,.35,90,M.floor); cube(0,4.15,-15,13,.25,90,M.ceiling);
cube(-6.55,2,-15,.3,4,90,M.wall); cube(6.55,2,-15,.3,4,90,M.wall);
cube(0,2,-60,13,4,.3,M.wall); cube(0,2,30,13,4,.3,M.wall);
for(let z=-41;z<24;z+=2.5){cube(-6.35,1.5,z,.08,2.9,.08,M.trim,{shadow:false});cube(6.35,1.5,z,.08,2.9,.08,M.trim,{shadow:false});cube(0,.012,z,12.8,.012,.025,material(0x39413d),{shadow:false});}
for(let z=20;z>=-40;z-=5){const l=pointLight(0,3.65,z,0x9bb2a5,1.15,10);cube(0,3.87,z,1.35,.08,.55,material(0x66716c),{shadow:false});}

const chapterData = [
  {
    "name": "THE MATHEMATICS CLASSROOM",
    "title": "The Examination Ledger",
    "objective": "Solve all 10 mathematics challenges to unlock the next room.",
    "puzzles": [
      [
        "What is 18 × 7?",
        "126",
        "Multiply 18 by 7."
      ],
      [
        "Solve: 3x + 5 = 20. What is x?",
        "5",
        "Subtract 5, then divide by 3."
      ],
      [
        "What is the next number: 2, 6, 12, 20, 30, __?",
        "42",
        "The differences are 4, 6, 8, 10, then 12."
      ],
      [
        "A rectangle is 8 cm long and 5 cm wide. What is its area in square centimeters?",
        "40",
        "Area = length × width."
      ],
      [
        "What is 25% of 240?",
        "60",
        "One quarter of 240."
      ],
      [
        "Simplify the fraction 18/24. Enter it as a fraction.",
        "3/4",
        "Divide numerator and denominator by 6."
      ],
      [
        "A triangle has angles 45° and 65°. What is the third angle in degrees?",
        "70",
        "Triangle angles total 180°."
      ],
      [
        "If 5 notebooks cost ₱175, how much does one notebook cost? Enter the number only.",
        "35",
        "Divide 175 by 5."
      ],
      [
        "What is the square root of 196?",
        "14",
        "14 × 14 = 196."
      ],
      [
        "A class has 32 students. 3/8 are absent. How many are present?",
        "20",
        "3/8 of 32 is 12 absent; subtract from 32."
      ]
    ]
  },
  {
    "name": "THE COMPUTER LABORATORY",
    "title": "The Corrupted Program",
    "objective": "Solve all 10 computer science challenges.",
    "puzzles": [
      [
        "Convert binary 1010 to decimal.",
        "10",
        "Binary place values: 8 + 2."
      ],
      [
        "How many bits are in one byte?",
        "8",
        "A byte contains eight bits."
      ],
      [
        "What is the output of: 7 % 3 ?",
        "1",
        "The remainder after 7 divided by 3."
      ],
      [
        "Which flowchart symbol represents a decision: oval, diamond, or rectangle? Type the shape.",
        "diamond",
        "A decision branches into paths."
      ],
      [
        "In programming, what does CPU stand for?",
        "central processing unit",
        "The main processor of a computer."
      ],
      [
        "What is the decimal value of hexadecimal A?",
        "10",
        "Hexadecimal digits A through F represent 10 through 15."
      ],
      [
        "An algorithm has steps in a specific order. What is the term for the order of steps?",
        "sequence",
        "Sequence means ordered instructions."
      ],
      [
        "What does HTML stand for?",
        "hypertext markup language",
        "HTML structures web pages."
      ],
      [
        "If x = 4, what is printed by: print(x * 3 + 2)?",
        "14",
        "Multiply first: 12 + 2."
      ],
      [
        "A loop repeats while a condition is true. What programming structure is this?",
        "loop",
        "A loop repeats a block of instructions."
      ]
    ]
  },
  {
    "name": "THE SCIENCE LABORATORY",
    "title": "The Unstable Experiment",
    "objective": "Solve all 10 science reasoning challenges.",
    "puzzles": [
      [
        "What is the chemical symbol for water?",
        "h2o",
        "Two hydrogen atoms and one oxygen atom."
      ],
      [
        "What force pulls objects toward Earth?",
        "gravity",
        "Gravity attracts masses."
      ],
      [
        "At sea level, water boils at how many degrees Celsius?",
        "100",
        "Standard boiling point at sea level."
      ],
      [
        "What gas do plants absorb for photosynthesis?",
        "carbon dioxide",
        "Plants use carbon dioxide and water."
      ],
      [
        "What is the basic unit of life?",
        "cell",
        "All living organisms are made of cells."
      ],
      [
        "Which planet is known as the Red Planet?",
        "mars",
        "Iron-rich dust gives it a reddish appearance."
      ],
      [
        "What is the change from liquid to gas called?",
        "evaporation",
        "Liquid particles enter the gas state."
      ],
      [
        "A car travels 120 km in 2 hours. What is its average speed in km/h?",
        "60",
        "Speed = distance divided by time."
      ],
      [
        "Which part of the human body pumps blood?",
        "heart",
        "The heart circulates blood."
      ],
      [
        "What type of energy is stored in a stretched spring?",
        "elastic potential energy",
        "It is stored due to deformation."
      ]
    ]
  },
  {
    "name": "THE LANGUAGE ROOM",
    "title": "The Missing Manuscript",
    "objective": "Solve all 10 language and reading challenges.",
    "puzzles": [
      [
        "Choose the correct word: Their / There / They're going to the library. Type the contraction.",
        "they're",
        "They are going to the library."
      ],
      [
        "What is the plural of analysis?",
        "analyses",
        "Analysis becomes analyses."
      ],
      [
        "Identify the verb in: The students carefully examined the clue. Type the verb.",
        "examined",
        "It describes the action."
      ],
      [
        "What figure of speech compares using 'like' or 'as'?",
        "simile",
        "A simile makes an explicit comparison."
      ],
      [
        "Change to past tense: 'teach'.",
        "taught",
        "Teach has the irregular past form taught."
      ],
      [
        "What is the main idea of a paragraph called?",
        "central idea",
        "It is the key point the paragraph communicates."
      ],
      [
        "Unscramble: T I S L E N. Make a word meaning to hear attentively.",
        "listen",
        "Rearrange the letters to form listen."
      ],
      [
        "Which punctuation mark ends a direct question? Type its name.",
        "question mark",
        "A question mark ends an interrogative sentence."
      ],
      [
        "What is a word with the opposite meaning called?",
        "antonym",
        "An antonym has the opposite meaning."
      ],
      [
        "Complete the analogy: Book is to read as song is to ____.",
        "sing",
        "You read a book and sing a song."
      ]
    ]
  },
  {
    "name": "THE FINAL EXAMINATION HALL",
    "title": "The Master Lock",
    "objective": "Solve all 10 expert mixed-subject challenges to escape.",
    "puzzles": [
      [
        "A number doubled then increased by 9 equals 31. What is the number?",
        "11",
        "2x + 9 = 31."
      ],
      [
        "Convert decimal 15 to binary.",
        "1111",
        "8 + 4 + 2 + 1."
      ],
      [
        "A 12-ohm resistor has 24 volts across it. Using V = IR, find current in amperes.",
        "2",
        "I = V/R = 24/12."
      ],
      [
        "What is the past participle of 'write'?",
        "written",
        "Write, wrote, written."
      ],
      [
        "If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops Lazzies? Answer yes or no.",
        "yes",
        "The relationship is transitive."
      ],
      [
        "A rectangle has perimeter 30 cm and length 9 cm. What is its width?",
        "6",
        "2(L + W) = 30."
      ],
      [
        "What is the output of: 2 ** 3 in Python?",
        "8",
        "The double asterisk means exponentiation."
      ],
      [
        "Which cell organelle is often called the powerhouse of the cell?",
        "mitochondrion",
        "It produces most usable cellular ATP."
      ],
      [
        "Find the mean of 4, 6, 8, and 10.",
        "7",
        "Add them and divide by four."
      ],
      [
        "A code uses A=1, B=2, ... Z=26. What number represents the letter T?",
        "20",
        "T is the twentieth letter."
      ]
    ]
  }
];

// Five classroom zones, furnished with desks, shelves, lockers and clues.
const clueMeshes=[]; const doorMeshes=[];
for(let i=0;i<5;i++){
 const z=3-i*12;
 // side walls and rear wall frame each chapter zone; central passage remains open
 cube(-4.8,1.8,z-4,3.5,3.6,.18,M.wall); cube(4.8,1.8,z-4,3.5,3.6,.18,M.wall);
 cube(-3.2,1.8,z-8.8,3.4,3.6,.2,M.wall); cube(3.2,1.8,z-8.8,3.4,3.6,.2,M.wall);
 // board and desks
 cube(0,2.25,z-7.95,3.7,1.15,.09,M.board);
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){
  const x=-2.4+c*2.4, dz=z-2.2-r*1.65;
  cube(x,.82,dz,1.25,.13,.82,i===1?M.metal:M.wood);
  for(const dx of [-.52,.52])for(const dz2 of [-.32,.32])cube(x+dx,.42,dz+dz2,.07,.8,.07,M.metal,{shadow:false});
 }
 // shelves or lockers
 for(let j=0;j<4;j++)cube(-5.8,1.35,z-1.4-j*1.55,.48,2.65,1.25,M.metal);
 const clue = cube(2.6,1.08,z-5.2,.72,.08,.5,M.paper,{interact:{kind:'clue',chapter:i}});
 clueMeshes.push(clue);
 const door = cube(0,1.55,z-8.9,1.75,3.05,.16,M.wood,{interact:{kind:'door',chapter:i}});
 doorMeshes.push(door);
 // door frame and warning strip
 cube(-1.08,1.65,z-8.9,.16,3.3,.25,M.trim);cube(1.08,1.65,z-8.9,.16,3.3,.25,M.trim);cube(0,3.25,z-8.9,2.3,.18,.25,M.trim);
 pointLight(i%2? -2:2,3.35,z-3,i===3?0x9b2420:0x9eb5a5,1.05,8);
 chapters.push({z,solved:false,progress:0,door,clue});
}
// Detail props: scattered papers, wall clock, hanging sign, classroom clock.
for(let z=18;z>-42;z-=6){const clockFace=new THREE.Mesh(new THREE.CircleGeometry(.34,24),material(0xaaa18a));clockFace.position.set(-6.34,2.7,z);clockFace.rotation.y=Math.PI/2;scene.add(clockFace);}
const flickerLight=pointLight(0,3.5,-17,0xb51f19,0.2,15);

// Shadow figure, built from actual 3D meshes and animated in the corridor.
const entity=new THREE.Group(); const shadowMat=material(0x010202,1,0);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.92,5,8),shadowMat);body.position.y=1.12;entity.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,10,8),shadowMat);head.position.y=1.92;entity.add(head);
const limbs=[];for(const x of [-.22,.22]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.78,4,7),shadowMat);arm.position.set(x,1.18,0);arm.rotation.z=x<0?-.2:.2;entity.add(arm);limbs.push(arm)}
for(const x of [-.13,.13]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.8,4,7),shadowMat);leg.position.set(x,.42,0);entity.add(leg);limbs.push(leg)}
entity.visible=false;entity.position.set(0,0,-20);scene.add(entity);

// Player and input.
let yaw=0,pitch=0,started=false,hasKey=false,chapterIndex=0,hasClue=false,enemyActive=false,enemyTriggered=false,gameWon=false;
let keys={},mobileMove={x:0,y:0},running=false,flashOn=true,lookTouch=null,stickActive=false;
let audioCtx=null,musicGain=null,sfxGain=null,musicTimer=null,musicOn=true,sfxOn=true;
const ray=new THREE.Raycaster(); let currentTarget=null; let lastStep=0; const clock=new THREE.Clock();

function showMessage(t){$('message').textContent=t;$('message').classList.remove('hidden');clearTimeout(showMessage.timer);showMessage.timer=setTimeout(()=>$('message').classList.add('hidden'),2800)}
function openPanel(type,title,text,content=''){$('panelType').textContent=type;$('panelTitle').textContent=title;$('panelText').textContent=text;$('puzzleArea').innerHTML=content;$('interactPanel').classList.remove('hidden');}
function closePanel(){$('interactPanel').classList.add('hidden')}
$('closePanel').onclick=closePanel;
function updateHud(){
 const d=chapterData[chapterIndex];
 const solved=chapters[chapterIndex]?.progress||0;
 $('chapter').textContent=`LEVEL 0${chapterIndex+1} / ${d.name}`;
 $('objective').textContent=d.objective;
 $('status').textContent=`PUZZLES ${solved}/10 · TOTAL ${chapters.reduce((n,c)=>n+(c.progress||0),0)}/50`;
}

// Procedural sound design: original music-box lullaby-like phrase, not a recording or quotation.
function tone(freq,duration,when,type='sine',volume=.04,detune=0){if(!audioCtx||!musicGain)return;const osc=audioCtx.createOscillator(),g=audioCtx.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,when);osc.detune.value=detune;g.gain.setValueAtTime(.0001,when);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),when+.025);g.gain.exponentialRampToValueAtTime(.0001,when+duration);osc.connect(g);g.connect(musicGain);osc.start(when);osc.stop(when+duration+.04)}
function startMusic(){if(!audioCtx)return;musicGain=audioCtx.createGain();musicGain.gain.value=musicOn?.62:0;musicGain.connect(audioCtx.destination);sfxGain=audioCtx.createGain();sfxGain.gain.value=sfxOn?.8:0;sfxGain.connect(audioCtx.destination);
 // Original descending/ascending music-box phrase, deliberately sparse and unsettling.
 const notes=[392,349.23,293.66,261.63,293.66,329.63,261.63,220];let step=0;
 musicTimer=setInterval(()=>{if(!audioCtx||!musicOn)return;const now=audioCtx.currentTime;const n=notes[step%notes.length];tone(n,1.15,now,'sine',.027);tone(n*2.003,1.45,now+.035,'triangle',.009);if(step%4===0)tone(110,2.2,now,'sine',.012);step++;},760);
}
function sfx(kind){if(!audioCtx||!sfxGain)return;const now=audioCtx.currentTime;const osc=audioCtx.createOscillator(),g=audioCtx.createGain();osc.connect(g);g.connect(sfxGain);
 if(kind==='step'){osc.type='triangle';osc.frequency.setValueAtTime(82,now);osc.frequency.exponentialRampToValueAtTime(38,now+.13);g.gain.setValueAtTime(.085,now);g.gain.exponentialRampToValueAtTime(.001,now+.16);osc.start();osc.stop(now+.17)}
 else if(kind==='sting'){osc.type='sawtooth';osc.frequency.setValueAtTime(210,now);osc.frequency.exponentialRampToValueAtTime(34,now+.9);g.gain.setValueAtTime(.14,now);g.gain.exponentialRampToValueAtTime(.001,now+1);osc.start();osc.stop(now+1.02)}
 else if(kind==='door'){osc.type='sawtooth';osc.frequency.setValueAtTime(72,now);osc.frequency.linearRampToValueAtTime(43,now+.65);g.gain.setValueAtTime(.06,now);g.gain.exponentialRampToValueAtTime(.001,now+.7);osc.start();osc.stop(now+.72)}
 else if(kind==='pickup'){osc.type='sine';osc.frequency.setValueAtTime(520,now);osc.frequency.exponentialRampToValueAtTime(880,now+.18);g.gain.setValueAtTime(.06,now);g.gain.exponentialRampToValueAtTime(.001,now+.25);osc.start();osc.stop(now+.26)}
 else if(kind==='whisper'){osc.type='sawtooth';osc.frequency.setValueAtTime(68,now);osc.frequency.linearRampToValueAtTime(94,now+.8);g.gain.setValueAtTime(.018,now);g.gain.exponentialRampToValueAtTime(.001,now+1.2);osc.start();osc.stop(now+1.22)}
}
function flashScare(){$('scare').classList.remove('scare-flash');void $('scare').offsetWidth;$('scare').classList.add('scare-flash');sfx('sting');setTimeout(()=>$('scare').classList.remove('scare-flash'),900)}
function normalizeAnswer(value){
 return value.toLowerCase().trim().replace(/\\s+/g,' ').replace(/[.,!?°]/g,'');
}
function showAcademicPuzzle(){
 const d=chapterData[chapterIndex], room=chapters[chapterIndex];
 const n=room.progress||0, q=d.puzzles[n];
 if(!q){completeChapter();return;}
 openPanel('ACADEMIC CHALLENGE '+(n+1)+' / 10',d.title,
  `CHALLENGE ${n+1}: ${q[0]}`,
  '<input id="answer" autocomplete="off" placeholder="TYPE YOUR ANSWER"><button id="submitAnswer">SUBMIT ANSWER</button><p id="feedback"></p><p class="hintline">Need help? A hint is available after two incorrect attempts.</p><button id="hintBtn" class="secondary">REQUEST HINT</button>');
 let misses=0;
 const submit=()=>{
  const answer=normalizeAnswer($('answer').value);
  const accepted=q[1].split('|').map(normalizeAnswer);
  if(accepted.includes(answer)){
   room.progress=(room.progress||0)+1;
   sfx('pickup');
   if(room.progress>=10){
    $('feedback').textContent='10/10 COMPLETE. THE LOCK IS OPEN.';
    $('feedback').className='correct';
    setTimeout(()=>completeChapter(),850);
   }else{
    $('feedback').textContent='CORRECT. '+q[2]+' Next challenge unlocked.';
    $('feedback').className='correct';
    updateHud();
    setTimeout(()=>showAcademicPuzzle(),900);
   }
  }else{
   misses++;
   $('feedback').textContent=misses>=2?'NOT QUITE. USE THE HINT BUTTON.':'INCORRECT. RECHECK YOUR WORK.';
   $('feedback').className='wrong';sfx('whisper');
  }
 };
 $('submitAnswer').onclick=submit;
 $('answer').addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
 $('hintBtn').onclick=()=>{
  $('feedback').textContent='HINT: '+q[2];
  $('feedback').className='';sfx('whisper');
 };
}
function completeChapter(){
 const room=chapters[chapterIndex];
 room.solved=true;hasClue=true;sfx('pickup');
 $('feedback').textContent='LEVEL CLEARED. THE NEXT DOOR IS UNLOCKED.';
 $('feedback').className='correct';
 doorMeshes[chapterIndex].material=M.red;
 doorMeshes[chapterIndex].userData.open=true;
 updateHud();
 setTimeout(()=>{
  closePanel();
  showMessage(chapterData[chapterIndex].name+' — 10/10 CHALLENGES CLEARED.');
 },700);
 if(chapterIndex===1&&!enemyTriggered){
  enemyTriggered=true;enemyActive=true;entity.visible=true;
  entity.position.set(-1,0,-17);flashScare();
  showMessage('SOMETHING HEARD THE COMPUTER LAB LOCK OPEN.');
 }
}
function interact(target){
 if(!started||!target)return;
 if(target.kind==='clue'){
  if(target.chapter!==chapterIndex){
   showMessage(target.chapter>chapterIndex?'SEALED. CLEAR THE PREVIOUS LEVEL FIRST.':'THIS LEVEL HAS ALREADY BEEN CLEARED.');
   return;
  }
  if(chapters[chapterIndex].solved){showMessage('ALL TEN CHALLENGES CLEARED. FIND THE EXIT DOOR.');return;}
  showAcademicPuzzle();return;
 }
 if(target.kind==='door'){
  if(target.chapter>chapterIndex){showMessage('LOCKED. CLEAR THE PREVIOUS LEVEL FIRST.');return;}
  if(target.chapter<chapterIndex){showMessage('THE DOOR CLOSES BEHIND YOU.');return;}
  if(!chapters[target.chapter].solved){
   showMessage(`LOCKED. COMPLETE ALL 10 CHALLENGES (${chapters[target.chapter].progress||0}/10).`);
   return;
  }
  sfx('door');
  if(chapterIndex<4){
   chapterIndex++;camera.position.z=chapters[chapterIndex].z+1.5;
   camera.position.x=0;yaw=0;pitch=0;updateHud();
   showMessage('LEVEL '+String(chapterIndex+1).padStart(2,'0')+': '+chapterData[chapterIndex].name);
   if(chapterIndex===4)flashScare();
  }else{
   gameWon=true;$('ending').classList.remove('hidden');
   $('endingTitle').textContent='YOU PASSED';
   $('endingText').textContent='50 academic challenges solved. You escaped the final examination hall.';
  }
 }
}
function getTarget(){ray.setFromCamera(new THREE.Vector2(0,0),camera);const hits=ray.intersectObjects(interactables.map(x=>x.mesh),false);if(!hits.length||hits[0].distance>3.2)return null;return interactables.find(x=>x.mesh===hits[0].object)||null;}
function start(){if(started)return;started=true;$('start').classList.add('hidden');audioCtx=new(window.AudioContext||window.webkitAudioContext)();audioCtx.resume();startMusic();showMessage('Find the first record. The school is listening.');if(innerWidth>760)renderer.domElement.requestPointerLock?.();updateHud();}
$('startBtn').onclick=start;$('restartBtn').onclick=()=>location.reload();
$('musicToggle').onclick=()=>{musicOn=!musicOn;if(musicGain)musicGain.gain.setTargetAtTime(musicOn?.62:0,audioCtx.currentTime,.15);$('musicToggle').textContent=musicOn?'MUSIC: ON':'MUSIC: OFF';};
$('sfxToggle').onclick=()=>{sfxOn=!sfxOn;if(sfxGain)sfxGain.gain.setTargetAtTime(sfxOn?.8:0,audioCtx.currentTime,.15);$('sfxToggle').textContent=sfxOn?'SFX: ON':'SFX: OFF';};
$('fullscreenBtn').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.();};
$('lightBtn').onclick=()=>{flashOn=!flashOn;flashlight.visible=flashOn;};
const flashlight=new THREE.SpotLight(0xd9e3d8,4.3,19,Math.PI/7,.58,1.5);camera.add(flashlight);flashlight.position.set(0,0,0);flashlight.target.position.set(0,0,-1);camera.add(flashlight.target);scene.add(camera);

document.addEventListener('pointerlockchange', () => {
    if (
        document.pointerLockElement !== renderer.domElement &&
        started &&
        $('interactPanel').classList.contains('hidden')
    ) {
        showMessage('CLICK THE GAME TO LOOK AROUND');
    }
});

renderer.domElement.addEventListener('click', () => {
    if (
        started &&
        $('interactPanel').classList.contains('hidden') &&
        innerWidth > 760
    ) {
        renderer.domElement.requestPointerLock?.();
    }
});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement&&started){yaw-=e.movementX*.0022;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0022,-1.3,1.3);}});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE'&&!$('interactPanel').classList.contains('hidden'))return;if(e.code==='KeyE')interact(currentTarget);if(e.code==='KeyF'){flashOn=!flashOn;flashlight.visible=flashOn;}if(e.code==='Escape')closePanel();});document.addEventListener('keyup',e=>keys[e.code]=false);
const stick=$('stick'),knob=$('knob');stick.addEventListener('pointerdown',e=>{stickActive=true;stick.setPointerCapture(e.pointerId);moveStick(e);});stick.addEventListener('pointermove',e=>{if(stickActive)moveStick(e);});function moveStick(e){const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),m=Math.min(39,len);mobileMove.x=dx/(len||1)*m/39;mobileMove.y=dy/(len||1)*m/39;knob.style.transform=`translate(${mobileMove.x*39}px,${mobileMove.y*39}px)`;}function stopStick(){stickActive=false;mobileMove={x:0,y:0};knob.style.transform='';}stick.addEventListener('pointerup',stopStick);stick.addEventListener('pointercancel',stopStick);
renderer.domElement.addEventListener('pointerdown',e=>{if(innerWidth<=760&&e.clientX>innerWidth*.4)lookTouch={x:e.clientX,y:e.clientY};});renderer.domElement.addEventListener('pointermove',e=>{if(lookTouch){yaw-=(e.clientX-lookTouch.x)*.006;pitch=THREE.MathUtils.clamp(pitch-(e.clientY-lookTouch.y)*.006,-1.3,1.3);lookTouch={x:e.clientX,y:e.clientY};}});renderer.domElement.addEventListener('pointerup',()=>lookTouch=null);
$('useBtn').onclick=()=>interact(currentTarget);$('runBtn').onpointerdown=()=>running=true;$('runBtn').onpointerup=$('runBtn').onpointerleave=()=>running=false;

function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
 if(started&&$('interactPanel').classList.contains('hidden')&&!gameWon){const f=(keys.KeyW?1:0)-(keys.KeyS?1:0)-mobileMove.y,side=(keys.KeyD?1:0)-(keys.KeyA?1:0)+mobileMove.x;const move=new THREE.Vector3(side,0,-f);if(move.length()>1)move.normalize();move.applyAxisAngle(new THREE.Vector3(0,1,0),yaw);const speed=(running||keys.ShiftLeft||keys.ShiftRight)?4.6:2.65;camera.position.x+=move.x*speed*dt;camera.position.z+=move.z*speed*dt;camera.position.x=THREE.MathUtils.clamp(camera.position.x,-5.75,5.75);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-58,28);camera.position.y=1.65;if(move.length()>.1&&t-lastStep>((running||keys.ShiftLeft)?.29:.52)){sfx('step');lastStep=t;}}
 lamps.forEach((l,i)=>{const flick=(i===5||i===8)&&Math.sin(t*11+i)>0.87;l.intensity=flick?0.08:1.0+Math.sin(t*1.8+i)*.08;});flickerLight.intensity=.25+Math.max(0,Math.sin(t*8))*.8;
 if(enemyActive&&entity.visible){const targetZ=camera.position.z+3.5;entity.position.z+=Math.sign(targetZ-entity.position.z)*dt*(running?1.05:.43);entity.position.x=Math.sin(t*1.5)*.65;entity.lookAt(camera.position.x,1,camera.position.z);limbs.forEach((limb,i)=>limb.rotation.x=Math.sin(t*7+i*Math.PI)*.42);if(Math.abs(entity.position.z-camera.position.z)<2.1&&Math.abs(entity.position.x-camera.position.x)<1.6){flashScare();entity.position.z=camera.position.z-10;showMessage('YOU HEAR IT RUN PAST. KEEP MOVING.');}}
 currentTarget=getTarget();$('prompt').textContent=currentTarget?`[E] ${currentTarget.kind==='clue'?'SOLVE '+chapterData[currentTarget.chapter].name:'OPEN THE NEXT DOOR'}`:'';
 renderer.render(scene,camera);
}
updateHud();animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
