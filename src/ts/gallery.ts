"use strict";

export {};

const gsapInstance = window.gsap;
const scrollTriggerPlugin = window.ScrollTrigger;

gsapInstance.registerPlugin(scrollTriggerPlugin);

const galleryItems = document.querySelectorAll<HTMLElement>(".gallery-item");

galleryItems.forEach((item) => {

    gsapInstance.fromTo(item,
        {
            y: 70,
            autoAlpha: 0
        },
        {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        }
    );

});

const galeria = document.querySelector<HTMLElement>('.images-gallery');
if (!galeria) {
    throw new Error("Gallery container not found");
}

const masonry = new Masonry(galeria, {
    itemSelector: ".gallery-item",
    columnWidth: ".gallery-item",
    gutter: 16,
    percentPosition: true,
    horizontalOrder: true

});

imagesLoaded(galeria, () => {
    masonry.layout();
});
