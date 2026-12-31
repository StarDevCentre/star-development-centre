import type {NextConfig} from 'next';
const privatePaths=['/refer/:path*','/school-club-portal/:path*','/parent-portal/:path*','/player-portal/:path*','/staff/:path*','/onboarding/:path*','/api/:path*','/share/:path*'];
// Keep the static Next.js bootstrap and existing integrations working: this is an
// enforced baseline policy, not a nonce-based script policy.
const securityHeaders=[
  {key:'Content-Security-Policy',value:"base-uri 'self'; object-src 'none'; frame-ancestors 'self'"},
  {key:'X-Frame-Options',value:'SAMEORIGIN'},
  {key:'X-Content-Type-Options',value:'nosniff'},
  {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
  {key:'Permissions-Policy',value:'camera=(self), microphone=(self), geolocation=(self), usb=()'},
];
const config:NextConfig={
  images:{
    formats:['image/avif','image/webp'],
    imageSizes:[16,32,48,64,96,128,160,192,256,320,384,480,576],
  },
  async redirects(){return [
    {source:'/programmes',destination:'/find-your-programme',permanent:true},
    {source:'/programmes/sparks-bridgwater',destination:'/programmes/sparks',permanent:true},
    {source:'/book',destination:'/register',permanent:true},{source:'/:path*',has:[{type:'host',value:'www.starfootball.uk'}],destination:'https://starfootball.uk/:path*',permanent:true}]},
  async headers(){
    const sources=process.env.VERCEL_ENV&&process.env.VERCEL_ENV!=='production'?['/:path*']:privatePaths;
    return [
      {source:'/:path*',headers:securityHeaders},
      {source:'/fonts/:path*',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},
      ...sources.map(source=>({source,headers:[{key:'X-Robots-Tag',value:'noindex, nofollow, noarchive'}]})),
    ];
  },
};
export default config;


