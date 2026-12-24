import {NextResponse} from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CLOSES_AT = Date.parse("2027-01-04T00:00:00Z");
const UPSTREAM = "https://catch-the-presents-christmas.harboursidetrading1.chatgpt.site";
const ACTIONS = new Set(["start","finish","enter"]);
const PROTOCOL = 4;
const headers = {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers});
type Context = {params:Promise<{action:string}>};

function configured(){return Boolean(process.env.STAR_CHRISTMAS_GAME_TOKEN)}
export async function GET(_request:Request,{params}:Context){
  const {action}=await params;
  if(action!=="status")return json({error:"Not found."},404);
  const closed=Date.now()>=CLOSES_AT;
  return json({enabled:configured()&&!closed,closed,closesAt:new Date(CLOSES_AT).toISOString()});
}

export async function POST(request:Request,{params}:Context){
  const {action}=await params;
  if(!ACTIONS.has(action))return json({error:"Not found."},404);
  if(Date.now()>=CLOSES_AT)return json({error:"The Christmas competition has closed."},410);
  const secret=process.env.STAR_CHRISTMAS_GAME_TOKEN;
  if(!secret)return json({error:"The Christmas competition is currently unavailable."},503);
  const origin=request.headers.get("origin");
  if(origin!==new URL(request.url).origin)return json({error:"Request origin not permitted."},403);
  if(!request.headers.get("content-type")?.includes("application/json"))return json({error:"Invalid request."},415);
  if(Number(request.headers.get("content-length"))>24000)return json({error:"Request too large."},413);
  let payload:Record<string,unknown>;
  try{
    const raw=await request.text();
    if(raw.length>24000)return json({error:"Request too large."},413);
    const value:unknown=JSON.parse(raw);
    if(!value||typeof value!=="object"||Array.isArray(value))return json({error:"Invalid request."},400);
    payload=value as Record<string,unknown>;
  }catch{return json({error:"Invalid request."},400)}
  let body:Record<string,unknown>;
  if(action==="start"){
    if(payload.protocol!==PROTOCOL)return json({error:"Reload the game before playing."},409);
    body={protocol:PROTOCOL};
  }else if(action==="finish"){
    if(payload.protocol!==PROTOCOL||typeof payload.roundId!=="string"||!Array.isArray(payload.events)||!Number.isInteger(payload.clientScore))return json({error:"Invalid score submission."},400);
    body={protocol:PROTOCOL,roundId:payload.roundId,events:payload.events,clientScore:payload.clientScore};
  }else{
    if(typeof payload.email!=="string"||payload.adult!==true)return json({error:"Enter a parent or guardian email and confirm consent."},400);
    body={email:payload.email,adult:true,roundId:typeof payload.roundId==="string"?payload.roundId:null};
  }
  try{
    const response=await fetch(UPSTREAM+"/api/"+action,{
      method:"POST",
      headers:{"Content-Type":"application/json","OAI-Sites-Authorization":"Bearer "+secret},
      body:JSON.stringify(body),cache:"no-store",redirect:"error",signal:AbortSignal.timeout(12000)
    });
    const contentType=response.headers.get("content-type");
    if(!contentType?.includes("application/json"))return json({error:"The competition server is temporarily unavailable."},502);
    return json(await response.json(),response.status);
  }catch{
    return json({error:"The competition server is temporarily unavailable. Please try again."},503);
  }
}
