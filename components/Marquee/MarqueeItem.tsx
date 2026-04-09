"use client";

const MarqueeData = [
  { id: 1, src: "/img/client_logo1.png", alt: "Client 1" },
  { id: 2, src: "/img/client_logo2.png", alt: "Client 2" },
  { id: 3, src: "/img/client_logo3.svg", alt: "Client 3" },
  { id: 4, src: "/img/client_logo4.png", alt: "Client 4" },
  { id: 5, src: "/img/client_logo5.png", alt: "Client 5" },
  { id: 6, src: "/img/client_logo6.png", alt: "Client 6" },
  { id: 7, src: "/img/client_logo7.png", alt: "Client 7" },
  { id: 8, src: "/img/client_logo1.png", alt: "Client 1" },
  { id: 9, src: "/img/client_logo2.png", alt: "Client 2" },
  { id: 10, src: "/img/client_logo3.svg", alt: "Client 3" },
  { id: 11, src: "/img/client_logo4.png", alt: "Client 4" },
  { id: 12, src: "/img/client_logo5.png", alt: "Client 5" },
  { id: 13, src: "/img/client_logo6.png", alt: "Client 6" },
  { id: 14, src: "/img/client_logo7.png", alt: "Client 7" }
];

const MarqueeItem = () => {
  return (
    <>
      {MarqueeData.map((item) => (
        <div key={item.id} className="marquee-item">
          <img src={item.src} alt={item.alt}/>
        </div>
      ))}
    </>
  );
};

export default MarqueeItem;