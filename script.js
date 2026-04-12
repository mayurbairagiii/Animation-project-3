Shery.mouseFollower()
Shery.makeMagnet(".magnet")
Shery.hoverWithMediaCircle(".hvr", {videos: ["./v1.mp4", "./v2.mp4", "./v3.mp4"] })


gsap.to(".fleft", {
    scrollTrigger: {
        trigger: ".fflr",
        pin: true,
        start: "top 10%",
        end: "bottom bottom",
        endTrigger: ".last",
        scrub: true
    },
    y: "-300%",
    ease: Power1
})

let sections = document.querySelectorAll(".fsticky")
Shery.imageEffect(".images", {
    style: 5,
    config: {onMouse: {value: 1 }},
    slideStyle: (setScroll) => {
        sections.forEach(function (section, index) {
            ScrollTrigger.create({
                trigger: section,
                start: "top top", 
                scrub: 1,
                onUpdate: (prog) => {
                    setScroll(prog.progress+index)
                }
            })
        })
    }
})