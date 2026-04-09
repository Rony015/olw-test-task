"use client";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { Container, Accordion } from "react-bootstrap";
import SectionTitle from "../SectionTitle/SectionTitle";

const faqData = [
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
  },
  {
    question: "Can I change my plan later?",
    answer: "Yes, you can upgrade or downgrade your plan anytime.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "You can cancel anytime without any hidden charges.",
  },
  {
    question: "Can other info be added to an invoice?",
    answer: "Yes, you can customize invoice details as needed.",
  },
  {
    question: "How does billing work?",
    answer: "Billing is done monthly or yearly depending on your plan.",
  },
  {
    question: "How do I change my account email?",
    answer: "You can update your email from account settings.",
  },
];

export default function FAQ() {
  useEffect(() => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.set(".accordion-item", {
          opacity: 0,
          y: 50,
      });
      gsap.to(".accordion-item", {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
              trigger: ".accordion-item",
              start: "top 80%",
              toggleActions: "play none none reverse",
          },
      });
  }, []);
  return (
    <section className="faq-section" id="faq">
        <Container>
            <div className="offwhite faq-inner">
                <SectionTitle title="Frequently asked questions" subTitle="Everything you need to know about the product and billing." />
                <Accordion defaultActiveKey="0" flush>
                    {faqData.map((item, index) => (
                    <Accordion.Item eventKey={index.toString()} key={index}>
                        <Accordion.Header>
                            <span className="faq-title">{item.question}</span>
                        </Accordion.Header>
                        <Accordion.Body>
                            <p>{item.answer}</p>
                        </Accordion.Body>
                    </Accordion.Item>
                    ))}
                </Accordion>
            </div>
        </Container>
    </section>
  );
}