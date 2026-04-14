Shery.imageEffect(".back", {
    style: 5,
    config: {"a":{"value":2,"range":[0,30]},"b":{"value":-0.95,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":2.089227386421023},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":true},"growSize":{"value":1,"range":[1,15]},"durationOut":{"value":0.89,"range":[0.1,5]},"durationIn":{"value":1.26,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":false},"maskVal":{"value":1,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":1},"noise_speed":{"value":0.2,"range":[0,10]},"metaball":{"value":0.2,"range":[0,2],"_gsap":{"id":12}},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.5,"range":[0,2]},"noise_scale":{"value":10,"range":[0,100]}},
    gooey: true,
})

const elem = document.querySelectorAll(".elem");
elem.forEach((elem) => {
  const h1s = elem.querySelectorAll("h1");
  let index = 0;
  let processing = false
  document.querySelector(".main").addEventListener("click", () => {
    if (!processing){
      processing = true
      gsap.to(h1s[index], {
      top: "-=100%",
      ease: Expo.easeInOut,
      duration: 1,
      onComplete: function () {
        gsap.set(this._targets[0], { top: "100%" });
        processing = false
      },
    });
    
    if (index < h1s.length - 1){
      index++
    }else {
        index = 0
    }

    gsap.to(h1s[index], {
      top: "-=100%",
      ease: Expo.easeInOut,
      duration: 1,
    });
    }
  });
});
