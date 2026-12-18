import React, { lazy, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { categories, fallbackImages, foodImages } from "./data";
import { ButtonLink, FoodFlipCard, SectionHeading, useReveal } from "./components";
import MainLayout from "./layouts/MainLayout";
import { loadMotion } from "./loadMotion";

const About = lazy(() => import("./pages/About.jsx"));
const MenuPage = lazy(() => import("./pages/MenuPage.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));

function useMotion() {
  useEffect(() => {
    let rafId;
    let lenis;
    let cancelled = false;
    loadMotion().then(({ gsap, ScrollTrigger, Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.lagSmoothing(0);
    });
    return () => {
      cancelled = true;
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);
}

function Home() {
  const ref = useReveal();
  useMotion();
  useEffect(() => {
    let ctx;
    let cancelled = false;
    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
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
      }, ref);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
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

export default function App() {
  const location = useLocation();
  useEffect(() => { window.scrollTo(0,0); }, [location.pathname]);
  return <Routes><Route element={<MainLayout/>}><Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="menu" element={<MenuPage/>}/><Route path="contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Route></Routes>;
}
