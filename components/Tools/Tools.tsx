'use client';

import { useState, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Container } from 'react-bootstrap';
import Link from 'next/link';
import SectionTitle from '../SectionTitle/SectionTitle';

const ToolsData = [
    {
        id : 1,
        imgage: "/img/tools1.png",
        urllink : "/"
    },
    {
        id : 2,
        imgage: "/img/tools2.png",
        urllink : "/"
    },
    {
        id : 3,
        imgage: "/img/tools3.png",
        urllink : "/"
    },
    {
        id : 4,
        imgage: "/img/tools4.png",
        urllink : "/"
    },
    {
        id : 5,
        imgage: "/img/tools5.png",
        urllink : "/"
    },
    {
        id : 6,
        imgage: "/img/tools6.png",
        urllink : "/"
    },
    {
        id : 7,
        imgage: "/img/tools4.png",
        urllink : "/"
    },
    {
        id : 8,
        imgage: "/img/tools5.png",
        urllink : "/"
    },
    {
        id : 9,
        imgage: "/img/tools6.png",
        urllink : "/"
    }
]

const Tools = () => {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.set(".tools-item", {
            opacity: 0,
            y: 50,
        });
        gsap.to(".tools-item", {
            opacity: 1,
            y: 0,
            duration: 0.2,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".tools-inner",
                start: "top 80%",
            },
        });
    }, []);
    return(
        <section className="tools-section">
            <Container>
                <SectionTitle title="Our Tools" subTitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." />
            </Container>
            <div className="offwhite">
                <div className="tools-inner">
                    {ToolsData.map((item) => (
                        <Link key={item.id} className="tools-item" href={item.urllink}>
                            <img src={item.imgage} alt={`Tool ${item.id}`} className='img'/>
                        </Link>
                    ))}
                </div>
            </div>
            
        </section>
    );
}
export default Tools;