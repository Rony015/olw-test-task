"use client";
import { useRef } from "react";
import { Container } from "react-bootstrap";
import avatar1 from '../../public/img/avatar1.png';
import avatar2 from '../../public/img/avatar2.png';
import avatar3 from '../../public/img/avatar3.png';
import Button from "../Banner/Button";
import { useFadeInUp } from '../../hooks/useFadeInUp';

const Cta = () => {
    const sectionRef = useRef<HTMLHeadingElement>(null);
    useFadeInUp(sectionRef);
    return(
        <div className="cta-section" ref={sectionRef}>
            <Container>
                <div className="cta-inner text-center offwhite">
                    <div className="cta-avater-img">
                        <img src={avatar1.src} alt="avater one" />
                        <img src={avatar3.src} alt="avater two" />
                        <img src={avatar2.src} alt="avater three" />
                    </div>
                    <h4>Still have Questions?</h4>
                    <p>Can’t find the answer you’re looking for? Please chat to our friendly team.</p>
                    <Button link='/' butText='Get in touch'/>
                </div>
            </Container>
        </div>
    );
};
export default Cta;
