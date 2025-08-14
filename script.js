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
  const tl = gsap.timeline({ repeat: -1, yoyo: true });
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

function section4() {
  initialPath = `M 50 250 Q 550 250 1150 250`;
  finalPath = `M 50 250 Q 550 250 1150 250`;

  const string = document.querySelector("#svg");

  string.addEventListener("mousemove", function (dets) {
    path = `M 50 250 Q ${dets.x} ${dets.y} 1150 250`;

    gsap.to("#svg path", {
      attr: { d: path },
      duration: 0.3,
      ease: "elastic.out",
    });
  });

  string.addEventListener("mouseleave", function (dets) {
    path = `M 50 250 Q 550 ${dets.y} 1150 250`;

    gsap.to("#svg path", {
      attr: { d: finalPath },
      duration: 2,
      ease: "elastic.out",
    });
  });
}

function section5() {
  const main = document.querySelector(".main");
  const solarImg = document.querySelector("#solarImg");
  const cursor = document.querySelector("#cursor");

  solarImg.addEventListener("mouseover", function () {
    gsap.to(solarImg, {
      scale: 1,
      opacity: 1,
      rotate: 270,
      duration: 2,
      delay: 0.3,
      ease: "power1.out",
      cursor: "pointer",
    });
  });

  solarImg.addEventListener("mouseleave", function () {
    gsap.to(solarImg, {
      scale: 0.5,
      opacity: 0,
      rotate: 0,
      delay: 0.3,
      duration: 2,
      cursor: "none",
      ease: "power1.out",
    });
  });

  main.addEventListener("mousemove", function (dets) {
    gsap.to(cursor, {
      x: dets.x,
      y: dets.y,
    });
  });

  solarImg.addEventListener("mouseenter", function () {
    cursor.innerHTML = "Solar Eclipse";
    gsap.to(cursor, {
      scale: 3.5,
      backgroundColor: "transparent",
      fontSize: "3.5px",
      borderRadius: "40%",
      color: "#fb8b01",
    });
  });

  solarImg.addEventListener("mouseleave", function () {
    cursor.innerHTML = "";
    gsap.to(cursor, {
      backgroundColor: "whitesmoke",
      scale: 1,
      borderRadius: "50%",
    });
  });
}

function section6() {
  const doorOpen = document.querySelector("#nav i");
  const doorClose = document.querySelector("#full i");

  const tl = gsap.timeline();
  tl.to("#full", {
    right: 0,
    duration: 0.6,
  });
  tl.from("#full h4", {
    x: "150px",
    duration: 0.5,
    stagger: 0.25,
    opacity: 0,
  });
  tl.from("#full i", {
    opacity: 0,
  });

  tl.pause();

  doorOpen.addEventListener("click", function () {
    tl.play();
  });

  doorClose.addEventListener("click", function () {
    tl.reverse();
  });
}

function section7() {
  function breakText() {
    // Grab the h2 element itself
    const h2El = document.querySelector("#text h2");

    // Get its text and trim spaces
    const text = h2El.textContent.trim();

    // Split into individual characters
    const splittedText = text.split("");

    // Wrap each character in a <span>
    let clutter = "";

    let halfValue = Math.floor(splittedText.length / 2);

    splittedText.forEach(function (char, idx) {
      if (idx < halfValue) {
        if (char === " ") clutter += `<span class="a" >&nbsp;</span>`;
        clutter += `<span class="a">${char}</span>`;
      } else {
        if (char === " ") clutter += `<span class="b" >&nbsp;</span>`;
        clutter += `<span class = "b">${char}</span>`;
      }
    });

    // Replace h2's content with the wrapped version
    h2El.innerHTML = clutter;
  }

  breakText();

  const texth2El = document.querySelector("#text h2");

  // texth2El.addEventListener("mouseenter", function () {
  //   gsap.from("h2 .a", {
  //     y: 80,
  //     opacity: 1,
  //     duration: 0.65,
  //     delay: 0.2,
  //     stagger: 0.1,
  //   });

  //   gsap.from("h2 .b", {
  //     y: 80,
  //     opacity: 1,
  //     duration: 0.65,
  //     delay: 0.2,
  //     stagger: -0.1,
  //   });
  // });

  texth2El.addEventListener("mouseenter", function () {
    gsap.fromTo(
      "h2 .a",
      { y: 80, opacity: 0 }, // start
      { y: 0, opacity: 1, duration: 0.65, delay: 0.2, stagger: 0.1 }
    );

    gsap.fromTo(
      "h2 .b",
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, delay: 0.2, stagger: -0.1 }
    );
  });
}

// section1();
// section2();
// section3();
// section4();
// section5();
// section6();
// section7();
