import type {MetadataRoute} from 'next';
import {shareEntries,siteOrigin} from '../lib/siteMetadata';
export default function sitemap():MetadataRoute.Sitemap{return ['', '/coaching', '/pricing', '/contact'].map(path=>({url:siteOrigin+'/star-pro'+path})).concat(shareEntries.filter(p=>p.path!=='/search').map(p=>({url:siteOrigin+p.path})))}
