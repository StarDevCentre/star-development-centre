import type {Metadata} from 'next';
import Link from 'next/link';
import styles from '../star-pro.module.css';
import {Pricing} from '../Pricing';
export const metadata:Metadata={
 title:{absolute:"Coaching Prices & Travel Calculator | STAR Pro"},
 description:"Compare team coaching rates and estimate travel from Taunton using your venue postcode.",
 alternates:{canonical:'/star-pro/pricing'},
};
export default function Page(){
 return <><Pricing/></>
}
