import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
export const submitContact=createServerFn({method:'POST'}).inputValidator(contactSchema).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {notifyOwner}=await import('@lovable.dev/email-js');
 const id=crypto.randomUUID();
 const {trap,...submission}=data;
 const {error}=await supabaseAdmin.from('contact_submissions').insert({id,...submission});
 if(error){console.error('Contact submission could not be saved',error.code);return {ok:false,message:'Your enquiry could not be saved. Please try again.'};}
 if(!trap){const result=await notifyOwner({subject:'New REEDRA journey enquiry',text:`Name: ${data.full_name}\nEmail: ${data.email}\nCountry: ${data.country}\nInterest: ${data.interest}\n\n${data.message}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`reedra-contact-${id}`});console.log('owner notification',JSON.stringify(result));}
 return {ok:true,message:"Thank you for joining the Reedra journey. Your enquiry has been received."};
});
