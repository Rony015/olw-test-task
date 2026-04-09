"use client";
import React, { useEffect, useRef } from "react";
import Button from "../Banner/Button";
import Image from "next/image";
import promoImg1 from "../../public/img/man.png";
import promoImg2 from "../../public/img/choose_1.png";
import promoImg3 from "../../public/img/choose_2.png";
import promoImg4 from "../../public/img/choose_3.png";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

const Promo = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const img2Ref = useRef<HTMLImageElement>(null);
    const img3Ref = useRef<HTMLImageElement>(null);
    const img4Ref = useRef<HTMLImageElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
        gsap.to(
            img2Ref.current,
            {
            y: 70,
            opacity: 1,
            duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 10%",
                    end: "bottom top",
                    scrub: 0.5,
                },
            }
        );
        gsap.to(
            img3Ref.current,
            {
            x: 100,
            opacity: 1,
            duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 10%",
                    end: "bottom top",
                    scrub: 0.5,
                },
            }
        );
        gsap.to(
            img4Ref.current,
            {
            y: -50,
            opacity: 1,
            duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 10%",
                    end: "bottom top",
                    scrub: 0.5,
                },
            }
        );

        }, containerRef);

        return () => ctx.revert();
    }, []);
    return (
        <section className="promo-section" ref={containerRef}>
            <div className="promo-inner">
                <div className="promo_img">
                    <img src={promoImg1.src} alt="Promo Image" className="main-img"/>
                    <img ref={img2Ref} src={promoImg2.src} alt="Promo Image2" className="sub-img sub-img1"/>
                    <img ref={img3Ref} src={promoImg3.src} alt="Promo Image3" className="sub-img sub-img2"/>
                    <img ref={img4Ref} src={promoImg4.src} alt="Promo Image4" className="sub-img sub-img3"/>
                </div>
                <div className="promo-content">
                    <h2>Few Reasons Why you Choose us?</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation </p>
                    <ul className='list-unstyled'>
                        <li><span className="icon"><Image src="/img/check.svg" alt="Check" width={16} height={16} /></span>Brilliant Client Service</li>
                        <li><span className="icon"><Image src="/img/check.svg" alt="Check" width={16} height={16} /></span>Flexibility & Adaptibility</li>
                        <li><span className="icon"><Image src="/img/check.svg" alt="Check" width={16} height={16} /></span>We make it Personal</li>
                        <li><span className="icon"><Image src="/img/check.svg" alt="Check" width={16} height={16} /></span>We have expart in our team</li>
                    </ul>
                    <Button link='/'/>
                </div>
            </div>
        </section>
    );
};

export default Promo;