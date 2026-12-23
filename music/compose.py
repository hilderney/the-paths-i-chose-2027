"""Original upbeat chamber-pop/game-menu instrumental, independently composed.
Rendered with the installed TimGM6mb sample instruments using FluidSynth.
No game soundtrack melodies or samples are used."""
import ctypes as C, math, wave, random
from pathlib import Path
import numpy as np
random.seed(27)
lib=C.CDLL("libfluidsynth.so.3")
def bind(name,restype,argtypes):
    f=getattr(lib,name);f.restype=restype;f.argtypes=argtypes;return f
P=C.c_void_p;I=C.c_int
settings=bind('new_fluid_settings',P,[])()
setnum=bind('fluid_settings_setnum',I,[P,C.c_char_p,C.c_double]);setnum(settings,b'synth.sample-rate',44100);setnum(settings,b'synth.gain',.65)
synth=bind('new_fluid_synth',P,[P])(settings)
sf=bind('fluid_synth_sfload',I,[P,C.c_char_p,I])(synth,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)
assert sf>=0
program=bind('fluid_synth_program_select',I,[P,I,I,I,I])
on=bind('fluid_synth_noteon',I,[P,I,I,I]); off=bind('fluid_synth_noteoff',I,[P,I,I])
cc=bind('fluid_synth_cc',I,[P,I,I,I])
write=bind('fluid_synth_write_s16',I,[P,I,P,I,I,P,I,I])
for ch,prg,vol,pan in [(0,0,80,57),(1,24,66,36),(2,32,90,64),(3,11,66,79),(4,45,62,90),(5,0,98,63)]:
    program(synth,ch,sf,0,prg);cc(synth,ch,7,vol);cc(synth,ch,10,pan);cc(synth,ch,91,32)
program(synth,9,sf,128,0);cc(synth,9,7,42)
# Royal Road in D major: IVmaj7 – V(add9) – iii7 – vi7.
# A twelve-measure pair of questions and answers, repeated with variations
# (six cycles of the four-chord progression). Original melodic writing.
G=(43,[55,59,62,66],50)
A=(45,[57,61,64,71],52)
Fsm=(42,[54,57,61,64],49)
Bm=(47,[54,57,59,62],42)
chords=[G,A,Fsm,Bm]*6
# Each event is (onset in beats, MIDI pitch, held duration in beats).
# Long, harmonically resolved tones are the melodic anchors. Short notes
# are passing tones, pickups and answers; leave air between phrases.
melodies=[
# I. Opening question and answer
[(0,71,1.40),(1.5,74,.42),(2,76,.42),(2.5,78,1.32)],
[(0,76,1.42),(1.5,74,.40),(2,73,.42),(2.5,69,1.35)],
[(0,73,1.55),(1.75,69,.35),(2.25,71,.36),(2.75,73,1.08)],
[(0,74,1.72),(2,78,.40),(2.5,76,.36),(3,71,.85)],
# II. A higher answer, with sustained high points
[(0,74,.42),(.5,78,1.40),(2,79,.42),(2.5,78,1.34)],
[(0,76,1.70),(2,73,.40),(2.5,76,.35),(3,81,.86)],
[(0,78,1.76),(2,76,.35),(2.5,73,.41),(3,69,.85)],
[(0,71,2.12),(2.5,74,.37),(3,73,.30),(3.5,74,.38)],
# III. Softer interlude, more held singing tones
[(0,67,1.65),(2,71,.45),(2.5,74,1.32)],
[(0,73,1.85),(2.25,71,.35),(2.75,69,1.08)],
[(0,69,1.65),(1.85,73,.36),(2.4,76,1.43)],
[(0,74,2.20),(2.5,71,.36),(3,69,.36),(3.5,71,.38)],
# IV. Return of the motif, with a brighter rise
[(0,71,.42),(.5,74,.43),(1,78,1.25),(2.5,79,1.34)],
[(0,81,1.65),(1.85,79,.35),(2.35,76,1.45)],
[(0,78,1.75),(2,76,.42),(2.5,73,1.35)],
[(0,74,1.25),(1.5,78,.40),(2,76,.38),(2.5,71,1.34)],
# V. Playful response
[(0,74,1.15),(1.25,71,.40),(1.75,74,.40),(2.25,78,1.55)],
[(0,76,.40),(.5,73,1.20),(1.85,71,.35),(2.5,69,1.34)],
[(0,73,1.55),(1.75,76,.40),(2.25,78,1.55)],
[(0,81,1.25),(1.5,78,.35),(2,74,1.80)],
# VI. Gentle resolution into the start of the loop
[(0,79,1.46),(1.75,78,.36),(2.3,74,1.45)],
[(0,76,1.55),(1.75,73,.40),(2.25,71,.40),(2.75,69,1.05)],
[(0,73,1.15),(1.25,76,.45),(1.75,78,1.94)],
[(0,74,.55),(.75,71,2.50),(3.55,69,.25)],
]
SECONDARY_VELOCITY=70
ACCENT_VELOCITY=round(SECONDARY_VELOCITY*1.10) # 77, exactly +10% MIDI velocity
assert len(chords)==len(melodies)
assert ACCENT_VELOCITY==77
assert all(b+d<=4 for bar in melodies for b,n,d in bar)
bpm=124;spb=60/bpm;rate=44100;period=len(chords)*4*spb
events=[]
def note(ch,n,beat,dur,vel,cycle):
    start=(cycle*len(chords)*4+beat)*spb
    events.append((start,1,ch,n,max(1,min(127,vel))))
    events.append((start+dur*spb,0,ch,n,0))
for cycle in range(3):
    for i,(root,voicing,alt) in enumerate(chords):
        base=i*4
        # bouncing acoustic bass: root, fifth, occasional step
        for b,n,d,v in [(0,root,.83,83),(1,alt,.66,65),(2,root,.77,76),(3,alt,.65,62)]:
            note(2,n,base+b,d,v,cycle)
        # soft offbeat piano chords, spread gently rather than pounding
        for b,d,v in [(.05,1.02,51),(1.5,.33,47),(2.05,1.03,51),(3.5,.34,47)]:
            for k,n in enumerate(voicing):note(0,n,base+b+.012*k,d,v-random.randrange(0,5),cycle)
        # guitar adds soft syncopated pick pattern
        for k,b in enumerate([0.07,0.76,1.25,2.08,2.75,3.25]):
            note(1,voicing[k%4]+12,base+b,.24,48+(k%2)*6,cycle)
        # melody alternating piano / vibraphone, lightly harmonized
        for j,(b,n,d) in enumerate(melodies[i]):
            velocity=ACCENT_VELOCITY if d>=1.0 else SECONDARY_VELOCITY
            # A separate lead piano voice holds anchors until their full
            # note-off; sustained vibraphone reinforces select anchors.
            note(5,n,base+b+.006,d,velocity,cycle)
            if d>=1.0 and (i%4==0 or i%4==2 or i%8>=4):
                note(3,n,base+b+.012,d*.98,55 if velocity==ACCENT_VELOCITY else 50,cycle)
            if j==0 and i%4==2:note(4,n-12,base+b+.026,min(d,.9),48,cycle)
        # restrained acoustic percussion (kick, rim, closed hat, light shaker)
        for b,n,v in [(0,36,49),(1,37,45),(2,36,42),(3,37,47)]:
            note(9,n,base+b,.12,v,cycle)
        for b in [0,.52,1,1.52,2,2.52,3,3.52]:
            note(9,42 if int(b*2)%2==0 else 82,base+b,.09,28+(int(b*2)%2)*5,cycle)
events.sort(key=lambda e:(e[0],e[1]))
# Render 3 cycles, export the middle cycle so tails at the loop join have settled.
buf=[];position=0
def render(n):
    global position
    if n<=0:return
    a=np.empty(n*2,dtype=np.int16);p=a.ctypes.data_as(P)
    write(synth,n,p,0,2,p,1,2);buf.append(a);position+=n
for t,op,ch,n,v in events:
    dest=round(t*rate);render(dest-position)
    if op:on(synth,ch,n,v)
    else:off(synth,ch,n)
render(round(period*3*rate)-position)
raw=np.concatenate(buf).reshape(-1,2)
n=round(period*rate);data=raw[n:n*2].astype(np.float64)/32768
# Balance without clipping. Short symmetric loop-edge fades suppress sample clicks.
peak=np.max(np.abs(data));data*=min(.89/peak,1.8)
fade=round(rate*.008)
data[:fade]*=np.linspace(.85,1,fade)[:,None];data[-fade:]*=np.linspace(1,.85,fade)[:,None]
out=np.int16(np.clip(data,-1,1)*32767)
with wave.open('/tmp/paths-morning.wav','wb') as f:
    f.setnchannels(2);f.setsampwidth(2);f.setframerate(rate);f.writeframes(out.tobytes())
print('Royal Road: Gmaj7 – Aadd9 – F#m7 – Bm7; anchor velocity',ACCENT_VELOCITY,'passing velocity',SECONDARY_VELOCITY)
print('Original score generated:',round(period,2),'seconds', 'peak:',round(float(np.max(np.abs(data))),2))
