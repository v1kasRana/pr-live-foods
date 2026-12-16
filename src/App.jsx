import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Leaf, MapPin, Menu as MenuIcon, Phone, X, Mail, Instagram, Facebook, Youtube, Twitter, Utensils, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { categories, categoryImages, contact, fallbackImages, foodImages } from "./data";

const logo = "/assets/logo.webp";
const banner = "/assets/banner.png";

gsap.registerPlugin(ScrollTrigger);

function useMotion() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let rafId;
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    return () => { cancelAnimationFrame(rafId); lenis.destroy(); };
  }, []);
}

function useReveal(deps = []) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: .85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { y: 26, opacity: 0 }, {
          y: 0, opacity: 1, duration: .7, stagger: .1, ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 86%", once: true }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, deps);
  return ref;
}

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

function ButtonLink({ to="/menu", children="Explore menu", light=false }) {
  return <Link className={light ? "button button-light" : "button"} to={to}>{children}<ArrowUpRight size={17}/></Link>;
}

function SectionHeading({ eyebrow, title, text, link }) {
  return <div className="section-heading" data-reveal><div><span className="eyebrow"><i/>{eyebrow}</span><h2>{title}</h2></div><div className="heading-side"><p>{text}</p>{link && <Link to={link.to} className="text-link">{link.label}<ArrowUpRight size={16}/></Link>}</div></div>;
}

function FoodFlipCard({ name, index, category }) {
  const image = foodImages[name] || categoryImages[category] || fallbackImages[index % fallbackImages.length];
  return <article className="flip-card" tabIndex="0" aria-label={`${name}. Hover or focus to see details.`}>
    <div className="flip-inner">
      <div className="flip-front">
        <img src={image} alt={name} loading="lazy"/>
        <span className="card-index">0{(index % 9) + 1}</span>
        <div className="flip-title"><span>PR LIVE FAVOURITE</span><h3>{name}</h3><small>Hover to discover <ArrowUpRight size={13}/></small></div>
      </div>
      <div className="flip-back">
        <span className="eyebrow"><i/> MADE FOR YOUR CRAVINGS</span><h3>{name}</h3>
        <p>A familiar favourite from the PR Live Foods menu. Explore the full menu for more snacks, meals and refreshing beverages.</p>
        <Link to="/menu" className="round-arrow" aria-label={`Explore ${name}`}><ArrowUpRight/></Link>
      </div>
    </div>
  </article>;
}

function Home() {
  const ref = useReveal();
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 34, opacity: 0, duration: .9, stagger: .13, ease: "power3.out", delay: .15 });
      gsap.from(".hero-visual", { scale: .94, opacity: 0, duration: 1.2, ease: "power3.out", delay: .2 });
      gsap.to(".hero-food", { y: -18, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".hero-sticker", { rotate: 360, duration: 24, repeat: -1, ease: "none" });
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.utils.toArray(".story-image img, .food-grid .flip-front img, .callout-image img").forEach((image, index) => {
          gsap.fromTo(image, {
            transformPerspective: 1000,
            rotationX: index % 2 ? 9 : -9,
            rotationY: index % 2 ? -12 : 12,
            z: -70,
            scale: .9
          }, {
            rotationX: 0,
            rotationY: 0,
            z: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: image, start: "top 92%", end: "center 55%", scrub: .7 }
          });
        });
        gsap.utils.toArray(".story-copy .button, .callout-copy .button").forEach((button) => {
          gsap.fromTo(button, {
            transformPerspective: 800,
            rotationX: -14,
            y: 24,
            z: -45,
            opacity: 0
          }, {
            rotationX: 0,
            y: 0,
            z: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: button, start: "top 92%", end: "top 68%", scrub: .6 }
          });
        });
      }
    });
    return () => ctx.revert();
  }, []);
  const favourites = ["Samosa", "Cholle Kulche", "Pav Bhaji", "Lassi"];
  return <main ref={ref}>
    <section className="hero hero-christmas">
      <div className="hero-grain"/>
      <div className="christmas-snow" aria-hidden="true"/>
      <div className="hero-copy">
        <span className="eyebrow eyebrow-light"><i/> GOOD FOOD, GOOD MOOD</span>
        <h1>A little taste<br/>of <em>happiness.</em></h1>
        <p>From much-loved Indian snacks to hearty meals and refreshing sips — find your next favourite at PR Live Foods.</p>
        <div className="hero-actions"><ButtonLink>Explore our menu</ButtonLink><a href="#story" className="hero-scroll"><span><ArrowDown size={16}/></span> Discover our story</a></div>
        <div className="hero-note"><span className="note-dot"/> Serving Greater Noida since 2019</div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo-wrap"><img className="hero-food" src={foodImages.Samosa} alt="Golden Indian samosas served fresh"/></div>
        <div className="hero-sticker"><span>MADE WITH</span><b>LOVE</b><span>AND FLAVOUR</span></div>
        <div className="hero-caption"><span>01 / 04</span><b>Everyday Indian favourites</b></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span>GREATER NOIDA · INDIA</span></div>
    </section>

    <section className="marquee" aria-label="PR Live Foods"><div className="marquee-track">{Array.from({length:4}).map((_,i)=><span key={i}>FRESHLY MADE <b>✳</b> FULL OF FLAVOUR <b>✳</b> MADE FOR SHARING <b>✳</b></span>)}</div></section>

    <section className="story section-pad" id="story">
      <div className="story-image" data-reveal><img src={fallbackImages[0]} alt="A table of colourful Indian food"/><span className="image-tag">A FEAST OF EVERYDAY FAVOURITES</span></div>
      <div className="story-copy" data-reveal><span className="eyebrow"><i/> OUR STORY</span><h2>Good food has<br/>a way of bringing<br/><em>us together.</em></h2><p>PR Live Foods began in Greater Noida in 2019 with a love for Indian food and the joy it brings to everyday moments. Our menu brings together familiar snacks, satisfying meals and refreshing beverages.</p><p>Whether it's a quick bite or a meal to slow down for, there's something to look forward to.</p><ButtonLink to="/about">Get to know us</ButtonLink><div className="since"><b>2019</b><span>Our journey<br/>in Greater Noida</span></div></div>
    </section>

    <section className="favourites section-pad">
      <SectionHeading eyebrow="A FEW CROWD FAVOURITES" title={<>Made to make<br/><em>you smile.</em></>} text="A little something for every craving. Flip a card to discover more, then explore the complete menu." link={{to:"/menu",label:"View full menu"}}/>
      <div className="food-grid" data-stagger>{favourites.map((n,i)=><FoodFlipCard key={n} name={n} index={i}/>)}</div>
    </section>

    <section className="menu-callout">
      <div className="callout-image"><img src={fallbackImages[2]} alt="Indian meal spread"/></div>
      <div className="callout-copy" data-reveal><span className="eyebrow eyebrow-light"><i/> YOUR NEXT DELICIOUS STOP</span><h2>Come hungry.<br/><em>Leave happy.</em></h2><p>Snacks, tandoori combinations, rice meals, meal combos and beverages — there's plenty to explore.</p><ButtonLink light>See what's cooking</ButtonLink></div>
    </section>

    <section className="categories-section section-pad">
      <SectionHeading eyebrow="EXPLORE THE MENU" title={<>Something for<br/><em>every appetite.</em></>} text="Find the kind of comfort you're craving, from all-day snacks to filling meal combos."/>
      <div className="category-list" data-stagger>{categories.map((cat,i)=><Link to={`/menu#${cat.slug}`} className="category-row" key={cat.slug}><span className="category-no">0{i+1}</span><h3>{cat.name}</h3><span className="category-count">{cat.items.length} items</span><span className="category-arrow"><ArrowUpRight/></span></Link>)}</div>
    </section>

    <section className="quote-section"><span className="quote-mark">“</span><p>Good food. Good health.<br/><em>Good times, together.</em></p><span className="eyebrow eyebrow-light">THE PR LIVE FOODS WAY</span></section>
  </main>;
}

function PageHero({ eyebrow, title, text, image, imageAlt }) {
  return <section className="page-hero">
    <div className="christmas-snow" aria-hidden="true"/>
    <div className="page-hero-copy"><span className="eyebrow"><i/>{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
    <div className="page-hero-visual"><img src={image} alt={imageAlt}/><span className="page-hero-sticker">MADE WITH <b>LOVE</b> AND FLAVOUR</span></div>
  </section>;
}

function About() {
  const ref = useReveal();
  return <main ref={ref}>
    <PageHero eyebrow="A LITTLE ABOUT US" title={<>Rooted in flavour.<br/><em>Made for moments.</em></>} text="A local food destination in Greater Noida, bringing together Indian favourites since 2019." image={foodImages["Garlic Naan with Chole"]} imageAlt="Garlic naan with chole"/>
    <section className="about-feature section-pad"><div className="about-feature-image" data-reveal><img src={categoryImages.tandoori} alt="Indian food served at a table"/></div><div className="about-feature-copy" data-reveal><span className="eyebrow"><i/> THE PR LIVE FOODS STORY</span><h2>Food tastes better<br/>when it feels like<br/><em>your kind of place.</em></h2><p>PR Live Foods started in Greater Noida in 2019. Since then, the menu has brought together much-loved Indian snacks, tandoori combinations, rice meals and beverages.</p><p>We believe in delighting customers with new additions and familiar flavours — making it easy to find something for a quick break, a hearty meal or a refreshing treat.</p><div className="stat-row"><div><b>2019</b><span>Started in<br/>Greater Noida</span></div><div><b>6</b><span>Menu<br/>categories</span></div><div><b>24×7*</b><span>Listed opening<br/>hours</span></div></div></div></section>
    <section className="values-section section-pad"><SectionHeading eyebrow="WHAT'S ON THE TABLE" title={<>A menu with<br/><em>many moods.</em></>} text="From quick snacks to satisfying combinations, there's more than one way to enjoy a meal at PR Live Foods."/><div className="value-grid" data-stagger><div><Leaf/><h3>Everyday favourites</h3><p>Indian snacks and familiar flavours for the cravings you know.</p></div><div><Utensils/><h3>Comforting meals</h3><p>Rice combinations, naan favourites and meal combos to fill you up.</p></div><div><Sparkles/><h3>Something refreshing</h3><p>Coffee, tea, lassi and shakes to round out your food moment.</p></div></div></section>
    <div className="about-cta"><h2>Ready for your<br/><em>next favourite?</em></h2><ButtonLink>Explore the menu</ButtonLink></div>
  </main>;
}

function MenuPage() {
  const [active, setActive] = useState("all");
  const ref = useReveal([active]);
  const visible = active === "all" ? categories : categories.filter(c => c.slug === active);
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const match = categories.find(c => c.slug === id);
      if (match) setActive(id);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"}), 120);
    }
  }, []);
  return <main ref={ref}>
    <PageHero eyebrow="THE FOOD MENU" title={<>Find your<br/><em>kind of delicious.</em></>} text="Explore the PR Live Foods menu — from all-day snacks and tandoori combos to rice meals, beverages and add-ons." image={banner} imageAlt="A selection of Indian dishes, snacks and beverages"/>
    <section className="menu-page section-pad">
      <div className="menu-filter" role="tablist" aria-label="Filter menu categories">
        <button className={active==="all"?"active":""} onClick={()=>setActive("all")}>All menu</button>
        {categories.map(c=><button key={c.slug} className={active===c.slug?"active":""} onClick={()=>setActive(c.slug)}>{c.name}</button>)}
      </div>
      {visible.map((cat,ci)=><section className="menu-category" id={cat.slug} key={cat.slug}>
        <div className="menu-category-heading"><div><span className="eyebrow"><i/> 0{categories.indexOf(cat)+1} / MENU CATEGORY</span><h2>{cat.name}</h2><p>{cat.intro}</p></div><span className="item-count">{cat.items.length} MENU ITEMS</span></div>
        <div className="menu-items" data-stagger>{cat.items.map((name,i)=><FoodFlipCard key={name} name={name} index={i+ci} category={cat.slug}/>)}</div>
      </section>)}
      <p className="menu-note">Menu items are transcribed from the existing PR Live Foods website. Prices and availability were not published in the source menu; please contact the restaurant to confirm current details.</p>
    </section>
  </main>;
}

function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({name:"",email:"",phone:"",message:""});
  const [sent,setSent] = useState(false);
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <main ref={ref}>
    <PageHero eyebrow="SAY HELLO" title={<>Let's make<br/><em>something delicious.</em></>} text="Questions about the menu or want to get in touch? We'd love to hear from you." image={foodImages.Coffee} imageAlt="Freshly brewed coffee"/>
    <section className="contact-layout section-pad">
      <div className="contact-details" data-reveal><span className="eyebrow"><i/> CONTACT DETAILS</span><h2>We're just<br/>a call away.</h2><div className="contact-block"><Phone/><div><small>CALL US</small><a href={`tel:${contact.phones[0]}`}>+91 {contact.phones[0]}</a><a href={`tel:${contact.phones[1]}`}>+91 {contact.phones[1]}</a></div></div><div className="contact-block"><Mail/><div><small>EMAIL US</small><a href={`mailto:${contact.email}`}>{contact.email}</a></div></div><div className="contact-block"><Clock3/><div><small>OPENING HOURS</small><p>24×7 open*</p></div></div><div className="contact-block"><MapPin/><div><small>VISIT US</small>{contact.addresses.map(a=><p key={a}>{a}</p>)}</div></div><p className="fine-print">*Opening hours are shown as listed on the existing website. Please call to confirm before visiting.</p></div>
      <form className="contact-form" onSubmit={submit} data-reveal><span className="eyebrow"><i/> SEND A MESSAGE</span><h3>What's on your mind?</h3><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name"/></label><div className="form-row"><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="Your number"/></label></div><label>Your message<textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="Tell us how we can help..."/></label><button className="button" type="submit">Send enquiry <ArrowUpRight size={17}/></button>{sent && <p className="form-note">Your email app should open with the enquiry ready to send.</p>}<p className="fine-print">This form opens your default email application. It does not submit data to a server.</p></form>
    </section>
    <section className="map-panel"><div><span className="eyebrow"><i/> FIND PR LIVE FOODS</span><h2>Come by and<br/><em>say hello.</em></h2><p>Two addresses are listed on the existing website. Call ahead to confirm the right location for your visit.</p></div><a className="map-card" href="https://www.google.com/maps/search/?api=1&query=Plot+No+2+Sector+17A+Yamuna+Expressway" target="_blank" rel="noreferrer"><MapPin size={28}/><b>Plot No. 2, Sector 17/A</b><span>Yamuna Expressway</span><span className="map-link">Open in Google Maps <ArrowUpRight size={15}/></span></a></section>
  </main>;
}

export default function App() {
  useMotion();
  const location = useLocation();
  useEffect(() => { window.scrollTo(0,0); }, [location.pathname]);
  return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/menu" element={<MenuPage/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes><Footer/><a className="floating-call" href={`tel:${contact.phones[0]}`} aria-label="Call PR Live Foods"><Phone size={19}/></a></>;
}
