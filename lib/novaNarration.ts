import type {Intake} from './playerOnboarding';
import type {JourneyStep} from './starSignupJourney';

// Only authored prompts are recorded. Names, answers and private information
// never go to a speech service or into the public audio catalogue.
export function novaClipKey(text:string){let hash=2166136261;for(let i=0;i<text.length;i++){hash^=text.charCodeAt(i);hash=Math.imul(hash,16777619);}return (hash>>>0).toString(16).padStart(8,'0');}
export function journeyNarration(step:JourneyStep,p:Intake){
 let question=step.question;
 const her=p.details.journey_respondent==='Parent answering';
 const replacements:Record<string,string>={last_name:'And her surname?',preferred_name:'What does she like to be called?',relationship:'What’s your relationship to her?',support:'What would help her feel comfortable and included?',handover:'It’s time to meet the player.', 'player-welcome':her?'Let’s talk about her football.':'Hi! This part is all about you.'};
 question=replacements[step.id]||question;
 return [question,step.copy].filter(Boolean).join(' ');
}
export const accountNarration=[
 'Hi, I’m Nova. Welcome to STAR! I’ll help you and your daughter take your first step together. We’ll start with you. What’s your name?',
 'Which email should we use for your parent account? Use your own email address. We’ll send you a confirmation link before you continue.',
 'Let’s choose a password for your account. Use at least twelve characters. A few memorable words work well.',
 'One final check before we create your account. Please confirm you’re her parent or legal guardian, and aged eighteen or over. Creating an account doesn’t reserve a place or commit you to payment.'
];
export const tourStops=[
 {tab:'home',title:'This is your football home.',copy:'This is the real Home screen. Your card, next session and coach updates live here. Scroll around and have a look.',target:'.ps-home-grid',focus:'Your card and next steps'},
 {tab:'training',title:'Let’s open your training.',copy:'Here’s the real Training screen. Your coach’s practice plan and challenges appear here. If it’s empty just now, your coach will add them after you meet.',target:'.ps-training-view',focus:'Your weekly practice plan'},
 {tab:'trophies',title:'Your moments belong here.',copy:'This is your actual trophy cabinet. Badges appear when you earn them. Nothing is awarded just for taking this tour.',target:'.ps-title-paper',focus:'Your trophy cabinet'},
 {tab:'messages',title:'Your inbox. Your voice.',copy:'This is where you can ask your coach football questions. Scroll down to find Ask for Help if something is worrying you. The next step shows you exactly where it is.',target:'.ps-messages',focus:'Your coach inbox'},
 {tab:'messages',title:'You can always ask for help.',copy:'Here’s Ask for Help, at the bottom of Home and Inbox. You can send STAR a private concern and choose whether to ask for your parent to be contacted. You don’t need to send anything during this tour.',target:'.ps-help-entry',focus:'Ask for Help'}
] as const;
