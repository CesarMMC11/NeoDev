import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Cards from './cards'
import '../styles/soporte.css'

gsap.registerPlugin(ScrollTrigger);

const Servicios = () => {
    // Refs para las animaciones
    const headerRef = useRef(null);
    const mainRef = useRef(null);
    const titleRef = useRef(null);
    const textRef = useRef(null);
    const buttonRef = useRef(null);
    const imageContainerRef = useRef(null);
    const menuRef = useRef(null);
    const peopleRef = useRef(null);
    const carouselRef = useRef(null);

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
    // Array de imágenes para el carrusel
    const carouselImages = [
        'url("src/assets/img/carrusel-pic-1.webp")',
        'url("src/assets/img/carrusel-pic-2.jpeg")',
        'url("src/assets/img/carrusel-pic-3.jpg")',
        'url("src/assets/img/carrusel-pic-4.jpg")',
        'url("src/assets/img/carrusel-pic-5.jpeg")'
    ];

    // Carrusel con animaciones GSAP
    useEffect(() => {
        const interval = setInterval(() => {
            const currentSlide = carouselRef.current?.querySelector('.carousel-slide.active');
            const nextIndex = (currentImageIndex + 1) % carouselImages.length;
            const nextSlide = carouselRef.current?.children[nextIndex];

            if (currentSlide && nextSlide) {
                // Animación de salida
                gsap.to(currentSlide, {
                    opacity: 0,
                    scale: 1.1,
                    rotation: 2,
                    duration: 1.5,
                    ease: "power2.inOut"
                });

                // Animación de entrada
                gsap.fromTo(nextSlide, 
                    {
                        opacity: 0,
                        scale: 0.9,
                        rotation: -2
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 1.5,
                        ease: "power2.inOut",
                        delay: 0.5
                    }
                );
            }

            setCurrentImageIndex(nextIndex);
        }, 4000);

        return () => clearInterval(interval);
    }, [currentImageIndex, carouselImages.length]);

    // Animaciones de entrada al cargar la página
    useEffect(() => {
        // Esperar a que el DOM esté listo
        const timer = setTimeout(() => {
            const tl = gsap.timeline();

            // 1. Header - Entrada desde arriba
            tl.fromTo(headerRef.current, 
                { 
                    opacity: 0, 
                    y: -80,
                    scale: 0.9
                },
                { 
                    opacity: 1, 
                    y: 0,
                    scale: 1,
                    duration: 1.2,
                    ease: "back.out(1.7)"
                }
            );

            // 2. Main - Entrada con fade
            tl.fromTo(mainRef.current,
                {
                    opacity: 0,
                    y: 50
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out"
                },
                "-=0.8"
            );

            // 3. Título - Efecto de escritura
            tl.fromTo(titleRef.current,
                {
                    opacity: 0,
                    x: -100,
                    rotationX: 90
                },
                {
                    opacity: 1,
                    x: 0,
                    rotationX: 0,
                    duration: 1.5,
                    ease: "back.out(1.7)"
                },
                "-=0.5"
            );

            // 4. Texto - Línea por línea
            tl.fromTo(textRef.current,
                {
                    opacity: 0,
                    x: -50,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 1.2,
                    ease: "power2.out"
                },
                "-=1"
            );

            // 5. Botón - Bounce effect MEJORADO
            if (buttonRef.current) {
                // Primero asegurar que esté invisible
                gsap.set(buttonRef.current, {
                    opacity: 0,
                    scale: 0,
                    rotation: -180,
                    transformOrigin: "center center"
                });

                tl.to(buttonRef.current,
                    {
                        opacity: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 1.5,
                        ease: "elastic.out(1, 0.3)",
                        transformOrigin: "center center"
                    },
                    "-=0.8"
                );
            }

            // 6. Contenedor de imagen - Slide desde la derecha
            tl.fromTo(imageContainerRef.current,
                {
                    opacity: 0,
                    x: 200,
                    scale: 0.8,
                    rotation: 10
                },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 1.5,
                    ease: "power3.out"
                },
                "-=1.2"
            );

            // 7. Menú flotante - Entrada elástica
            tl.fromTo(menuRef.current,
                {
                    opacity: 0,
                    y: -150,
                    scale: 0.3,
                    rotation: -10
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 1.2,
                    ease: "elastic.out(1, 0.8)"
                },
                "-=1"
            );

            // 8. Personas - Stagger animation
            tl.fromTo(peopleRef.current?.children || [],
                {
                    opacity: 0,
                    y: 50,
                    scale: 0.5,
                    rotation: 20
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 0.8,
                    stagger: 0.3,
                    ease: "back.out(2)"
                },
                "-=0.8"
            );

            // 9. Carrusel - Zoom in
            tl.fromTo(carouselRef.current,
                {
                    opacity: 0,
                    scale: 1.5,
                    filter: "blur(10px)"
                },
                {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 2,
                    ease: "power3.out"
                },
                "-=1.5"
            );

        }, 100); // Delay de 100ms para asegurar que el DOM esté listo

        return () => clearTimeout(timer);
    }, []);

    // Animaciones con ScrollTrigger
    useEffect(() => {
        // Parallax del carrusel
        gsap.to(carouselRef.current, {
            yPercent: -30,
            ease: "none",
            scrollTrigger: {
                trigger: imageContainerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });

        // Rotación sutil del menú al hacer scroll
        gsap.to(menuRef.current, {
            rotation: 5,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
                trigger: menuRef.current,
                start: "top center",
                end: "bottom center",
                scrub: 2
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    // Animaciones de hover
    useEffect(() => {
        // Hover del botón
        const button = buttonRef.current;
        
        const handleButtonEnter = () => {
            gsap.to(button, {
                scale: 1.1,
                y: -5,
                boxShadow: "0 15px 30px rgba(5, 22, 253, 0.4)",
                backgroundColor: "#0045FF",
                duration: 0.3,
                ease: "power2.out"
            });
        };

        const handleButtonLeave = () => {
            gsap.to(button, {
                scale: 1,
                y: 0,
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                backgroundColor: "#0045FF",
                duration: 0.3,
                ease: "power2.out"
            });
        };

        // Hover de las personas
        const people = peopleRef.current?.children;
        if (people) {
            Array.from(people).forEach((person, index) => {
                if (person.classList.contains('people')) {
                    const handlePersonEnter = () => {
                        gsap.to(person, {
                            scale: 1.1,
                            y: -10,
                            rotation: index % 2 === 0 ? 3 : -3,
                            duration: 0.3,
                            ease: "back.out(2)"
                        });
                    };

                    const handlePersonLeave = () => {
                        gsap.to(person, {
                            scale: 1,
                            y: 0,
                            rotation: 0,
                            duration: 0.3,
                            ease: "power2.out"
                        });
                    };

                    person.addEventListener('mouseenter', handlePersonEnter);
                    person.addEventListener('mouseleave', handlePersonLeave);
                }
            });
        }

        // Hover del menú
        const handleMenuEnter = () => {
            gsap.to(menuRef.current, {
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
                duration: 0.3,
                ease: "power2.out"
            });
        };

        const handleMenuLeave = () => {
            gsap.to(menuRef.current, {
                scale: 1,
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                duration: 0.3,
                ease: "power2.out"
            });
        };

        button?.addEventListener('mouseenter', handleButtonEnter);
        button?.addEventListener('mouseleave', handleButtonLeave);
        menuRef.current?.addEventListener('mouseenter', handleMenuEnter);
        menuRef.current?.addEventListener('mouseleave', handleMenuLeave);

        return () => {
            button?.removeEventListener('mouseenter', handleButtonEnter);
            button?.removeEventListener('mouseleave', handleButtonLeave);
            menuRef.current?.removeEventListener('mouseenter', handleMenuEnter);
            menuRef.current?.removeEventListener('mouseleave', handleMenuLeave);
        };
    }, []);

    return (
        <div className="App">
            <div ref={headerRef} className="service-header">
                <h1>¿Un proyecto en mente? ¿Un app para tu empresa? <br /> ¡Lo hacemos realidad!</h1>
                <h3>Nuestros productos son estables, fluidos y seguros. Tu imaginación es el límite.</h3>
            </div>
            <main ref={mainRef} className="service-main">
                <section className="service-section">
                    <div className="service-subheader">
                        <h1 ref={titleRef}>Soporte y<br/> mantenimiento 24/7</h1>
                        <p ref={textRef} style={{lineHeight: '3rem'}}>
                            • <strong>Tu tranquilidad es nuestra prioridad</strong> - siempre estamos disponibles.<br/>
                            • <strong>Prevención antes que corrección</strong> - mantenimiento proactivo.<br/>
                            • <strong>Respuesta inmediata</strong> ante cualquier problema técnico.<br />
                            • <strong>Actualizaciones sin interrupciones</strong> en tu operación diaria.<br/>
                            • <strong>Equipo especializado</strong> - capaces de abordar cualquier desafío.<br/>
                        </p>
                        <a ref={buttonRef} href="#">Más Información</a>
                    </div>
                        <div ref={imageContainerRef} className="service-subheader-img">
                            <div ref={menuRef} className="service-subheader-menu">
                                <div className="service-subheader-menu-bar">
                                    <div className="dots">
                                        <div className="red-dot"></div>
                                        <div className="yellow-dot"></div>
                                        <div className="green-dot"></div>
                                    </div>
                                    <div className="menu-bar-left-text"><span>NeoDev</span></div>
                                </div>
                                <div className="div-bar"></div>
                                <div ref={peopleRef} className="service-subheader-people">
                                    <div className="people">
                                        <div className="people-pic"></div>
                                        <h3>Gleybert</h3>
                                    </div>
                                    <div className="people">
                                        <div className="people-pic"></div>
                                        <h3>Cesar</h3>
                                    </div>
                                    <div className="people">
                                        <div className="people-pic"></div>
                                        <h3>Carlos</h3>
                                    </div>
                                    <a href="" className="people-button">Soporte en línea</a>
                                </div>
                            </div>
                            {/* Carrusel de imágenes de fondo */}
                            <div className="carousel-container">
                            {carouselImages.map((image, index) => (
                                <div
                                key={index}
                                className={`carousel-slide ${index === currentImageIndex ? 'active' : ''}`}
                                style={{ backgroundImage: image }}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}

export default Servicios;
