import {gunzipSync} from 'node:zlib';
import local from './grid125';
import regional from './grid500';
import national from './grid2000';

// Contains Ordnance Survey data © Crown copyright and database right 2026.
// OS Open Roads links weighted by road class from the nearest junction to TA1 5LB.
// Grid origins in OSGB grid cells. Zero indicates no connected sample.
const grids = [
  {step:125,x:2290,y:714,width:561,data:local},
  {step:500,x:402,y:70,width:481,data:regional},
  {step:2000,x:56,y:5,width:272,data:national},
].map(g=>({...g,data:gunzipSync(Buffer.from(g.data,'base64'))}));

function roadMiles(east:number,north:number){
  for(const {step,x,y,width,data} of grids){
    const a=east/step-x,b=north/step-y;
    const height=data.length/(2*width);
    if(a<0||b<0||a>=width||b>=height)continue;
    let nearest=step===2000?1.5:4, miles=0;
    for(let i=Math.max(0,Math.floor(a)-4);i<Math.min(width,a+4);i++){
      for(let j=Math.max(0,Math.floor(b)-4);j<Math.min(height,b+4);j++){
        const value=data.readUInt16LE((j*width+i)*2);
        const gap=Math.hypot(i+.5-a,j+.5-b);
        if(value&&gap<nearest){nearest=gap;miles=value/10}
      }
    }
    if(miles)return miles;
  }
  return null;
}

export async function GET(request:Request){
  const code=new URL(request.url).searchParams.get('postcode')?.toUpperCase().replace(/\s/g,'');
  const invalid=()=>Response.json({error:'Check the full venue postcode.'},{status:400});
  if(!code||!/^([A-Z]{1,2}\d[A-Z\d]?|GIR)\d[A-Z]{2}$/.test(code))return invalid();
  if(code==='TA15LB')return Response.json({miles:0});
  try{
    const res=await fetch('https://api.postcodes.io/postcodes/'+code,{signal:AbortSignal.timeout(6500)});
    if(res.status===404)return invalid();
    if(!res.ok)throw new Error();
    const {result}=await res.json();
    const miles=result&&result.country!=='Northern Ireland'&&Number.isFinite(result.eastings)&&Number.isFinite(result.northings)
      ?roadMiles(result.eastings,result.northings):null;
    if(miles===null)return Response.json({error:'No mainland road estimate available. Contact STAR for travel pricing.'},{status:422});
    return Response.json({miles},{headers:{'Cache-Control':'public, max-age=86400'}});
  }catch{
    return Response.json({error:'Postcode lookup is unavailable. Please try again.'},{status:503});
  }
}