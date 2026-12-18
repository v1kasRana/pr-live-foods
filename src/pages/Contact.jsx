import React, { useState } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "../components";
import { contact, foodImages } from "../data";

export default function Contact() {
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
  return <main>
    <PageHero eyebrow="SAY HELLO" title={<>Let's make<br/><em>something delicious.</em></>} text="Questions about the menu or want to get in touch? We'd love to hear from you." image={foodImages.Coffee} imageAlt="Freshly brewed coffee"/>
    <section className="contact-layout section-pad">
      <div className="contact-details"><span className="eyebrow"><i/> CONTACT DETAILS</span><h2>We're just<br/>a call away.</h2><div className="contact-block"><Phone/><div><small>CALL US</small><a href={`tel:${contact.phones[0]}`}>+91 {contact.phones[0]}</a><a href={`tel:${contact.phones[1]}`}>+91 {contact.phones[1]}</a></div></div><div className="contact-block"><Mail/><div><small>EMAIL US</small><a href={`mailto:${contact.email}`}>{contact.email}</a></div></div><div className="contact-block"><Clock3/><div><small>OPENING HOURS</small><p>24×7 open*</p></div></div><div className="contact-block"><MapPin/><div><small>VISIT US</small>{contact.addresses.map(a=><p key={a}>{a}</p>)}</div></div><p className="fine-print">*Opening hours are shown as listed on the existing website. Please call to confirm before visiting.</p></div>
      <form className="contact-form" onSubmit={submit}><span className="eyebrow"><i/> SEND A MESSAGE</span><h3>What's on your mind?</h3><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name"/></label><div className="form-row"><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="Your number"/></label></div><label>Your message<textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="Tell us how we can help..."/></label><button className="button" type="submit">Send enquiry <ArrowUpRight size={17}/></button>{sent && <p className="form-note">Your email app should open with the enquiry ready to send.</p>}<p className="fine-print">This form opens your default email application. It does not submit data to a server.</p></form>
    </section>
    <section className="map-panel"><div><span className="eyebrow"><i/> FIND PR LIVE FOODS</span><h2>Come by and<br/><em>say hello.</em></h2><p>Two addresses are listed on the existing website. Call ahead to confirm the right location for your visit.</p></div><a className="map-card" href="https://www.google.com/maps/search/?api=1&query=Plot+No+2+Sector+17A+Yamuna+Expressway" target="_blank" rel="noreferrer"><MapPin size={28}/><b>Plot No. 2, Sector 17/A</b><span>Yamuna Expressway</span><span className="map-link">Open in Google Maps <ArrowUpRight size={15}/></span></a></section>
  </main>;
}
