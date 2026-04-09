"use client";
import { useRef } from "react";
import { Container } from "react-bootstrap";
import SectionTitle from "../SectionTitle/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useFadeInUp } from '../../hooks/useFadeInUp';

const reviews = [
  {
    id: 1,
    name: "Esther Howard",
    image: "/img/user1.png",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 1,
  },
  {
    id: 2,
    name: "Robert Fox",
    image: "/img/user2.png",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 4,
  },
  {
    id: 3,
    name: "Jenny Wilson",
    image: "/img/user3.png",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 5,
  },
  {
    id: 4,
    name: "Esther Howard",
    image: "/img/user1.png",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 5,
  },
  {
    id: 5,
    name: "Robert Fox",
    image: "/img/user2.png",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 4,
  },
  {
    id: 6,
    name: "Jenny Wilson",
    image: "/img/user3.png",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 5,
  }
];

export default function ReviewSlider() {
  const sectionRef = useRef<HTMLHeadingElement>(null);
  useFadeInUp(sectionRef);
  return (
    <section className="review-section" ref={sectionRef} id="review">
        <Container>
            <SectionTitle title="Check Our Clients Review" subTitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." />
        </Container>
      <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={25}
          slidesPerView={3}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 10000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: {
            slidesPerView: 1,
            centeredSlides: false,
            },
            576: {
            slidesPerView: 2,
            },
            768: {
            slidesPerView: 2,
            },
            1024: {
            slidesPerView: 3,
            centeredSlides: true,
            },
        }}
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index}>
            <div className="review-card">
                <div className="avatar">
                    <img src={item.image} alt={item.name} />
                </div>
                <div>
                    <h5>{item.name}</h5>
                    <p className="review-text">“{item.review}”</p>
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < item.rating ? "star filled" : "star"}>
                                ★
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            </SwiperSlide>
          ))}
        </Swiper>
    </section>
  );
}