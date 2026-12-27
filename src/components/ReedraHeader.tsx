import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logo from '@/assets/reedra-mark-transparent.png.asset.json';
const navigation = [['/', 'Home'], ['/about','About'], ['/ecosystem','Ecosystem'], ['/mission','Our Mission'], ['/countries','Countries'], ['/contact','Contact']] as const;
export function ReedraHeader() {
  const [open,setOpen]=useState(false);
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  return <><a href="#main" className="skip-link">Skip to content</a><header className="site-header"><div className="nav-wrap"><Link to="/" aria-label="REEDRA home" onClick={()=>setOpen(false)}><span className="brand"><img src={logo.url} alt="" /><span>reedra<span className="brand-dot">.</span></span></span></Link><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([to,name])=><Link key={to} to={to} activeOptions={{exact:true}} activeProps={{className:'active'}}>{name}</Link>)}</nav><Link to="/contact" className="button small nav-cta">Join the Waitlist <ArrowUpRight size={15}/></Link><button type="button" data-testid={ready?'menu-ready':'menu-loading'} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" className="menu-toggle" onClick={()=>setOpen(!open)}>{open?<X size={24}/>:<Menu size={24}/>}</button></div>{open&&<nav className="reedra-mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{navigation.map(([to,name])=><Link key={to} to={to} onClick={()=>setOpen(false)}>{name}</Link>)}<Link to="/contact" className="button" onClick={()=>setOpen(false)}>Join the Waitlist <ArrowUpRight size={15}/></Link></nav>}</header></>;
}
