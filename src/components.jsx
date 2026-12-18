import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categoryImages, fallbackImages, foodImages } from "./data";
import { loadMotion } from "./loadMotion";

export function useReveal(deps = []) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    let ctx;
    let cancelled = false;
    loadMotion().then(({ gsap }) => {
      if (cancelled || !ref.current) return;
      ctx = gsap.context(() => {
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
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, deps);
  return ref;
}

export function ButtonLink({ to="/menu", children="Explore menu", light=false }) {
  return <Link className={light ? "button button-light" : "button"} to={to}>{children}<ArrowUpRight size={17}/></Link>;
}

export function SectionHeading({ eyebrow, title, text, link }) {
  return <div className="section-heading" data-reveal><div><span className="eyebrow"><i/>{eyebrow}</span><h2>{title}</h2></div><div className="heading-side"><p>{text}</p>{link && <Link to={link.to} className="text-link">{link.label}<ArrowUpRight size={16}/></Link>}</div></div>;
}

export function FoodFlipCard({ name, index, category }) {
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

export function PageHero({ eyebrow, title, text, image, imageAlt }) {
  return <section className="page-hero">
    <div className="christmas-snow" aria-hidden="true"/>
    <div className="page-hero-copy"><span className="eyebrow"><i/>{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
    <div className="page-hero-visual"><img src={image} alt={imageAlt}/><span className="page-hero-sticker">MADE WITH <b>LOVE</b> AND FLAVOUR</span></div>
  </section>;
}
