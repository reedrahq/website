import { useNavigate } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { filterCountries } from '@/lib/countries';
import { RegionalMap } from './RegionalMap';
import { getRouteApi } from '@tanstack/react-router';
const route=getRouteApi('/countries');
export function CountryDirectory(){
 const {q=''}=route.useSearch(); const navigate=useNavigate({from:'/countries'}); const filtered=filterCountries(q);
 return <div className="container directory-layout"><div className="directory-map"><RegionalMap/><p className="section-note">Research and expansion vision only. Initial focus: Niger &amp; Nigeria.</p></div><div><div className="directory-search"><Search size={17}/><input aria-label="Search countries or currencies" placeholder="Search a country or currency…" value={q} onChange={e=>navigate({to:'.',search:e.target.value?{q:e.target.value}:{},replace:true})}/></div><p className="directory-count">{filtered.length} of 15 research markets</p><div className="directory-cards">{filtered.map(c=><article className="directory-card" key={c.name}><div><span className="flag" role="img" aria-label={`${c.name} flag`}>{c.flag}</span><span className="currency-code">{c.code}</span></div><h3>{c.name}</h3><p>{c.currency}</p><small>{c.focus?'Initial research focus':'Regional expansion vision'}</small></article>)}</div>{filtered.length===0&&<p role="status">No countries match your search.</p>}</div></div>;
}
