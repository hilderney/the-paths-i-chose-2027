/* Morning of Possibilities — original instrumental recorded with sampled
   acoustic piano, nylon guitar, upright bass, vibraphone and light percussion. */
(()=>{
 let ctx=null,fx=null,enabled=true,unlocked=false,victory=false,lastBlip=-1,playing=null,fadeTimer=null;
 const key="paths2027-audio",player=document.getElementById('backgroundMusic');
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 const target=()=>victory ? .50 / 3 : .43 / 3;
 function label(){const b=document.getElementById('soundBtn');if(b){b.textContent='Sound: '+(enabled?'on':'off');b.setAttribute('aria-pressed',String(enabled))}}
 function fadeVolume(to){
  if(!player)return;clearInterval(fadeTimer);const start=player.volume;let tick=0;
  fadeTimer=setInterval(()=>{let t=++tick/12;player.volume=Math.min(1,Math.max(0,start+(to-start)*Math.min(t,1)));if(t>=1){clearInterval(fadeTimer);fadeTimer=null}},35)
 }
 function start(){
  if(!enabled||!player)return;unlocked=true;
  try{
   if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC){ctx=new AC();fx=ctx.createGain();fx.gain.value=.14 / 3;fx.connect(ctx.destination)}}
   if(ctx?.state==='suspended')ctx.resume().catch(()=>{});
   if(player.paused&&!playing){player.volume=target();playing=player.play().catch(()=>{}).finally(()=>{playing=null})}
  }catch{}
 }
 function stop(){clearInterval(fadeTimer);fadeTimer=null;player?.pause();if(ctx?.state==='running')ctx.suspend().catch(()=>{})}
 function tone(freq,duration,volume,endFreq=freq){
  if(!enabled||!ctx||ctx.state!=='running'||!fx)return;
  const t=ctx.currentTime,osc=ctx.createOscillator(),amp=ctx.createGain(),filter=ctx.createBiquadFilter();
  osc.type='sine';osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(endFreq,t+duration);
  filter.type='lowpass';filter.frequency.value=2200; amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(volume,t+.004);amp.gain.exponentialRampToValueAtTime(.0001,t+duration);
  osc.connect(filter);filter.connect(amp);amp.connect(fx);osc.start(t);osc.stop(t+duration+.01)
 }
 function click(){tone(720,.070,.14,440)}
 function blip(ch){
  if(!ctx||!enabled||ctx.state!=='running'||!/[A-Za-z]/.test(ch))return;
  const t=ctx.currentTime;if(t-lastBlip<.115)return;lastBlip=t;tone(375+(ch.charCodeAt(0)%5)*17,.032,.032,350)
 }
 function setScene(win){victory=!!win;if(enabled&&player&&!player.paused)fadeVolume(target())}
 document.addEventListener('pointerdown',()=>{if(enabled)start()},{passive:true});
 document.addEventListener('keydown',()=>{if(enabled)start()});
 document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#soundBtn'))click()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(enabled&&unlocked)start()});
 document.addEventListener('DOMContentLoaded',()=>{label();document.getElementById('soundBtn')?.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}if(enabled){start();click()}else stop();label()})});
 window.vnAudio={blip,setScene};
})();
