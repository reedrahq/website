import { z } from 'zod';
import { countries } from './countries';
export const interests=['User','Merchant','Developer','Financial institution','Partner','Technology enthusiast'] as const;
export const contactSchema=z.object({
 full_name:z.string().trim().min(2,'Please enter your full name.').max(100),
 email:z.email('Please enter a valid email address.').max(255),
 country:z.string().refine(v=>v==='Other country'||countries.some(c=>c.name===v),'Please select your country.'),
 interest:z.enum(interests),
 message:z.string().trim().max(2000).default(''),
 privacy_consent:z.literal(true,{error:'Please agree to the Privacy Policy.'}),
 trap:z.string().max(200).default(''),
});
