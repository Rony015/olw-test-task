"use client";

import React, { useRef } from "react";
import { Container } from 'react-bootstrap';
import MarqueeItem from "./MarqueeItem";
import FastMarquee from "react-fast-marquee";
import { useFadeInUp } from '../../hooks/useFadeInUp';

const Marquee = () => {
  const sectionRef = useRef<HTMLHeadingElement>(null);
  useFadeInUp(sectionRef);

  return (
    <section className="marquee-section text-center pt-5" id='about' ref={sectionRef}>
      <Container>
        <h5 className="font-weight-semibold">Trusted by leaders in 50+ industries</h5>
      </Container>
      <FastMarquee className='offwhite'>
        <MarqueeItem />
      </FastMarquee>
    </section>
  );
};

export default Marquee;