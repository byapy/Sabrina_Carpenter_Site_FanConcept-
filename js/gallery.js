"use strict";
const gsapInstance = window.gsap;
const scrollTriggerPlugin = window.ScrollTrigger;
gsapInstance.registerPlugin(scrollTriggerPlugin);
const galeria = document.querySelector('.images-gallery');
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
const galleryItems = document.querySelectorAll(".gallery-item");
galleryItems.forEach((item) => {
    const image = item.querySelector("img");
    if (!image)
        return;
    const edgeFade = gsapInstance.timeline({
        scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.25,
            invalidateOnRefresh: true
        }
    });
    edgeFade.fromTo(image, {
        opacity: 0.62
    }, {
        opacity: 1,
        duration: 0.16,
        ease: "none"
    }).to(image, {
        opacity: 1,
        duration: 0.68,
        ease: "none"
    }).to(image, {
        opacity: 0.62,
        duration: 0.16,
        ease: "none"
    });
});
masonry.layout();
scrollTriggerPlugin.refresh();
let layoutScheduled = false;
imagesLoaded(galeria).on("progress", () => {
    if (layoutScheduled)
        return;
    layoutScheduled = true;
    requestAnimationFrame(() => {
        layoutScheduled = false;
        masonry.layout();
        scrollTriggerPlugin.refresh();
    });
});
export {};
//# sourceMappingURL=gallery.js.map
