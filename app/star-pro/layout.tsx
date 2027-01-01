import {Navigation} from './Navigation';
import {PlanProvider} from './Pricing';
import {Motion} from './Motion';
import type {ReactNode} from 'react';
import s from './star-pro.module.css';
export default function StarProLayout({children}:{children:ReactNode}){
 return <Motion><PlanProvider><Navigation/><div className={s.content}>{children}</div><Navigation footer/></PlanProvider></Motion>
}