export {};

declare global {
    interface Window {
        gsap: typeof import("gsap").gsap;
        ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
        ScrollSmoother: typeof import("gsap/ScrollSmoother").ScrollSmoother;
        Flip: typeof import("gsap/Flip").Flip;
    }

    const Masonry: {
        new (
            element: HTMLElement,
            options: {
                itemSelector: string;
                columnWidth: string;
                gutter: number;
                percentPosition: boolean;
                horizontalOrder?: boolean;
            }
        ): {
            layout(): void;
        };
    };

    interface ImagesLoadedInstance {
        on(event: "progress", callback: () => void): ImagesLoadedInstance;
    }

    function imagesLoaded(element: HTMLElement): ImagesLoadedInstance;
}
