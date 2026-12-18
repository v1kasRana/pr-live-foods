import React, { useEffect, useState } from "react";
import { FoodFlipCard, PageHero } from "../components";
import { categories } from "../data";

const banner = "/assets/banner.png";

export default function MenuPage() {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? categories : categories.filter(c => c.slug === active);
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const match = categories.find(c => c.slug === id);
      if (match) setActive(id);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"}), 120);
    }
  }, []);
  return <main>
    <PageHero eyebrow="THE FOOD MENU" title={<>Find your<br/><em>kind of delicious.</em></>} text="Explore the PR Live Foods menu — from all-day snacks and tandoori combos to rice meals, beverages and add-ons." image={banner} imageAlt="A selection of Indian dishes, snacks and beverages"/>
    <section className="menu-page section-pad">
      <div className="menu-filter" role="tablist" aria-label="Filter menu categories">
        <button className={active==="all"?"active":""} onClick={()=>setActive("all")}>All menu</button>
        {categories.map(c=><button key={c.slug} className={active===c.slug?"active":""} onClick={()=>setActive(c.slug)}>{c.name}</button>)}
      </div>
      {visible.map((cat,ci)=><section className="menu-category" id={cat.slug} key={cat.slug}>
        <div className="menu-category-heading"><div><span className="eyebrow"><i/> 0{categories.indexOf(cat)+1} / MENU CATEGORY</span><h2>{cat.name}</h2><p>{cat.intro}</p></div><span className="item-count">{cat.items.length} MENU ITEMS</span></div>
        <div className="menu-items">{cat.items.map((name,i)=><FoodFlipCard key={name} name={name} index={i+ci} category={cat.slug}/>)}</div>
      </section>)}
      <p className="menu-note">Menu items are transcribed from the existing PR Live Foods website. Prices and availability were not published in the source menu; please contact the restaurant to confirm current details.</p>
    </section>
  </main>;
}
