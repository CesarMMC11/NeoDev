import "../styles/comments.css"

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Comments = () => {
    useEffect(() => {
        gsap.fromTo(
            ".title-customers",
            { y: 100, opacity: 0 }, 
            { 
                y: 0, opacity: 1, duration: 1.5, ease: "power2.out",
                scrollTrigger: {
                    trigger: ".title-customers",
                    start: "top 80%", 
                    toggleActions: "play none none none", 
                    once: false, 
                }
            }
        );
    }, []);

    return (
        <>
        <div className="title-customers">
                <h2>¡Comentarios de nuestros Clientes!</h2>
            </div>
        </>
    )
}

export default Comments;