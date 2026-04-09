'use client';

import { useState, useEffect } from 'react';
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Container, Row, Col } from 'react-bootstrap';
import Image from "next/image";
import Link from 'next/link';
import SectionTitle from '../SectionTitle/SectionTitle';
const plans = [
  {
    name: 'Freebie',
    monthly: 0,
    yearly: 0,
    description: 'Ideal for individuals who need quick access to basic features.',
    features: [true, true, false, false, false, false, false],
  },
  {
    name: 'Professional',
    monthly: 25,
    yearly: 20, 
    description: 'Ideal for individuals who need advanced features.',
    popular: true,
    features: [true, true, true, true, true, false, false],
  },
  {
    name: 'Enterprise',
    monthly: 100,
    yearly: 75,
    description: 'Ideal for businesses who need advanced services.',
    features: [true, true, true, true, true, true, true],
  },
];
const featureList = [
  '20,000+ of PNG & SVG graphics',
  'Access to 100 million stock images',
  'Upload custom icons and fonts',
  'Unlimited Sharing',
  'Upload graphics & video in up to 4k',
  'Unlimited Projects',
  'Instant Access to our design system',
  'Create teams to collaborate on designs'
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  useEffect(() => {
      gsap.registerPlugin(ScrollTrigger);
      const ptx = gsap.context(() => {
        gsap.set(".pricing-card", {
            opacity: 0,
            y: 50,
        });
        gsap.to(".pricing-card", {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".pricing-card",
                start: "top 80%",
            },
        });
      });
      return () => ptx.revert();
  }, []);
  return (
    <section className="pricing-section" id='pricing'>
        <Container>
            <SectionTitle title="Airnbn Assistent pricing" subTitle="Choose a plan that’s right for you" />
            <div className="pricing-toggle-inner">
                <div className="toggle">
                    <span>Pay Monthly</span>
                    <label className="switch">
                        <input
                        type="checkbox"
                        checked={isYearly}
                        onChange={() => setIsYearly(!isYearly)}
                        />
                        <span className="slider"></span>
                    </label>
                    <span>Pay Yearly</span>
                    <span className="save"><Image src="/img/line-2.svg" alt="Save" width={107} height={88} /> Save 25%</span>
                </div>
                
            </div>

            <Row className="pricing-grid">
                {plans.map((plan, i) => {
                    const price = isYearly ? plan.yearly : plan.monthly;
                    return (
                    <Col key={i} lg={4} md={6}>
                      <div className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                        <h3>{plan.name}</h3>
                        <p>{plan.description}</p>
                        <div className="price">
                            ${price} <span>/ {isYearly ? 'Year' : 'Month'}</span>
                        </div>
                        <Link href="#" className='read-more flip-text'><span data-text="Get Started Now">Get Started Now</span></Link>
                        <ul className='list-unstyled'>
                            {featureList.map((item, idx) => (
                                <li key={idx} className={plan.features[idx] ? 'yes' : 'no'}>
                                    <div className="icon">{plan.features[idx] ? <Image src="/img/check.svg" alt="Check" width={16} height={16} /> : <Image src="/img/cross.svg" alt="Close" width={16} height={16} />}</div> {item}
                                </li>
                            ))}
                        </ul>
                      </div>
                    </Col>
                    );
                })}
            </Row>
        </Container>
    </section>
  );
}