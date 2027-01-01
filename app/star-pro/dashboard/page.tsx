import {ClubPortal} from './Dashboard';
export default function Page(){return <ClubPortal preview={process.env.VERCEL_ENV!=='production'}/>}
