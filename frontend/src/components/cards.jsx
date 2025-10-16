import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import '../styles/cards2.css';

const Card = ({ card, index }) => {
  const cardRef = useRef(null);
  const iconRef = useRef(null);
  const topBorderRef = useRef(null);
  const rightBorderRef = useRef(null);
  const bottomBorderRef = useRef(null);
  const leftBorderRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const icon = iconRef.current;

    // Animaciones de entrada (tu código existente)
    gsap.fromTo(card, 
      { opacity: 0, y: 50, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: index * 0.1, ease: "back.out(1.7)" }
    );

    gsap.fromTo(icon,
      { rotation: -180, scale: 0 },
      { rotation: 0, scale: 1, duration: 0.8, delay: (index * 0.1) + 0.3, ease: "elastic.out(1, 0.5)" }
    );

    // Timeline para el borde secuencial
    const borderTimeline = gsap.timeline({ paused: true });
    
    borderTimeline
      .fromTo(topBorderRef.current, 
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.3, ease: "power2.out" }
      )
      .fromTo(rightBorderRef.current, 
        { scaleY: 0, transformOrigin: "top" },
        { scaleY: 1, duration: 0.3, ease: "power2.out" }
      )
      .fromTo(bottomBorderRef.current, 
        { scaleX: 0, transformOrigin: "right" },
        { scaleX: 1, duration: 0.3, ease: "power2.out" }
      )
      .fromTo(leftBorderRef.current, 
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.3, ease: "power2.out" }
      );

    const handleMouseEnter = () => {
      gsap.to(card, { 
        y: -10, 
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.to(icon, { 
        rotation: 360,
        scale: 1.1,
        duration: 0.5,
        ease: "power2.out"
      });
      
      borderTimeline.restart();
    };

    const handleMouseLeave = () => {
      gsap.to(card, { 
        y: 0, 
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.to(icon, { 
        rotation: 0,
        scale: 1,
        duration: 0.5,
        ease: "power2.out"
      });
      
      borderTimeline.reverse();
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [index]);

  return (
    <div ref={cardRef} className="card">
      {/* Bordes animados */}
      <div className="animated-borders">
        <div ref={topBorderRef} className="border-line border-top"></div>
        <div ref={rightBorderRef} className="border-line border-right"></div>
        <div ref={bottomBorderRef} className="border-line border-bottom"></div>
        <div ref={leftBorderRef} className="border-line border-left"></div>
      </div>
      
      <div ref={iconRef} className="card-icon">
        <div className={`icon ${card.iconClass}`}>
          {card.iconSvg}
        </div>
      </div>
      <h4 className="card-title">{card.title}</h4>
    </div>
  );
};


const Cards = () => {
  const containerRef = useRef(null);

  const cardsData = [
    {
      id: 1,
      title : "Desarrollo de Software",
      iconClass: "icon-software",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M9.4,16.6L4.8,12L9.4,7.4L8,6L2,12L8,18L9.4,16.6M14.6,16.6L19.2,12L14.6,7.4L16,6L22,12L16,18L14.6,16.6Z"/>
        </svg>
      )
    },
    {
      id: 2,
      title: "Aplicaciones Móviles",
      iconClass: "icon-mobile",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V3C19,1.89 18.1,1 17,1Z"/>
          <circle cx="12" cy="20" r="1"/>
        </svg>
      )
    },
    {
      id: 3,
      title: "Desarrollo Web",
      iconClass: "icon-web",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.36,14C16.44,13.34 16.5,12.68 16.5,12C16.5,11.32 16.44,10.66 16.36,10H19.74C19.9,10.64 20,11.31 20,12C20,12.69 19.9,13.36 19.74,14M14.59,19.56C15.19,18.45 15.65,17.25 15.97,16H18.92C17.96,17.65 16.43,18.93 14.59,19.56M14.34,14H9.66C9.56,13.34 9.5,12.68 9.5,12C9.5,11.32 9.56,10.65 9.66,10H14.34C14.43,10.65 14.5,11.32 14.5,12C14.5,12.68 14.43,13.34 14.34,14M12,19.96C11.17,18.76 10.5,17.43 10.09,16H13.91C13.5,17.43 12.83,18.76 12,19.96M8,8H5.08C6.03,6.34 7.57,5.06 9.4,4.44C8.8,5.55 8.35,6.75 8,8M5.08,16H8C8.35,17.25 8.8,18.45 9.4,19.56C7.57,18.93 6.03,17.65 5.08,16M4.26,14C4.1,13.36 4,12.69 4,12C4,11.31 4.1,10.64 4.26,10H7.64C7.56,10.66 7.5,11.32 7.5,12C7.5,12.68 7.56,13.34 7.64,14M12,4.03C12.83,5.23 13.5,6.57 13.91,8H10.09C10.5,6.57 11.17,5.23 12,4.03M18.92,8H15.97C15.65,6.75 15.19,5.55 14.59,4.44C16.43,5.07 17.96,6.34 18.92,8Z"/>
        </svg>
      )
    },
    {
      id: 4,
      title: "Mantenimiento",
      iconClass: "icon-maintaining",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.7,19L13.6,9.9C14.5,7.6 14,4.9 12.1,3C10.1,1 7.1,0.6 4.7,1.7L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1C4.8,14 7.5,14.5 9.8,13.6L18.9,22.7C19.3,23.1 19.9,23.1 20.3,22.7L22.6,20.4C23.1,20 23.1,19.3 22.7,19Z"/>
        </svg>
      )
    },
    {
      id: 5,
      title: "Soporte",
      iconClass: "icon-support",
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12,1C7,1 3,5 3,10V17A1,1 0 0,0 4,18H5V10A7,7 0 0,1 12,3A7,7 0 0,1 19,10V18H20A1,1 0 0,0 21,17V10C21,5 17,1 12,1M7.5,10A2.5,2.5 0 0,0 5,12.5A2.5,2.5 0 0,0 7.5,15A2.5,2.5 0 0,0 10,12.5A2.5,2.5 0 0,0 7.5,10M16.5,10A2.5,2.5 0 0,0 14,12.5A2.5,2.5 0 0,0 16.5,15A2.5,2.5 0 0,0 19,12.5A2.5,2.5 0 0,0 16.5,10M7.5,18A4.5,4.5 0 0,0 12,22.5A4.5,4.5 0 0,0 16.5,18H14.5A2.5,2.5 0 0,1 12,20.5A2.5,2.5 0 0,1 9.5,18H7.5Z"/>
        </svg>
      )
    }
  ];


  useEffect(() => {
    // Animación del contenedor
    gsap.fromTo(containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    );
  }, []);

  return (
    <div ref={containerRef} className="cards-container">
      {cardsData.map((card, index) => (
        <Card key={card.id} card={card} index={index} />
      ))}
    </div>
  );
};

export default Cards;
