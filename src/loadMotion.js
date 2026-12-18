let motionPromise;

export function loadMotion() {
  if (!motionPromise) {
    motionPromise = Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("@studio-freight/lenis")
    ]).then(([gsapModule, scrollTriggerModule, lenisModule]) => {
      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger, Lenis: lenisModule.default };
    });
  }
  return motionPromise;
}
