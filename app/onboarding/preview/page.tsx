import {redirect} from 'next/navigation';

export const metadata={title:'Join STAR',robots:{index:false,follow:false}};

// Older Nova links now start live signup rather than a fictional player form.
export default function Page(){
  redirect('/parent-portal?mode=signup#parent-account');
}
