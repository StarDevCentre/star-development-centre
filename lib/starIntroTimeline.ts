// Timings measured from Dean's supplied 25-second Roxette clip (decoded PCM clock).
// Keep the original recording intact; media.currentTime is the playback authority.
export const starIntroAudio = '/intro/star-dangerous-25s.mp3';
export const starIntroShots = [
  {id:'ignition', duration:634, label:'This is your game'},
  {id:'sole', duration:1441, label:'Own the ball'},
  {id:'touch', duration:963, label:'Your first touch'},
  {id:'focus', duration:968, label:'Your focus'},
  {id:'game', duration:1926, label:'Your game. Your way.'},
  {id:'sprint', duration:962, label:'Change the pace'},
  {id:'cutback', duration:968, label:'Change direction'},
  {id:'believe', duration:963, label:'Believe'},
  {id:'strike', duration:963, label:'Commit to the strike'},
  {id:'impact', duration:968, label:'Make an impact'},
  {id:'develop', duration:967, label:'Develop'},
  {id:'detail', duration:963, label:'Work on the detail'},
  {id:'kit', duration:1452, label:'This shirt is mine'},
  {id:'split', duration:963, label:'Every touch. Every turn. Every strike.'},
  {id:'drive', duration:1441, label:'Drive forward'},
  {id:'together', duration:1462, label:'You belong here'},
  {id:'breakout', duration:963, label:'Find your next level'},
  {id:'achieve', duration:958, label:'Achieve'},
  {id:'finish', duration:968, label:'Make it yours'},
  {id:'words', duration:967, label:'Believe. Develop. Achieve.'},
  {id:'star', duration:3140, label:'Welcome to STAR. Your journey starts here.'},
] as const;
export const starIntroDuration = starIntroShots.reduce((total, shot) => total + shot.duration, 0);
export const starIntroBeats = [
  {at:145, strength:0.046, snare:false},
  {at:634, strength:0.227, snare:true},
  {at:1112, strength:0.247, snare:false},
  {at:1596, strength:0.439, snare:true},
  {at:2075, strength:0.434, snare:false},
  {at:2559, strength:0.673, snare:true},
  {at:3038, strength:0.78, snare:false},
  {at:3527, strength:0.911, snare:true},
  {at:4006, strength:0.669, snare:false},
  {at:4495, strength:0.806, snare:true},
  {at:4969, strength:0.77, snare:false},
  {at:5458, strength:0.804, snare:true},
  {at:5932, strength:0.626, snare:false},
  {at:6425, strength:0.824, snare:true},
  {at:6894, strength:0.637, snare:false},
  {at:7383, strength:0.832, snare:true},
  {at:7862, strength:0.789, snare:false},
  {at:8346, strength:1, snare:true},
  {at:8825, strength:0.796, snare:false},
  {at:9314, strength:0.913, snare:true},
  {at:9788, strength:0.751, snare:false},
  {at:10287, strength:0.959, snare:true},
  {at:10756, strength:0.668, snare:false},
  {at:11244, strength:0.84, snare:true},
  {at:11723, strength:0.747, snare:false},
  {at:12212, strength:0.884, snare:true},
  {at:12686, strength:0.715, snare:false},
  {at:13175, strength:0.834, snare:true},
  {at:13654, strength:0.761, snare:false},
  {at:14138, strength:0.921, snare:true},
  {at:14617, strength:0.759, snare:false},
  {at:15101, strength:0.751, snare:true},
  {at:15585, strength:0.835, snare:false},
  {at:16073, strength:0.733, snare:true},
  {at:16542, strength:0.78, snare:false},
  {at:17031, strength:0.863, snare:true},
  {at:17515, strength:0.806, snare:false},
  {at:18004, strength:0.807, snare:true},
  {at:18488, strength:0.654, snare:false},
  {at:18967, strength:0.713, snare:true},
  {at:19446, strength:0.764, snare:false},
  {at:19925, strength:0.757, snare:true},
  {at:20409, strength:0.634, snare:false},
  {at:20893, strength:0.626, snare:true},
  {at:21376, strength:0.696, snare:false},
  {at:21860, strength:0.854, snare:true},
  {at:22344, strength:0.557, snare:false},
  {at:22823, strength:0.499, snare:true},
  {at:23307, strength:0.432, snare:false},
  {at:23786, strength:0.388, snare:true},
  {at:24280, strength:0.129, snare:false},
  {at:24754, strength:0.067, snare:true},
] as const;

export function starIntroPosition(elapsed:number) {
  let start=0;
  for(let index=0; index<starIntroShots.length; index++) {
    if(elapsed<start+starIntroShots[index].duration) return {index, start};
    start+=starIntroShots[index].duration;
  }
  return {index:starIntroShots.length-1, start:starIntroDuration-starIntroShots.at(-1)!.duration};
}

/** A localised light pulse, with a fast attack and a 190ms release. */
export function starIntroAccent(elapsed:number) {
  let index=-1;
  for(let i=0;i<starIntroBeats.length && starIntroBeats[i].at<=elapsed;i++)index=i;
  if(index<0)return {power:0,side:0,snare:false};
  const beat=starIntroBeats[index],age=elapsed-beat.at;
  const envelope=age<18?age/18:Math.max(0,1-(age-18)/190)**2;
  return {power:envelope*beat.strength,side:index%2,snare:beat.snare};
}
