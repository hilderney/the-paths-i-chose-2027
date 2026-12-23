const K='paths2027-v1';let state={intro:false,records:{},todo:{},textSpeed:'normal',current:null};try{state={...state,...JSON.parse(localStorage.getItem(K)||'{}')}}catch{}if(!['normal','fast'].includes(state.textSpeed))state.textSpeed='normal';delete state.instant;let timer=null;let typingEpoch=0;let typing=false;let reveal=null;let keySelection=0;let app=document.getElementById('app');let screen='map';const save=()=>{try{localStorage.setItem(K,JSON.stringify(state))}catch{}};const completed=()=>chapters.filter(c=>state.records[c.id]?.length===4).length;const strongSelfUnlocked=()=>state.records.health?.length===4;const victoryForm=()=>strongSelfUnlocked()?'lean':'classic';const pos=i=>((i%3)*50)+'% '+(i>2?100:0)+'%';const sp=i=>i*25+'% 50%';const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));function chrome(){document.getElementById('progress').textContent=completed()+'/6 destinations';document.getElementById('muteBtn').textContent='Text: '+state.textSpeed;save()}
function stop(){typingEpoch++;clearTimeout(timer);timer=null;typing=false;reveal=null}
function transition(){app.classList.remove('screen-enter');void app.offsetWidth;app.classList.add('screen-enter');keySelection=0;}
function chooseFocus(index,focus=false){let choices=[...app.querySelectorAll('.choice')];if(!choices.length)return;keySelection=(index+choices.length)%choices.length;choices.forEach((b,i)=>b.classList.toggle('key-selected',i===keySelection));if(focus)choices[keySelection].focus({preventScroll:true})}
function onChoices(){chooseFocus(0);const count=app.querySelectorAll('.choice').length;document.getElementById('hint').textContent=count===1?'Enter / Space to continue':'Use ↑ / ↓ to choose · Enter to confirm · 1 / 2 shortcuts';}

function showIntro(){stop();screen='intro';window.vnAudio?.setScene(false);app.innerHTML='<section class="intro"><div class="intro-visual"></div><div class="sprite" style="background-position:'+sp(0)+'"></div><div class="intro-body"><div class="eyebrow">An interactive story of becoming</div><h1>2027<br>The Paths<br><em>I Chose.</em></h1><p>December 31, 2027. Six memories lie ahead. None are guaranteed. Every one begins with a choice you can make today.</p><button class="primary" id="begin">Begin my story</button><p class="mini">A personal vision novel, starring Hil, Vanessa and Adrian.</p></div></section>';document.getElementById('begin').onclick=()=>{state.intro=true;showMap()};transition();chrome()}
function showMap(){stop();screen='map';window.vnAudio?.setScene(false);state.current=null;app.innerHTML='<section class="map-hero"><div><div class="eyebrow">The year ahead</div><h1>Choose your path.</h1><p>Six possible futures. Explore each destination, face its challenges and decide how to get there.</p></div><div class="meterbox"><span class="progress">'+completed()+' of 6 endings discovered</span><div class="meter"><i style="width:'+completed()/6*100+'%"></i></div></div></section><div class="chapter-grid">'+chapters.map((c,i)=>{let count=state.records[c.id]?.length||0;return '<button class="chapter '+(count===4?'completed':'')+'" data-index="'+i+'"><div class="scene-img" style="background-position:'+pos(i)+'"></div><span class="status">'+(count===4?'✓ Ending discovered':count?'Continue '+count+'/4':'Explore')+'</span><div class="chapter-body"><h2>'+c.name+'</h2><span class="theme">'+c.theme+'</span>'+(c.id==='health'?'<span class="route-effect">'+(strongSelfUnlocked()?'✓ Future appearance unlocked':'Unlocks a stronger future appearance')+'</span>':'')+'</div></button>'}).join('')+'</div><button class="ending-btn" id="finale" '+(completed()!==6?'disabled':'')+'>'+(completed()===6?'✦ Read the final chapter — December 31, 2027':'Final chapter · Discover all six endings to unlock')+'</button>';app.querySelectorAll('.chapter').forEach(b=>b.onclick=()=>openChapter(+b.dataset.index));document.getElementById('finale').onclick=showFinal;transition();chrome()}
function openChapter(i){let c=chapters[i];state.current=i;save();const count=state.records[c.id]?.length||0;if(count===4)return renderEnding(i);renderStep(i,count)}
const actorIndex={Hil:0,Vanessa:2,Adrian:3,Mentor:4,Colleague:4};
function endingTone(id,records=state.records){const choices=records[id]||[];const a=choices[1],b=choices[2];return a===0&&b===0?'impact':a===1&&b===1?'meaningful':'balanced'}
function castFor(i,n,mode){
 const c=chapters[i];
 if(mode==='beach')return [];
 if(mode==='ending'){
  if(['family','faith','health'].includes(c.id))return ['Hil','Adrian','Vanessa'];
  if(c.id==='research')return ['Hil','Mentor'];
  return ['Hil'];
 }
 let step=c.steps[Math.min(3,Math.max(0,mode==='outcome'?n-1:n))];
 let people=[...new Set(['Hil',...step.lines.map(x=>x[0])])].filter(x=>actorIndex[x]!==undefined);
 if(people.includes('Vanessa')&&people.length===3)return ['Hil',people.find(x=>x!=='Hil'&&x!=='Vanessa'),'Vanessa'];
 return people;
}
function characterMarkup(people,winning,form){
 return people.map((name,index)=>{
  const side=people.length===1?'left':index===0?'left':index===people.length-1?'right':'center';
  const winner=winning&&name==='Hil';
  return '<div data-character="'+esc(name)+'" class="sprite vn-character side-'+side+' '+(winner?'winner '+form:'')+' '+(name==='Adrian'?'young':'')+'" style="background-position:'+(winner?'center bottom':sp(actorIndex[name]))+'"></div>'
 }).join('')
}
function setSpeaker(name){
 const el=document.querySelector('.speaker');if(el)el.textContent=name;
 app.querySelectorAll('.vn-character').forEach(x=>x.classList.toggle('speaking',name===x.dataset.character||name.startsWith(x.dataset.character+' ·')));
}
function playBeats(beats,onDone,idx=0){
 const [name,line]=beats[idx];setSpeaker(name);
 document.getElementById('choices').innerHTML='';
 type(line,()=>{
  if(idx===beats.length-1){onDone();return}
  document.getElementById('choices').innerHTML='<button class="choice" id="beatNext"><span class="choice-letter">✦</span><span class="choice-text">Continue</span></button>';
  document.getElementById('beatNext').onclick=()=>playBeats(beats,onDone,idx+1)
 })
}
function frame(i,n,who,actor,mode){const c=chapters[i];const isVictory=mode==='ending'||mode==='beach';const beach=mode==='beach';const form=victoryForm();stop();screen='scene';window.vnAudio?.setScene(isVictory);app.innerHTML='<section class="game" data-mode="'+mode+'"><div class="scene-top"><div><div class="eyebrow">'+esc(c.place)+'</div><h1>'+esc(c.name)+'</h1></div><div class="directions" aria-label="Chapter progress">'+ '<span class="step-label">'+(isVictory?'VICTORY':mode==='outcome'?'STEP '+n+' / 4':'STEP '+(n+1)+' / 4')+'</span>'+[0,1,2,3].map(x=>'<span class="stepdot '+(x<n?'done':'')+'"></span>').join('')+'<button class="small" id="restartPath" title="Restart this path from the beginning">Restart path</button><button class="small" id="back">Map</button></div></div><div class="stage '+(isVictory?'victory-stage ':'')+(beach?'family-beach '+form:'')+'"><div class="scene-img '+(beach?'beach-memory':(isVictory?'ending-scene ':'')+(i>2?'row-bottom':'row-top'))+'" style="background-position:'+(beach?(form==='lean'?'100% center':'0% center'):pos(i))+'"></div><div class="location"><small>'+ (isVictory?'Vision · December 2027':'2027 · Chapter '+(i+1))+'</small>'+esc(c.place)+'</div>'+characterMarkup(castFor(i,n,mode),isVictory,form)+'</div><div class="dialogue" id="dialogue"><div class="speaker">'+esc(who)+'</div><p id="line"></p><div id="extra"></div><div class="hint" id="hint"></div></div><div class="choices" id="choices"></div></section>';document.getElementById('back').onclick=showMap;document.getElementById('restartPath').onclick=()=>requestRestart(i);transition();chrome()}
function type(text,onDone){
 // A speed preference may change cadence, but dialogue is always typed.
 // Every line has a unique epoch so restarted routes cannot receive old timers.
 stop();const epoch=typingEpoch;
 const line=document.getElementById('line'),hint=document.getElementById('hint'),dialogue=document.getElementById('dialogue');
 const chars=Array.from(text);let ix=0,done=false;
 const finish=()=>{if(done||epoch!==typingEpoch)return;done=true;clearTimeout(timer);timer=null;typing=false;reveal=null;line.textContent=text;line.classList.remove('typing');hint.textContent='';dialogue.onclick=null;onDone();onChoices()};
 typing=true;reveal=finish;line.textContent='';line.classList.add('typing');hint.textContent='Enter / Space or click to reveal dialogue';
 const tick=()=>{if(done||epoch!==typingEpoch||!line.isConnected)return;let ch=chars[ix++];line.textContent=chars.slice(0,ix).join('');window.vnAudio?.blip(ch);if(ix>=chars.length){finish();return}const slow=state.textSpeed==='normal';timer=setTimeout(tick,/[.!?]/.test(ch)?(slow?145:85):/[,;:]/.test(ch)?(slow?80:35):(slow?29:15))};
 timer=setTimeout(tick,130);dialogue.onclick=finish;
}
function renderStep(i,n){
 let c=chapters[i],s=c.steps[n],beats=[...s.lines];
 if(n>0)beats.unshift(['Narrator',callbacks[c.id][n-1][state.records[c.id][n-1]]]);
 frame(i,n,beats[0][0],0,'step');
 playBeats(beats,()=>{
  document.getElementById('choices').innerHTML=s.choices.map((a,j)=>'<button class="choice" data-choice="'+j+'"><span class="choice-letter">'+String.fromCharCode(65+j)+'</span><span class="choice-text">'+esc(a[0])+'</span><span class="choice-tone">'+(j===0?'Strong':'Durable')+'</span></button>').join('');
  app.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{let j=+b.dataset.choice;state.records[c.id]??=[];state.records[c.id][n]=j;save();renderOutcome(i,n,j)})
 })
}
function renderOutcome(i,n,j){const c=chapters[i],s=c.steps[n],a=s.choices[j];frame(i,n+1,'Narrator',s.actor??c.actor,'outcome');type(a[1],()=>{document.getElementById('extra').innerHTML='<div class="real-action"><b>Real-world quest unlocked</b><br>'+esc(a[2])+'</div>';document.getElementById('choices').innerHTML='<button class="choice" id="next"><span class="choice-letter">✦</span><span class="choice-text">'+(n===3?'Discover the destination':'Continue the story')+'</span></button>';document.getElementById('next').onclick=()=>n===3?renderEnding(i):renderStep(i,n+1)})}
function endingControls(i){
 const c=chapters[i];
 document.getElementById('extra').innerHTML='<div class="real-action"><b>'+({impact:'Strong & Impactful',balanced:'Balanced',meaningful:'Durable & Meaningful'}[endingTone(c.id)])+' ending</b><br>'+state.records[c.id].map((j,n)=>esc(c.steps[n].choices[j][0])).join(' · ')+'</div>';
 document.getElementById('choices').innerHTML='<button class="choice" id="returnmap"><span class="choice-letter">✓</span><span class="choice-text">Return to the map</span></button><button class="choice" id="replay"><span class="choice-letter">↺</span><span class="choice-text">Explore different choices</span></button>';
 document.getElementById('returnmap').onclick=showMap;
 document.getElementById('replay').onclick=()=>requestRestart(i);
}
function showBeachMemory(i){
 const c=chapters[i],variant=endings[c.id][endingTone(c.id)];
 frame(i,4,'Narrator',0,'beach');
 playBeats([['Narrator',variant[1]],['Hil · Reflection',variant[2]]],()=>endingControls(i));
}
function renderEnding(i){
 const c=chapters[i],variant=endings[c.id][endingTone(c.id)];frame(i,4,'Narrator',0,'ending');
 if(c.id==='family'){
  playBeats([['Narrator',variant[0]]],()=>{
   document.getElementById('choices').innerHTML='<button class="choice" id="beachNext"><span class="choice-letter">✦</span><span class="choice-text">One more memory — the beach</span></button>';
   document.getElementById('beachNext').onclick=()=>showBeachMemory(i)
  });return
 }
 playBeats([['Narrator',variant[0]],['Hil · Reflection',variant[1]]],()=>endingControls(i));
}
const konamiSequence=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIndex=0;
const boardDownloads=[
 ['LinkedIn cover','The-Paths-I-chose-2027-LinkedIn.png','1584 × 396'],
 ['WhatsApp square','The-Paths-I-chose-2027-WhatsApp.png','1080 × 1080'],
 ['Mobile wallpaper','The-Paths-I-chose-2027-Mobile.png','1080 × 1920']
];
function unlockBoards(){
 if(screen!=='final'||completed()!==6)return;
 state.boardUnlocked=true;save();
 const reward=document.getElementById('secretReward');
 if(!reward)return;
 reward.hidden=false;reward.innerHTML='<div class="secret-heading"><span aria-hidden="true">✦</span><div><h2>Secret unlocked!</h2><p>Your 2027 vision board is yours to keep.</p></div></div><div class="board-downloads">'+boardDownloads.map(([title,file,size])=>'<a href="vision-board/'+file+'" download="'+file+'"><img src="vision-board/'+file+'" alt="" loading="lazy"><span><strong>'+title+'</strong><small>'+size+' · PNG</small></span><span aria-hidden="true">↓</span></a>').join('')+'</div>';
 document.getElementById('secretPad')?.remove();
 document.getElementById('togglePad')?.remove();
 reward.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function acceptKonami(key){
 if(screen!=='final'||completed()!==6||state.boardUnlocked)return false;
 const k=key.length===1?key.toLowerCase():key;
 if(!konamiSequence.includes(k)){konamiIndex=0;return false}
 if(k===konamiSequence[konamiIndex])konamiIndex++;
 else konamiIndex=k==='ArrowUp'?(konamiIndex===2?2:1):0;
 if(konamiIndex===konamiSequence.length){konamiIndex=0;unlockBoards()}
 return true;
}
function attachSecretController(){
 const toggle=document.getElementById('togglePad'),pad=document.getElementById('secretPad');
 if(state.boardUnlocked){unlockBoards();return}
 toggle.onclick=()=>{pad.hidden=!pad.hidden;toggle.setAttribute('aria-expanded',String(!pad.hidden))};
 pad.querySelectorAll('button[data-key]').forEach(button=>button.onclick=()=>acceptKonami(button.dataset.key));
}
function showFinal(){
 stop();screen='final';konamiIndex=0;window.vnAudio?.setScene(true);state.current=null;
 const form=victoryForm();
 app.innerHTML='<section class="epilogue"><div class="eyebrow">December 31, 2027 · Epilogue</div><figure class="epilogue-memory"><div class="epilogue-art '+form+'" role="img" aria-label="Hil and Vanessa looking at Adrian running on the beach at sunset."></div><figcaption lang="en">No matter which paths worked out and which didn’t... it was always about us.</figcaption></figure><div class="epilogue-actions"><button class="small" id="map2">Chapter map</button><button class="small" id="viewLog">Journey journal</button><button class="small secret-controller" id="togglePad" aria-label="Retro controller" title="Retro controller" aria-expanded="false" aria-controls="secretPad">▦</button></div><div class="secret-pad" id="secretPad" hidden aria-label="Retro controller"><div class="dpad"><button data-key="ArrowUp" aria-label="Up">↑</button><button data-key="ArrowLeft" aria-label="Left">←</button><button data-key="ArrowDown" aria-label="Down">↓</button><button data-key="ArrowRight" aria-label="Right">→</button></div><div class="ab-pad"><button data-key="b">B</button><button data-key="a">A</button></div></div><section id="secretReward" class="secret-reward" aria-live="polite" hidden></section></section>';
 document.getElementById('viewLog').onclick=showJournal;document.getElementById('map2').onclick=showMap;transition();chrome();attachSecretController()
}
function showJournal(){let entries=chapters.flatMap(c=>(state.records[c.id]||[]).map((j,n)=>({id:c.id+'-'+n,c,a:c.steps[n].choices[j][2]})));let box=document.getElementById('journalContent');box.innerHTML=entries.length?'<p class="blank">These optional quests turn your fictional choices into practical next steps. Check off only what you actually do.</p>'+entries.map(e=>'<div class="journal-entry"><label><input type="checkbox" data-id="'+e.id+'" '+(state.todo[e.id]?'checked':'')+'>'+esc(e.a)+'</label><small>'+esc(e.c.name)+'</small></div>').join(''):'<p class="blank">Your choices will unlock real-world quests. Start a chapter to begin.</p>';box.querySelectorAll('input').forEach(e=>e.onchange=()=>{state.todo[e.dataset.id]=e.checked;save()});document.getElementById('journal').showModal()}
let restartTarget=null;
const restartDialog=document.getElementById('restartConfirm');
function requestRestart(i=null){
 restartTarget=i;const all=i===null;
 document.getElementById('restartTitle').textContent=all?'Restart the whole story?':'Restart '+chapters[i].name+'?';
 document.getElementById('restartDescription').textContent=all?'This clears all story choices and journal progress.':'This clears only this path’s choices and its journal tasks. The other five paths remain as they are.';
 document.getElementById('confirmRestart').textContent=all?'Restart story':'Restart path';
 if(document.getElementById('journal').open)document.getElementById('journal').close();
 if(!restartDialog.open)restartDialog.showModal()
}
document.getElementById('cancelRestart').onclick=()=>restartDialog.close();
document.getElementById('confirmRestart').onclick=()=>{
 const i=restartTarget;restartDialog.close();stop();
 if(i===null){state={intro:false,records:{},todo:{},textSpeed:state.textSpeed,current:null};save();showIntro();return}
 const id=chapters[i].id;
 delete state.records[id];for(let n=0;n<4;n++)delete state.todo[id+'-'+n];
 state.current=i;save();openChapter(i)
};
document.getElementById('home').onclick=showMap;
document.getElementById('logBtn').onclick=showJournal;
document.getElementById('closeLog').onclick=()=>document.getElementById('journal').close();
document.getElementById('reset').onclick=()=>requestRestart();
document.getElementById('muteBtn').onclick=()=>{state.textSpeed=state.textSpeed==='normal'?'fast':'normal';chrome()};
if(!state.intro)showIntro();else if(Number.isInteger(state.current)&&chapters[state.current])openChapter(state.current);else showMap();
const opening=document.getElementById('opening');
let openingTimer;
function dismissOpening(){
 if(opening.hidden||opening.classList.contains('opening-exit'))return;
 clearTimeout(openingTimer);
 opening.classList.add('opening-exit');
 document.querySelector('.shell').inert=false;
 setTimeout(()=>{opening.hidden=true;},matchMedia('(prefers-reduced-motion: reduce)').matches?0:450);
}
document.getElementById('skipOpening').onclick=dismissOpening;
openingTimer=setTimeout(dismissOpening,matchMedia('(prefers-reduced-motion: reduce)').matches?900:3500);


// Keyboard navigation: a familiar visual-novel input model.
document.addEventListener('keydown',e=>{
 if(document.getElementById('journal').open||restartDialog.open||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 const key=e.key;if(!opening.hidden&&!opening.classList.contains('opening-exit')){if(['Enter',' ','Escape'].includes(key)){e.preventDefault();dismissOpening()}return}if(screen==='final'&&acceptKonami(key)){e.preventDefault();return}
 const active=document.activeElement,choices=[...app.querySelectorAll('.choice')];
 if(key==='Escape'&&screen==='scene'){e.preventDefault();showMap();return}
 if(typing&&(key==='Enter'||key===' ')){if(active?.closest('button')&&!active.closest('.choice'))return;e.preventDefault();reveal?.();return}
 if(screen==='intro'&&(key==='Enter'||key===' ')){e.preventDefault();document.getElementById('begin')?.click();return}
 if(screen==='scene'&&choices.length){
   if(['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(key)){e.preventDefault();chooseFocus(keySelection+(['ArrowUp','ArrowLeft'].includes(key)?-1:1),true);return}
   if(key==='1'||key.toLowerCase()==='a'){e.preventDefault();choices[0].click();return}
   if((key==='2'||key.toLowerCase()==='b')&&choices[1]){e.preventDefault();choices[1].click();return}
   if(key==='Enter'||key===' '){if(active?.closest('button')&&!active.closest('.choice'))return;e.preventDefault();(active?.closest('.choice')||choices[keySelection]||choices[0]).click();return}
 }
 if(screen==='map'&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' '].includes(key)){
   const cards=[...app.querySelectorAll('.chapter')];if(!cards.length)return;
   if(key==='Enter'||key===' '){if(active?.closest('button'))return;e.preventDefault();cards[0].click();return}
   const current=cards.indexOf(active),cols=matchMedia('(max-width:700px)').matches?2:3,delta=key==='ArrowLeft'?-1:key==='ArrowRight'?1:key==='ArrowUp'?-cols:cols;
   e.preventDefault();cards[(current<0?0:(current+delta+cards.length)%cards.length)].focus();
 }
});
app.addEventListener('pointermove',e=>{let b=e.target.closest('.choice');if(b){let i=[...app.querySelectorAll('.choice')].indexOf(b);if(i>=0)chooseFocus(i)}});
