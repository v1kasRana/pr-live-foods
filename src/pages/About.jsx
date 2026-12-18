import React from "react";
import { Leaf, Sparkles, Utensils } from "lucide-react";
import { ButtonLink, PageHero, SectionHeading } from "../components";
import { categoryImages, foodImages } from "../data";

export default function About() {
  return <main>
    <PageHero eyebrow="A LITTLE ABOUT US" title={<>Rooted in flavour.<br/><em>Made for moments.</em></>} text="A local food destination in Greater Noida, bringing together Indian favourites since 2019." image={foodImages["Garlic Naan with Chole"]} imageAlt="Garlic naan with chole"/>
    <section className="about-feature section-pad"><div className="about-feature-image"><img src={categoryImages.tandoori} alt="Indian food served at a table"/></div><div className="about-feature-copy"><span className="eyebrow"><i/> THE PR LIVE FOODS STORY</span><h2>Food tastes better<br/>when it feels like<br/><em>your kind of place.</em></h2><p>PR Live Foods started in Greater Noida in 2019. Since then, the menu has brought together much-loved Indian snacks, tandoori combinations, rice meals and beverages.</p><p>We believe in delighting customers with new additions and familiar flavours — making it easy to find something for a quick break, a hearty meal or a refreshing treat.</p><div className="stat-row"><div><b>2019</b><span>Started in<br/>Greater Noida</span></div><div><b>6</b><span>Menu<br/>categories</span></div><div><b>24×7*</b><span>Listed opening<br/>hours</span></div></div></div></section>
    <section className="values-section section-pad"><SectionHeading eyebrow="WHAT'S ON THE TABLE" title={<>A menu with<br/><em>many moods.</em></>} text="From quick snacks to satisfying combinations, there's more than one way to enjoy a meal at PR Live Foods."/><div className="value-grid"><div><Leaf/><h3>Everyday favourites</h3><p>Indian snacks and familiar flavours for the cravings you know.</p></div><div><Utensils/><h3>Comforting meals</h3><p>Rice combinations, naan favourites and meal combos to fill you up.</p></div><div><Sparkles/><h3>Something refreshing</h3><p>Coffee, tea, lassi and shakes to round out your food moment.</p></div></div></section>
    <div className="about-cta"><h2>Ready for your<br/><em>next favourite?</em></h2><ButtonLink>Explore the menu</ButtonLink></div>
  </main>;
}
