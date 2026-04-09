"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

const SectionTitle = ({
  title = "Our Service",
  subTitle = "Section Sub Title"
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const words = title.split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const wordsEl = titleRef.current?.querySelectorAll(".word");
      gsap.fromTo(
        wordsEl,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );
      gsap.fromTo(
        subRef.current,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );
    }, titleRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="section-title text-center mb-md-5 mb-4">
      <h2 className="mb-3" ref={titleRef}>
        {firstPart.split(" ").map((word, i) => (
          <span className="word" key={i}>
            {word}&nbsp;
          </span>
        ))}
        <span className="word highlight">{lastWord}</span>
      </h2>
      <p ref={subRef}>{subTitle}</p>
    </div>
  );
};

export default SectionTitle;