import { CommunitySection } from "@/components/CommunitySection";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactForm } from "@/components/ContactForm";
import { RegionalMap } from "@/components/RegionalMap";
import { CountryDirectory } from "@/components/CountryDirectory";
import { Networks } from "@/components/Networks";
export const Route=createFileRoute("/contact")({head:()=>({meta:[{"title": "Join the journey | REEDRA"}, {"name": "description", "content": "Join REEDRA’s waitlist, express merchant interest or make a partnership enquiry. Help shape a more connected financial ecosystem."}, {"property": "og:title", "content": "Join the journey | REEDRA"}, {"property": "og:description", "content": "Join REEDRA’s waitlist, express merchant interest or make a partnership enquiry. Help shape a more connected financial ecosystem."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}]}),component:Page});
function Page(){return <main id="main"><section className={"page-heading"}><div className={"container"}><span className={"eyebrow"}>{"CONTACT & COMMUNITY"}</span><h1 >{"The future is better, together."}</h1><p >{"Join the waitlist, share your merchant perspective or start a partnership conversation. Tell us how you'd like to be part of the Reedra journey."}</p></div></section><CommunitySection withForm /></main>;}
