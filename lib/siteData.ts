export const prestige = {
  path: "/prestige",
  payments: [
    {count:1,amount:800},
    {count:3,amount:280},
    {count:6,amount:150}
  ]
} as const;

export const flyers = {
  path: "/programmes/flyers",
  upfront: 375,
  instalments: 380
} as const;

export const development = {
  path: "/programmes/development-groups",
  venue: "Galmington Park",
  town: "Taunton",
  day: "Wednesday",
  time: "4–5pm",
  minutes: 60,
  fee: 5
} as const;
export const developmentSchedule = development.venue + ", " + development.town + " · " + development.day + " · " + development.time;

export const programmes=[
{slug:"sparks",title:"STAR Sparks",age:"AGES 5–10",summary:"A joyful introduction to football, movement, technique and confidence.",detail:"Mondays at Pawlett Pavilion, Bridgwater (from 18 January 2027) or Tuesdays at Galmington Park, Taunton · 4–5pm · Separate ages 5–7 and 8–10 groups at each location, maximum 10 each · Pay as you go",index:"01"},
{slug:"development",title:"Development Groups",age:"AGES 11–16",summary:"Small-group coaching to sharpen technique, decisions and game understanding.",detail:developmentSchedule+" · Ages 11–13 and 14–16 · Pay as you go",index:"02"},
{slug:"flyers",title:"STAR Flyers",age:"AGES 7–10",summary:"Structured one-to-one development with individual goals and progress reviews.",detail:"16 weekly sessions · 60 minutes each",index:"03"},
{slug:"prestige",title:"STAR Prestige",age:"AGES 11–18",summary:"Elite football coaching alongside her club, with a personal development plan, monthly reports and trial preparation where appropriate.",detail:"24 weekly sessions · 90 minutes each",index:"04"},
{slug:"one-to-one",title:"One to One Coaching",age:"AGES 11–18",summary:"Personal coaching focused on the individual player and her football goals.",detail:"Sessions arranged individually",index:"05"},
{slug:"season-support",title:"Player Season Support",age:"CLUB PLAYERS",summary:"Club training support and match observations that connect coaching with her team football.",detail:"Club visits and match observations · Arranged individually",index:"06"}];
export const method=["Observe & assess","Understand","Plan","Coach","Challenge","Apply","Review & adapt"];

export function programmeForAge(slug:string,age:number){
 if(!Number.isInteger(age)||age<5||age>18)return false;
 if(slug==="sparks")return age<=10;
 if(slug==="development")return age>=11&&age<=16;
 if(slug==="flyers")return age>=7&&age<=10;
 if(slug==="prestige"||slug==="one-to-one")return age>=11;
 return slug==="season-support";
}

export function playerAge(dateOfBirth:string,today=new Date()){
 const birth=new Date(dateOfBirth+"T12:00:00Z");
 if(!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)||!Number.isFinite(birth.getTime())||birth.toISOString().slice(0,10)!==dateOfBirth)return NaN;
 let age=today.getUTCFullYear()-birth.getUTCFullYear();
 if(today.getUTCMonth()<birth.getUTCMonth()||(today.getUTCMonth()===birth.getUTCMonth()&&today.getUTCDate()<birth.getUTCDate()))age--;
 return age;
}


