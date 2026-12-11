import {redirect} from 'next/navigation';

export const metadata={title:'Begin your STAR journey',robots:{index:false,follow:false}};

// Keep shared intro links on the real account and saved player-profile journey.
export default function Page(){
  redirect('/parent-portal?mode=signup#parent-account');
}
