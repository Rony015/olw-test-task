"use client";
import React, { useEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import SectionTitle from '../SectionTitle/SectionTitle';
import Image from "next/image";
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useFadeInUp } from '../../hooks/useFadeInUp';

const steps = [
  {
    id: "01",
    title: "Add requirements & sign up today",
    icon: "/img/step1.png",
  },
  {
    id: "02",
    title: "Connect with your CSM & onboarding team",
    icon: "/img/step2.png",
  },
  {
    id: "03",
    title: "Meet your STR Assistant next week",
    icon: "/img/step3.png",
  },
];

export default function Step() {
  const sectionRef = useRef<HTMLElement>(null);
  useFadeInUp(sectionRef);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(".step-card", {
        opacity: 0,
        x: (index) => index % 2 === 0 ? -100 : 100, 
        scale: 0.8,
      });

      gsap.to(".step-card", {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="steps-section" ref={sectionRef} id="resource">
      <Container>
        <SectionTitle
          title="Getting Started is Easy"
          subTitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
        />
        <div className="steps-inner">
          {steps.map((step, index) => (
            <div className="step-card" key={index}>
              <div className="step-number">{step.id}</div>
              <div className="icon-box">
                <Image
                  src={step.icon}
                  alt="icon"
                  fill
                  className="icon"
                />
              </div>
              <h4>{step.title}</h4>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}