import { describe,it,expect } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
import { countries,filterCountries } from '@/lib/countries';
const valid={full_name:'Test Visitor',email:'visitor@example.com',country:'Niger',interest:'User',message:'',privacy_consent:true};
describe('REEDRA enquiries',()=>{
 it('requires privacy consent',()=>expect(contactSchema.safeParse({...valid,privacy_consent:false}).success).toBe(false));
 it('requires a listed country or Other country',()=>{expect(contactSchema.safeParse({...valid,country:''}).success).toBe(false);expect(contactSchema.safeParse({...valid,country:'Other country'}).success).toBe(true);});
 it('requires one of the six interest categories',()=>expect(contactSchema.safeParse({...valid,interest:'Unknown'}).success).toBe(false));
 it('accepts an optional empty message',()=>expect(contactSchema.safeParse(valid).success).toBe(true));
});
describe('Regional vision',()=>{
 it('contains fifteen research markets with only Niger and Nigeria as the initial focus',()=>{expect(countries).toHaveLength(15);expect(countries.filter(c=>c.focus).map(c=>c.name)).toEqual(['Niger','Nigeria']);});
 it('searches countries and currency codes',()=>{expect(filterCountries('ngn').map(c=>c.name)).toEqual(['Nigeria']);expect(filterCountries('Niger').map(c=>c.name)).toEqual(['Niger','Nigeria']);expect(filterCountries('no such country')).toEqual([]);});
});
