import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/title.css";

gsap.registerPlugin(ScrollTrigger);

const TeamTitle = () => {
    useEffect(() => {
        gsap.fromTo(
            ".section-titles",
            { y: 100, opacity: 0 }, 
            { 
                y: 0, opacity: 1, duration: 2, ease: "power2.out",
                scrollTrigger: {
                    trigger: ".section-titles",
                    start: "top 80%", 
                    toggleActions: "play none none none", 
                    once: false, 
                }
            }
        );
    }, []);

    return (
        <div className="section-titles">
            <div className="title-developer">
                <h2>¡Conoce a nuestro Equipo de Desarrolladores!</h2>
            </div>

            <div className="title-developer-2">
                <h6>"En NeoDev Solutions, nuestro equipo de desarrolladores es el motor que impulsa cada proyecto. 
                    Con una combinación de creatividad, experiencia y pasión por la tecnología, transformamos ideas en soluciones digitales innovadoras. 
                    Nos especializamos en desarrollo web, aplicaciones y sistemas que potencian negocios y experiencias digitales."</h6>
            </div>

            <div className="title-developer-3">
                <h3>¡Conócenos y descubre cómo podemos hacer crecer tu visión!</h3>
            </div>
        </div>
    );
};

export default TeamTitle;
