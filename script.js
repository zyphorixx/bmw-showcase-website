const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
});

function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: -10,
    opacity: 0,
    duration: 1.5,
    ease: "expo.inOut",
    stagger : .2
  })
  .to(".boundingelem", {
    y: 0,
    ease: "expo.inOut",
    delay : -1.2,
    duration: 1.5
  })
  .from("#herofooter",{
   y : -10,
   opacity : 0,
   duration : 1.5,
   delay : -1.2,
   ease : "expo.inOut"
  })
}
function circleChaptaKaro() {
  let xscale = 1;
  let yscale = 1;
  let xprev = 0;
  let yprev = 0;
  let timeout;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);

    let xdiff = dets.clientX - xprev;
    let ydiff = dets.clientY - yprev;

    // Usage of Clamp
    xscale = gsap.utils.clamp(0.8, 1.2, xdiff / 20);
    yscale = gsap.utils.clamp(0.8, 1.2, ydiff / 20);

    xprev = dets.clientX;
    yprev = dets.clientY;

    document.querySelector("#minicircle").style.transform =
      `translate(${dets.clientX}px , ${dets.clientY}px) scale(${xscale},${yscale})`;

    timeout = setTimeout(function () {
      document.querySelector("#minicircle").style.transform =
        `translate(${dets.clientX}px , ${dets.clientY}px) scale(1,1)`;
    }, 100);
  });
}

circleChaptaKaro();
firstPageAnim();

// teeno element ko select kro, uske baad teeno par ek mousemove lagao, jab mousemove
// ho to ye pta kro ki mouse kahan par hai jiska matlab mouse ki x and y position pta kro
// ab mouse ki x y position ke bdle us image ko show kro and uss image ko move kro, move krte wqt
// rotate kro and jaise jaise mouse tez chle waise waise rotation bhi tez ho jaye

document.querySelectorAll(".elem").forEach(function (elem) {
  let rotate = 0;

  elem.addEventListener("mousemove", function (dets) {
    let diff = dets.clientY - elem.getBoundingClientRect().top;

    let diffrot = dets.clientX - rotate;
    rotate = dets.clientX;

    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: "power3.out",
      top: diff,
      left: dets.clientX,
      rotation: gsap.utils.clamp(-20, 20, diffrot), 
      duration: 0.3
    });
  });

  elem.addEventListener("mouseleave", function () {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      duration: 0.5,
      ease: "power3.out"
    });
  });
});