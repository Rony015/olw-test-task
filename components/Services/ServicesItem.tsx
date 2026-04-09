"use client";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import{Col} from 'react-bootstrap';
import Link from 'next/link';
import sIcon1 from "../../public/img/s_1.png";
import sIcon2 from "../../public/img/s_2.png";
import sIcon3 from "../../public/img/s_3.png";
import sIcon4 from "../../public/img/s_4.png";
import sIcon5 from "../../public/img/s_5.png";
import sIcon6 from "../../public/img/s_6.png";


const ServiceData =[
    {
        id : 1,
        title : "Manage Property Listings",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
        icon : sIcon1,
        url : "/service"
    },
    {
        id : 2,
        title : "Manage Customer Bookings",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
        icon : sIcon2,
        url : "/service"
    },
    {
        id : 3,
        title : "Schedule House Cleaning",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
        icon : sIcon3,
        url : "/service"
    },
    {
        id : 4,
        title : "Monitor Guest Reviews",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
        icon : sIcon4,
        url : "/service"
    },
    {
        id : 5,
        title : "Track & Report Expenses",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
        icon : sIcon5,
        url : "/service"
    },
    {
        id : 6,
        title : "Guest Inquiry & Support",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
        icon : sIcon6,
        url : "/service"
    }
]
const ServicesItem = () => {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const stx = gsap.context(() => {
            gsap.set(".service-item", {
                opacity: 0,
                y: 50,
            });
            gsap.to(".service-item", {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".service-item",
                    start: "top 80%",
                },
            });
        });
        return () => stx.revert(); 
    }, []);    
    return (
        <>
        {ServiceData.map((item) => (
            <Col key={item.id} lg={4} md={6} className="mb-4">
                <div className="service-item">
                    <div className="service-icon">
                        <img src={item.icon.src} alt={item.title} />
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    <Link href={item.url} className="read-more flip-text">
                        <span data-text="Read More">Read More</span>
                    </Link> 
                </div>
            </Col>
        ))} 
        </>
    );
}

export default ServicesItem;