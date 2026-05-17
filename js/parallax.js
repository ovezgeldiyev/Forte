gsap
  .timeline({
    scrollTrigger: {
      trigger: ".info",
      start: "top bottom",
      end: "top top",
      scrub: 0,
    },
  })
  .fromTo(".hero__bg-shape", { x: "0" }, { x: "-20%" }, 0.2)
  .fromTo(".hero__inner-title", { x: "0" }, { x: "20px" }, 0.2)
  .fromTo(".info__inner-image", { y: "0" }, { y: "-30px" }, 0.2)
  .fromTo(".info__inner-text", { y: "-30px" }, { y: "0" }, 0.2);

gsap
  .timeline({
    scrollTrigger: {
      trigger: ".mission",
      start: "top bottom",
      end: "top top",
      scrub: 0,
    },
  })
  .fromTo(".mission__inner-image", { scale: ".9" }, { scale: "1.1" }, 0.2);
gsap
  .timeline({
    scrollTrigger: {
      trigger: ".services",
      start: "top bottom",
      end: "bottom top",
      scrub: 0,
    },
  })
  .fromTo(".services__bg-shape", { x: 0 }, { x: "-15%" }, 0.2);
gsap
  .timeline({
    scrollTrigger: {
      trigger: ".coverage",
      start: "top bottom",
      end: "top top",
      scrub: 0,
    },
  })
  .fromTo(
    ".coverage__inner-image",
    { y: 0, scale: "1" },
    { y: "-10%", scale: "1.05" },
    0.2
  )
  .fromTo(".coverage__inner-title", { y: 0 }, { y: "20%" }, 0.2)
  .fromTo(".coverage__bg img", { opacity: "0" }, { opacity: "1" }, 0.2);
gsap
  .timeline({
    scrollTrigger: {
      trigger: ".footer",
      start: "top bottom",
      end: "top top",
      scrub: 0,
    },
  })
  .fromTo(".footer__bg-shape", { x: "-20%" }, { x: 0 }, 0.2);
