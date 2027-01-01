import type {Metadata} from 'next';
import Link from 'next/link';
import styles from '../star-pro.module.css';
import {Registration} from '../Registration';
export const metadata:Metadata={
 title:{absolute:"Club Registration | STAR Pro"},
 description:"Apply for STAR Pro coaching and partner access.",
 alternates:{canonical:'/star-pro/register'},robots:{index:false,follow:true},
};
export default function Page(){
 return <><Registration preview={process.env.VERCEL_ENV!=='production'}/></>
}
