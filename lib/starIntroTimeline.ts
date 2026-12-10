// Editorial cut points, in milliseconds. No audio is created by the opening.
export const starIntroShots = [
  {id:'ignition', duration:600, label:'This is your game'},
  {id:'sole', duration:1500, label:'Own the ball'},
  {id:'touch', duration:650, label:'Your first touch'},
  {id:'focus', duration:650, label:'Your focus'},
  {id:'game', duration:1700, label:'Your game. Your way.'},
  {id:'sprint', duration:1000, label:'Change the pace'},
  {id:'cutback', duration:650, label:'Change direction'},
  {id:'believe', duration:1250, label:'Believe'},
  {id:'strike', duration:1100, label:'Commit to the strike'},
  {id:'impact', duration:600, label:'Make an impact'},
  {id:'develop', duration:1500, label:'Develop'},
  {id:'detail', duration:1000, label:'Work on the detail'},
  {id:'kit', duration:1600, label:'This shirt is mine'},
  {id:'split', duration:900, label:'Every touch. Every turn. Every strike.'},
  {id:'drive', duration:1100, label:'Drive forward'},
  {id:'together', duration:1300, label:'You belong here'},
  {id:'breakout', duration:750, label:'Find your next level'},
  {id:'achieve', duration:1450, label:'Achieve'},
  {id:'finish', duration:1300, label:'Make it yours'},
  {id:'words', duration:900, label:'Believe. Develop. Achieve.'},
  {id:'star', duration:3500, label:'Welcome to STAR. Your journey starts here.'},
] as const;
export const starIntroDuration = starIntroShots.reduce((total, shot) => total + shot.duration, 0);
export function starIntroPosition(elapsed:number) {
  let start=0;
  for(let index=0; index<starIntroShots.length; index++) {
    if(elapsed<start+starIntroShots[index].duration) return {index, start};
    start+=starIntroShots[index].duration;
  }
  return {index:starIntroShots.length-1, start:starIntroDuration-starIntroShots.at(-1)!.duration};
}
