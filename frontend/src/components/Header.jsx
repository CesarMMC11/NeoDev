"use client"
import React, { useRef, useEffect } from "react";
import NavBar from "./navbar";
import '../styles/header.css'
import "../styles/responsive-circles.css"
// Importación de los SVGs como constantes
import devicesCuate from "../assets/img/Devices-cuate.svg";
import searchEnginesBro from "../assets/img/Search engines-bro.svg";
import desktopComputerBro from "../assets/img/desktop computer-bro.svg"
import onlineWorldBro from "../assets/img/Online world-bro.svg"
// Importar GSAP para animaciones
import { gsap } from "gsap"
function Header() {
    const titleRef = useRef(null);
    const imgCenterRef = useRef(null);
    const headerImage1Ref = useRef(null);
    const headerImage2Ref = useRef(null);
    const headerImage3Ref = useRef(null);
    const buttonRef = useRef(null);
    
    // Referencias para los círculos responsivos
    const respCircle1Ref = useRef(null);
    const respCircle2Ref = useRef(null);
    const respCircle3Ref = useRef(null);
    const respCircle4Ref = useRef(null);
    const respCircle5Ref = useRef(null);
    const respCircle6Ref = useRef(null);
    const respCircle7Ref = useRef(null);
    const respCircle8Ref = useRef(null);
    
    useEffect(() => {
        // Verificar que los elementos existan
        if (!titleRef.current || !imgCenterRef.current) return;
        
        const imgElement = imgCenterRef.current.querySelector('img');
        if (!imgElement) return;
        
        // Animación del título
        gsap.set(titleRef.current, { x: '-100%', opacity: 0 });
        
        gsap.to(titleRef.current, {
            x: 0,
            opacity: 1,
            duration: 2,
            ease: "power3.out"
        });
        
        // Animación del botón (similar al título, de izquierda a derecha)
        if (buttonRef.current) {
            gsap.set(buttonRef.current, { x: '-100%', opacity: 0 });
            
            gsap.to(buttonRef.current, {
                x: 0,
                opacity: 1,
                duration: 1.5,
                delay: 1, // Aparece después del título
                ease: "power3.out"
            });
        }
        
        // Animación de la imagen central
        gsap.set(imgElement, { 
            y: '5vh',
            opacity: 0,
            transformOrigin: 'center center'
        });
        
        gsap.to(imgElement, {
            y: 0,
            duration: 1,
            opacity: 1,
            ease: "back.out(1.2)",
            delay: 0.5,
            onComplete: () => {
                gsap.to(imgElement, {
                    y: '-=10', 
                    duration: 2,
                    ease: "sine.inOut", 
                    yoyo: true, 
                    repeat: -1 
                });
            }
        });
        
        // Animaciones para los header-images
        
        // header-images-1: aparece de abajo hacia arriba y movimiento lateral
        if (headerImage1Ref.current) {
            // Configuración inicial: posicionar fuera de la vista (abajo)
            gsap.set(headerImage1Ref.current, { 
                opacity: 0, 
                x: '50px' // Posicionar abajo
            });
            
            // Animación de entrada: de abajo hacia arriba
            gsap.to(headerImage1Ref.current, {
                opacity: 1,
                x: 0, // Volver a su posición original
                duration: 1.2,
                delay: 0.8,
                ease: "power2.out",
                onComplete: () => {
                    // Movimiento continuo: de un lado a otro
                    gsap.to(headerImage1Ref.current, {
                        x: '+=10', // Mover 10px hacia la derecha
                        duration: 2,
                        ease: "sine.inOut",
                        yoyo: true,
                        repeat: -1
                    });
                }
            });
        }
        
        // header-images-2: aparece de izquierda a derecha y movimiento de arriba a abajo
        if (headerImage2Ref.current) {
            // Configuración inicial: posicionar fuera de la vista (izquierda)
            gsap.set(headerImage2Ref.current, { 
                opacity: 0, 
                y: '-50px' // Posicionar a la izquierda
            });
            
            // Animación de entrada: de izquierda a derecha
            gsap.to(headerImage2Ref.current, {
                opacity: 1,
                y: 0, // Volver a su posición original
                duration: 1.2,
                delay: 1,
                ease: "power2.out",
                onComplete: () => {
                    // Movimiento continuo: de arriba a abajo
                    gsap.to(headerImage2Ref.current, {
                        y: '+=8', // Mover 8px hacia abajo
                        duration: 1.8,
                        ease: "sine.inOut",
                        yoyo: true,
                        repeat: -1
                    });
                }
            });
        }
        
        // header-images-3: aparece de derecha a izquierda y movimiento flotante
        if (headerImage3Ref.current) {
            // Configuración inicial: posicionar fuera de la vista (derecha)
            gsap.set(headerImage3Ref.current, { 
                opacity: 0, 
                x: '50px' // Posicionar a la derecha
            });
            
            // Animación de entrada: de derecha a izquierda
            gsap.to(headerImage3Ref.current, {
                opacity: 1,
                x: 0, // Volver a su posición original
                duration: 1.2,
                delay: 1.2,
                ease: "power2.out",
                onComplete: () => {
                    // Movimiento continuo: combinación de escala y rotación suave
                    gsap.to(headerImage3Ref.current, {
                        x: '+=8', // Mover 8px hacia abajo
                        duration: 2.5,
                        ease: "sine.inOut",
                        yoyo: true,
                        repeat: -1
                    });
                }
            });
        }
        
        // Animaciones para los círculos responsivos con movimiento más libre
        // Círculo 1: Movimiento diagonal
        if (respCircle1Ref.current) {
            gsap.set(respCircle1Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle1Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 0.2,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle1Ref.current, {
                        x: "random(-15, 15)",
                        y: "random(-15, 15)",
                        duration: "random(8, 12)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 2: Movimiento horizontal amplio
        if (respCircle2Ref.current) {
            gsap.set(respCircle2Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle2Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 0.4,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle2Ref.current, {
                        x: "random(-15, 15)",
                        y: "random(-10, 10)",
                        duration: "random(10, 15)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 3: Movimiento vertical amplio
        if (respCircle3Ref.current) {
            gsap.set(respCircle3Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle3Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 0.6,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle3Ref.current, {
                        x: "random(-10, 10)",
                        y: "random(-15, 15)",
                        duration: "random(12, 18)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 4: Movimiento circular
        if (respCircle4Ref.current) {
            gsap.set(respCircle4Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle4Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 0.8,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle4Ref.current, {
                        x: "random(-15, 15)",
                        y: "random(-15, 15)",
                        rotation: "random(-15, 15)",
                        duration: "random(10, 14)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 5: Movimiento diagonal inverso
        if (respCircle5Ref.current) {
            gsap.set(respCircle5Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle5Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 1.0,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle5Ref.current, {
                        x: "random(-15, 15)",
                        y: "random(-15, 15)",
                        duration: "random(7, 11)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 6: Movimiento ondulante
        if (respCircle6Ref.current) {
            gsap.set(respCircle6Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle6Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 1.2,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle6Ref.current, {
                        x: "random(-20, 20)",
                        y: "random(-20, 20)",
                        scale: "random(0.9, 1.1)",
                        duration: "random(9, 13)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 7: Movimiento flotante
        if (respCircle7Ref.current) {
            gsap.set(respCircle7Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle7Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 1.4,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle7Ref.current, {
                        x: "random(-10, 10)",
                        y: "random(-10, 10)",
                        rotation: "random(-10, 10)",
                        duration: "random(6, 10)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        
        // Círculo 8: Movimiento errante
        if (respCircle8Ref.current) {
            gsap.set(respCircle8Ref.current, { opacity: 0, scale: 0.5 });
            gsap.to(respCircle8Ref.current, {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                delay: 1.6,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(respCircle8Ref.current, {
                        x: "random(-15, 15)",
                        y: "random(-15, 15)",
                        scale: "random(0.8, 1.1)",
                        duration: "random(12, 16)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true
                    });
                }
            });
        }
        

    }, []);
    
    return (
        <>
            <header>
                <NavBar />
                <div className="centrar">
                    <div className="backgrond-header">
                        {/* Círculos responsivos (solo visibles en resoluciones <= 1200px) */}
                        <div className="responsive-circle resp-circle-1" ref={respCircle1Ref}></div>
                        <div className="responsive-circle resp-circle-2" ref={respCircle2Ref}></div>
                        <div className="responsive-circle resp-circle-3" ref={respCircle3Ref}></div>
                        <div className="responsive-circle resp-circle-4" ref={respCircle4Ref}></div>
                        <div className="responsive-circle resp-circle-5" ref={respCircle5Ref}></div>
                        <div className="responsive-circle resp-circle-6" ref={respCircle6Ref}></div>
                        <div className="responsive-circle resp-circle-7" ref={respCircle7Ref}></div>
                        <div className="responsive-circle resp-circle-8" ref={respCircle8Ref}></div>
                        <div className="title" ref={titleRef}>
                            <h1>NeoDev Solutions <br/> Desarrollo de Software</h1>
                            <p>Diseñamos, construimos y sostenemos el ecosistema digital completo que su empresa o proyecto personal necesita. Desde Plataformas Web de alto impacto y Apps Móviles nativas, hasta el Mantenimiento continuo que garantiza su futuro digital.</p>
                        </div>
                        <div className="button-header" ref={buttonRef}>
                            <a href="#">Contacto</a>
                        </div>
                        <div className="imgs">
                            <div className="img-center" ref={imgCenterRef}>
                                <img src={desktopComputerBro} alt="Computadora de escritorio" />
                            </div>
                            <div className="header-images-1" ref={headerImage1Ref}>
                                <img src={devicesCuate} alt="Dispositivos" className="header-svg" />
                            </div>
                            <div className="header-images-2" ref={headerImage2Ref}>
                                <img src={onlineWorldBro} alt="Mundo en línea" className="header-svg" />
                            </div>
                            <div className="header-images-3" ref={headerImage3Ref}>
                                <img src={searchEnginesBro} alt="Motores de búsqueda" className="header-svg" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;  