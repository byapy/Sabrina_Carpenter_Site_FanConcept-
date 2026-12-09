"use strict";

(() => {
    const hero = document.querySelector(".page-content");
    const gsap = window.gsap;

    if (!hero || !gsap) return;

    // Tiempo que cada imagen permanece visible, sin contar el fundido.
    const IMAGE_DURATION_SECONDS = 7;
    const TRANSITION_DURATION_SECONDS = 1.4;
    const ZOOM_SCALE = 1.04;

    const images = [
        "src/images/hero-banner-navidad.webp",
        "src/images/hero-banner-navidad2.webp",
        "src/images/hero-banner-alt1.webp",
        "src/images/sabrina-hero-banner.webp",
    ];

    // Mezcla las rutas en memoria sin esperar la descarga de las imágenes.
    for (let index = images.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [images[index], images[randomIndex]] = [images[randomIndex], images[index]];
    }

    const slides = images.map((src) => {
        const slide = document.createElement("div");
        slide.setAttribute("aria-hidden", "true");
        Object.assign(slide.style, {
            position: "absolute",
            inset: "0",
            zIndex: "0",
            backgroundImage: `url("${src}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            pointerEvents: "none",
        });
        hero.prepend(slide);
        return slide;
    });

    slides.forEach((slide, index) => {
        gsap.set(slide, {
            autoAlpha: index === 0 ? 1 : 0,
            scale: 1,
        });
    });

    images.slice(1).forEach((src) => {
        const image = new Image();
        image.src = src;
    });

    let activeIndex = 0;

    function showNextImage() {
        const nextIndex = (activeIndex + 1) % slides.length;
        const activeSlide = slides[activeIndex];
        const nextSlide = slides[nextIndex];

        gsap.set(nextSlide, { autoAlpha: 0, scale: ZOOM_SCALE });

        const transition = gsap.timeline({
            onComplete: () => {
                activeIndex = nextIndex;
                gsap.to(nextSlide, {
                    scale: ZOOM_SCALE,
                    duration: IMAGE_DURATION_SECONDS,
                    ease: "none",
                });
                gsap.delayedCall(IMAGE_DURATION_SECONDS, showNextImage);
            },
        });

        transition.to(nextSlide, {
            autoAlpha: 1,
            scale: 1,
            duration: TRANSITION_DURATION_SECONDS,
            ease: "power2.inOut",
        }, 0);

        transition.to(activeSlide, {
            autoAlpha: 0,
            duration: TRANSITION_DURATION_SECONDS,
            ease: "power2.inOut",
        }, 0);
    }

    gsap.to(slides[activeIndex], {
        scale: ZOOM_SCALE,
        duration: IMAGE_DURATION_SECONDS,
        ease: "none",
    });
    gsap.delayedCall(IMAGE_DURATION_SECONDS, showNextImage);
})();
