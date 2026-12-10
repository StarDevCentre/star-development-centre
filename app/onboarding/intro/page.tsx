import {StarIntroPreview} from '../../../components/StarIntroPreview';
export const metadata={title:'STAR introduction',robots:{index:false,follow:false}};
export default async function Page({searchParams}:{searchParams:Promise<{view?:string}>}){
  const {view}=await searchParams;
  if(view==='phone')return <section style={{position:'fixed',inset:0,zIndex:9999,background:'#101d35',display:'flex',flexDirection:'column',alignItems:'center',gap:12,padding:'18px 12px',overflow:'auto'}}><a href="/onboarding/intro" style={{color:'white',fontSize:13}}>← Full-screen intro</a><iframe title="STAR intro — phone preview" src="/onboarding/intro" style={{width:390,maxWidth:'100%',height:'min(844px, calc(100dvh - 90px))',minHeight:450,border:'6px solid #33415b',borderRadius:22,background:'#030a17'}}/></section>;
  return <StarIntroPreview/>;
}
