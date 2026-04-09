'use client';

import { useRef, type MouseEvent } from 'react';
import { Container } from 'react-bootstrap';
import gsap from 'gsap';
import Image from "next/image";
import Link from 'next/link';
import icon1 from "../../public/img/air.png";
import icon2 from "../../public/img/v.png";
import icon3 from "../../public/img/B.png";
import icon4 from "../../public/img/eye.png";
import Button from "./Button";

export default function Banner() {
  const iconsRef = useRef<HTMLDivElement[]>([]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    iconsRef.current.forEach((el, i) => {
      const speed = (i + 1) * 0.02;
      gsap.to(el, {
        x: (clientX - window.innerWidth / 2) * speed,
        y: (clientY - window.innerHeight / 2) * speed,
        duration: 0.5,
      });
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="hero-section" id='home'
    >
      <Container>
        <div className="banner-content text-center">
          <div
            className="icon icon1"
            ref={(el) => {
              if (el) iconsRef.current.push(el);
            }}
          >
            <Image src={icon1} alt="Icon 1"/>
          </div>
          <div
            className="icon icon2"
            ref={(el) => {
              if (el) iconsRef.current.push(el);
            }}
          >
            <Image src={icon2} alt="Icon 2"/>
          </div>
          <div
            className="icon icon3"
            ref={(el) => {
              if (el) iconsRef.current.push(el);
            }}
          >
            <Image src={icon3} alt="Icon 3"/>
          </div>
          <div
            className="icon icon4"
            ref={(el) => {
              if (el) iconsRef.current.push(el);
            }}
          >
            <Image src={icon4} alt="Icon 4"/>
          </div>
          <h1>Airbnb Assistants For</h1>
          <h2>Property Management</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
          </p>
          <div className="btn_wrapper d-flex flex-column align-items-center">
            <Button link='/'/>
            <Link href="/pricing" className="btn-pricing flip-text">
              <span data-text="See Pricing">See Pricing</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}