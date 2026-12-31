import {publicPages} from './siteMetadata';
import {hubArticles} from './footballHub';
import {development,flyers,prestige,programmes,programmeForAge} from './siteData';
import {groupSessions, programmeDetails, sparksGroups, sparksHref} from './programmeOptions';
import help from './content/site-help.json';
import pageText from './content/site-page-text.json';

export const directoryCategories = ['Pages', 'Programmes', 'Football guides', 'Help & accounts'] as const;
export type DirectoryCategory = typeof directoryCategories[number];
export type DirectoryEntry = {href:string; title:string; description:string; category:DirectoryCategory; keywords?:string; body?:string};

// Deliberate public allowlist: never discover routes, query family records or import portal content.
export const siteDirectory:DirectoryEntry[] = [
  ...publicPages.map(p=>({href:p.path,title:p.title,description:p.description,category:'Pages' as const,keywords:p.path===prestige.path?'Taunton Bridgwater Wellington elite one-to-one individual academy trial preparation weekly 90 minutes 24 weeks':undefined,body:(pageText as Record<string,string>)[p.path]})),
  ...programmes.map(p=>{
    const d=programmeDetails[p.slug];
    const href=p.slug==='sparks'?'/programmes/sparks'
      :p.slug==='development'?development.path
      :p.slug==='flyers'?flyers.path+'#fees'
      :p.slug==='prestige'?prestige.path+'#fees'
      :p.slug==='one-to-one'?'/programmes/one-to-one'
      :'/find-your-programme#'+p.slug;
    const title=p.slug==='flyers'?'STAR Flyers fees and enrolment':p.slug==='prestige'?'Prestige fees and enrolment':p.title;
    const summary=p.slug==='flyers'?'Compare the upfront price and three instalments for 16 one-to-one sessions. Ask about start dates and availability.'
      :p.slug==='prestige'?'Compare payment options for 24 weeks of individual coaching, including three or six instalments.':p.summary;
    return {href,title,description:p.age+' · '+summary,category:'Programmes' as const,
      keywords:(p.slug==='one-to-one'?'individual private ad hoc 1 to 1 1-1 1:1':p.slug==='season-support'?'match observation club visit':p.slug)+' age '+Array.from({length:14},(_,i)=>i+5).filter(age=>programmeForAge(p.slug,age)).join(' '),
      body:[p.detail,...(d?[d.intro,d.fit,...d.includes,d.duration,d.format,d.schedule,d.note]:[])].join(' ')};
  }),
  ...groupSessions.map(g=>{
    const spark=sparksGroups.find(group=>group.id===g.id);
    return {
      href:spark?sparksHref(spark.venue.id,g.minAge):development.path+'#'+g.id,
      title:g.title+(spark?' '+spark.venue.town:'')+' · ages '+g.minAge+'–'+g.maxAge,
      description:g.schedule+' · '+(spark?60:development.minutes)+' minutes. '+g.focus,
      category:'Programmes' as const,
      keywords:(spark?'':'tactics board pass carry support ')+'group timetable schedule after school age '+Array.from({length:g.maxAge-g.minAge+1},(_,i)=>g.minAge+i).join(' ')
    };
  }),
  {href:'/programmes/one-to-one#session-builder',title:'Performance Lab session builder',description:'Choose a position and a skill to explore a 60-minute one-to-one session.',category:'Programmes',keywords:'first touch passing 1v1 winger midfielder striker defender'},
  {href:flyers.path+'#flight-plan',title:'STAR Flyers flight plan and printable practice games',description:'For ages 7–10. Follow the ball, try a skill and take home a four-game practice sheet.',category:'Programmes',keywords:'STAR Flyers dribbling passing finishing first touch practice flight plan PDF'},
  {href:prestige.path+'#session',title:'Prestige sample session',description:'See how a 90-minute individual session builds from a first touch to a decision under pressure.',category:'Programmes',keywords:'midfielder elite training example'},
  {href:prestige.path+'#progress',title:'Prestige monthly progress report',description:'See an example of a player’s development goal, match feedback and next challenge.',category:'Programmes',keywords:'sample review individual development plan'},
  {href:prestige.path+'#positions',title:'Prestige position guide',description:'Choose your position and explore a match decision with feedback from a coach.',category:'Programmes',keywords:'striker winger midfielder centre-back full-back positional football'},
  {href:'/#parent-support',title:'For parents: support and common questions',description:'Coaching feedback, confidence, balancing football with school and preparing for a first session.',category:'Help & accounts',keywords:'mum dad family FAQ questions school nervous beginner venue kit'},
  {href:'/#home-members-pack',title:'The STAR members’ pack',description:'Training top, bag, bottle and practical extras. Flyers and Prestige on joining; One to One Coaching after five sessions.',category:'Help & accounts',keywords:'kit shirt socks bands stickers notebook gifts uniform'},
  {href:'/inclusion',title:'Autism friendly coaching and individual support',description:'Talk to STAR about autism, ADHD, sensory needs, communication preferences and what helps her learn.',category:'Help & accounts',keywords:'neurodivergent neurodiversity autistic inclusive inclusion additional needs SEN SEND'},
  {href:'/find-your-programme',title:'Programme prices and payment options',description:'Choose her age and goals to see matching programmes, prices and payment options.',category:'Help & accounts',keywords:'coaching cost fees pricing affordable pay payments instalments'},
  {href:'/register',title:'Free assessment and getting started',description:'Create a parent account, complete her player profile and request a free 30-minute assessment and introduction. STAR confirms the arrangements.',category:'Help & accounts',keywords:'join signup sign up register first session introduction assessment'},
  {href:'/parent-portal',title:'Parent Portal login',description:'Sign in to your family account for sessions, development updates and the private Parent Learning Hub.',category:'Help & accounts',keywords:'parent sign in account password learning hub reports gallery consent'},
  {href:'/player-portal',title:'Player Space login',description:'Sign in to your Player Space for coach-assigned practice, personal goals and achievements.',category:'Help & accounts',keywords:'player portal sign in account trophies badges training practice'},
  {href:'/staff',title:'Staff Portal login',description:'Sign in to the staff area. Access is for authorised STAR coaches and staff.',category:'Help & accounts',keywords:'coach staff sign in login'},
  ...help.map(p=>({...p,category:'Help & accounts' as const})),
  ...hubArticles.map(a=>({href:'/articles/'+a.slug,title:a.title,description:a.summary,category:'Football guides' as const,keywords:a.category,
    body:[a.intro,...a.sections.flatMap(s=>[s.title,...s.paragraphs]),a.practice,...a.takeaways].join(' ')}))
];

