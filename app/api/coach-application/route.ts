import {NextRequest, NextResponse} from 'next/server';
export const runtime = 'nodejs';
const reply = (body: object, status=200) => NextResponse.json(body, {status, headers:{'Cache-Control':'no-store'}});
const fields = [
  ['name','Name',2,100], ['email','Email',3,200], ['phone','Phone',1,40], ['location','Town or area',1,120],
  ['experience','Experience coaching children',20,3000], ['interest','Why STAR',20,2000],
  ['adaptation','Adapting a session',20,2000], ['qualifications','Qualifications and training',2,2000], ['availability','Availability and start date',20,1500],
] as const;
export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if(origin && origin !== request.nextUrl.origin) return reply({error:'Origin not allowed.'},403);
  if(!request.headers.get('content-type')?.includes('application/json')) return reply({error:'Invalid request.'},415);
  if(Number(request.headers.get('content-length') || 0)>40000) return reply({error:'Application too large.'},413);
  let data: Record<string,unknown>;
  try {
    const body = await request.text();
    if(Buffer.byteLength(body)>40000) return reply({error:'Application too large.'},413);
    data = JSON.parse(body);
    if(!data || typeof data !== 'object' || Array.isArray(data)) throw Error();
  } catch {return reply({error:'Invalid application.'},400);}
  if(data.website || data.consent !== true) return reply({error:'Please check your application and confirmation.'},400);
  const values: Record<string,string> = {};
  for(const [key,,min,max] of fields) {
    const value = data[key];
    if(typeof value !== 'string' || value.length>max || value.trim().length<min || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(value)) return reply({error:'Please complete each field within the stated limits.'},400);
    values[key] = value.trim();
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || /[\r\n]/.test(values.name+values.email+values.phone+values.location)) return reply({error:'Please check your contact details.'},400);
  if(process.env.STAR_ENQUIRY_ENABLED !== 'true' || !process.env.RESEND_API_KEY || !process.env.STAR_ENQUIRY_FROM) return reply({error:'Online applications are temporarily unavailable. Please email STAR.'},503);
  const text = ['Application: Football Development Coach','Location: Bridgwater','Contract: Self-employed / freelance','',...fields.map(([key,label])=>label+':\n'+values[key]+'\n'),'Applicant confirmed accuracy and agreed to recruitment use of their details.'].join('\n');
  try {
    const response = await fetch('https://api.resend.com/emails', {method:'POST',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.STAR_ENQUIRY_FROM,to:['coachdmp7@gmail.com'],subject:'STAR application: Football Development Coach — Bridgwater',text,reply_to:values.email})});
    if(!response.ok) return reply({error:'We could not confirm receipt. Please retry or contact STAR.'},502);
    const receipt = await response.json();
    if(typeof receipt?.id !== 'string' || !receipt.id.trim()) return reply({error:'We could not confirm receipt. Please contact STAR.'},502);
    return reply({ok:true});
  } catch {return reply({error:'We could not confirm receipt. Please retry or contact STAR.'},502);}
}
