import React, { Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Menu as MenuIcon, Phone, Twitter, X, Youtube } from "lucide-react";
import { contact } from "../data";

const logo = "/assets/logo.webp";

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return <>
    <div className="topline">
      <div className="topline-contact">
        <a href={`tel:${contact.phones[0]}`}><Phone size={13} aria-hidden="true"/>+91 {contact.phones[0]}</a>
        <a href={`tel:${contact.phones[1]}`}><Phone size={13} aria-hidden="true"/>+91 {contact.phones[1]}</a>
        <span className="topline-location"><MapPin size={13} aria-hidden="true"/>Plot No. 2, Sec. 17/A, Yamuna Expressway</span>
        <a className="topline-email" href={`mailto:${contact.email}`}><Mail size={13} aria-hidden="true"/>{contact.email}</a>
      </div>
      <div className="topline-social" role="group" aria-label="Social media">
        <Instagram size={15} role="img" aria-label="Instagram"/>
        <Facebook size={15} role="img" aria-label="Facebook"/>
        <Youtube size={15} role="img" aria-label="YouTube"/>
        <Twitter size={15} role="img" aria-label="Twitter"/>
      </div>
    </div>
    <header className="header">
      <Link to="/" className="brand" aria-label="PR Live Foods home"><img className="brand-logo" src={logo} alt="PR Live Foods"/></Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <MenuIcon/>}</button>
      <nav className={open ? "nav nav-open" : "nav"}>
        <NavLink to="/">Home</NavLink><NavLink to="/about">Our Story</NavLink><NavLink to="/menu">Menu</NavLink><NavLink to="/contact">Contact</NavLink>
        <Link to="/menu" className="nav-cta">Explore menu <ArrowUpRight size={15}/></Link>
      </nav>
    </header>
  </>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand-column">
        <Link to="/" className="brand brand-light"><img className="brand-logo brand-logo-footer" src={logo} alt="PR Live Foods"/><span className="brand-tagline">FRESHLY MADE · FULL OF FLAVOUR</span></Link>
        <p className="footer-copy">Everyday Indian favourites, comforting meals and refreshing sips — made for good moments.</p>
        <Link to="/menu" className="footer-cta">Explore our menu <ArrowUpRight size={16}/></Link>
      </div>
      <nav className="footer-column" aria-label="Footer navigation">
        <h4>Explore</h4><Link to="/about">Our story</Link><Link to="/menu">Food menu</Link><Link to="/contact">Contact us</Link>
      </nav>
      <div className="footer-column">
        <h4>Get in touch</h4>
        {contact.phones.map(phone => <a className="footer-contact-item" href={`tel:${phone}`} key={phone}><Phone size={16} aria-hidden="true"/><span><small>Call us</small>+91 {phone}</span></a>)}
        <a className="footer-contact-item" href={`mailto:${contact.email}`}><Mail size={16} aria-hidden="true"/><span><small>Email</small>{contact.email}</span></a>
      </div>
      <div className="footer-column">
        <h4>Find us</h4>
        {contact.addresses.map(address => <p className="footer-address" key={address}><MapPin size={16} aria-hidden="true"/><span>{address}</span></p>)}
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} PR Live Foods. All rights reserved.</span><span>Made with care for the love of good food.</span></div>
  </footer>;
}

export default function MainLayout() {
  return <>
    <Header/>
    <Suspense fallback={<main className="page-loading" role="status">Loading page…</main>}>
      <Outlet/>
    </Suspense>
    <Footer/>
    <a className="floating-call" href={`tel:${contact.phones[0]}`} aria-label="Call PR Live Foods"><Phone size={19}/></a>
  </>;
}
