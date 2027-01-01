import {notFound} from 'next/navigation';
import {Sample} from '../Dashboard';
export default function Page(){if(process.env.VERCEL_ENV==='production')notFound();return <Sample/>}
