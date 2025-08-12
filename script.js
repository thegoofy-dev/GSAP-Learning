const tl = gsap.timeline({ repeat: -1, yoyo: true });

function section1() {
  gsap.to(".box", {
    duration: 1,
    rotation: 90,
    opacity: 1,
    delay: 0.5,
    stagger: 0.1,
    ease: "back.inOut",
    force3D: true,
  });

  document.querySelectorAll(".box").forEach(function (box) {
    box.addEventListener("click", function () {
      gsap.from(".box", {
        duration: 0.5,
        opacity: 0,
        y: -100,
        borderRadius: 100,
        scale: 0.75,
        stagger: 0.1,
        ease: "back.out",
      });
    });
  });
}

function section2() {
  tl.from(".section2 h2", {
    y: -30,
    stagger: 0.2,
    opacity: 0,
    duration: 0.6,
    color: "blue",
    delay: 1,
    ease: "back.out",
  }),
    tl.to(".section2 h2", {
      color: "plum",
      duration: 0.4,
      stagger: 0.2,
    });
}

function section3() {
  gsap.to(".section3 h1", {
    transform: "translateX(-78%)",
    delay: 0.5,
    scrollTrigger: {
      trigger: ".section3",
      scroller: "body",
    //   markers: true,
      start: "top 0%",
      end: "bottom 0%",
      scrub: 5,
      pin: true,
    },
  });
}

// section1();
// section2();
section3();
