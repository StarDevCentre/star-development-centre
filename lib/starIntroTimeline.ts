// Editorial cut points, in milliseconds. No audio is created by the opening.
export const starIntroShots = [
  {id:'ignition', duration:800, label:'This is your game'},
  {id:'touch', duration:700, label:'Your first touch'},
  {id:'focus', duration:750, label:'Your focus'},
  {id:'game', duration:1400, label:'Your game. Your way.'},
  {id:'split', duration:750, label:'Find your confidence'},
  {id:'believe', duration:1350, label:'Believe'},
  {id:'detail', duration:650, label:'Work on the detail'},
  {id:'develop', duration:1450, label:'Develop'},
  {id:'smile', duration:700, label:'Enjoy every step'},
  {id:'together', duration:1100, label:'You belong here'},
  {id:'achieve', duration:1450, label:'Achieve'},
  {id:'words', duration:850, label:'Believe. Develop. Achieve.'},
  {id:'star', duration:2700, label:'Welcome to STAR. Your journey starts here.'},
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
