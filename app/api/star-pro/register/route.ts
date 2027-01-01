import {groups,validField,playingFormats} from '../../../star-pro/clubFields';

export async function POST(request:Request){
 const reject=(status=400)=>Response.json({ok:false},{status});
 if(process.env.VERCEL_ENV!=='production'||process.env.STAR_ENQUIRY_ENABLED!=='true'||!process.env.RESEND_API_KEY||!process.env.STAR_ENQUIRY_FROM)return reject(503);
 if(request.headers.get('origin')!==new URL(request.url).origin)return reject(403);
 if(!request.headers.get('content-type')?.includes('application/json'))return reject(415);
 if(Number(request.headers.get('content-length'))>600000)return reject(413);
 try{
   const raw=await request.text();
   if(raw.length>600000)return reject(413);
   const {fields,playingFormat,colour,estimate,badge,id,consent}=JSON.parse(raw);
   if(!fields||consent!==true||!playingFormats.includes(playingFormat)||!/^#[a-f0-9]{6}$/i.test(colour)||typeof estimate!=='string'||estimate.length>350||/[\r\n]/.test(estimate)||typeof id!=='string'||!/^[a-f\d-]{36}$/i.test(id))return reject();
   const lines=['STAR Pro club application · awaiting review'];
   for(const name of groups.flat()){
     const value=fields[name]??'';
     if(typeof value!=='string'||!validField(name,value.trim()))return reject();
     lines.push(name+': '+(value.trim()||'—'));
   }
   lines.push('Colour: '+colour,'Playing format: '+playingFormat,'Estimate supplied by applicant (verify before booking): '+(estimate||'None'),'Authorisation confirmed');
   if(typeof badge!=='string'||(badge&&!/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+=*$/.test(badge)))return reject();
   const response=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'club-'+id},body:JSON.stringify({
     from:process.env.STAR_ENQUIRY_FROM,to:['coachdmp7@gmail.com'],subject:'STAR Pro club application',reply_to:fields['Contact email'].trim(),text:lines.join('\n'),
     attachments:badge?[{filename:'club-badge.png',content:badge.split(',')[1]}]:undefined
   })});
   if(!response.ok||!(await response.json()).id)return reject(502);
   return Response.json({ok:true});
 }catch{return reject(502)}
}