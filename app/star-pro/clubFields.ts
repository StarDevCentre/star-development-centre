export const groups=[
 ['Club name','Club address'],
 ['Your name','Club role','Contact email','Contact phone','Billing contact','Billing email','Billing address','Safeguarding officer','Safeguarding email','Safeguarding phone'],
 ['Team name','Age group','Competitive level','League or competition','Head coach','Additional staff','Squad size','Training venue','Training postcode','Training days and times','Development priorities']
];
export const optional=['Additional staff','League or competition'];
export const shapes=['2-2','2-3-1','3-3-2','4-2-3-1','4-3-3','4-4-2','Other / flexible'];
export function validField(name:string,value:string){
 if(!value.trim())return optional.includes(name);
 if(value.length>240||/[\x00-\x1f]/.test(value))return false;
 if(name.includes('email'))return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
 if(name.includes('phone'))return /^[+()\d .-]{7,25}$/.test(value)&&value.replace(/\D/g,'').length>=7;
 if(name==='Training postcode')return /^[a-z]{1,2}\d[\da-z]?\s?\d[a-z]{2}$/i.test(value);
 if(name==='Squad size')return /^[1-9]\d{0,2}$/.test(value);
 return true;
}