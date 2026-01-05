"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import '../styles/footer.css'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
const footerRef = useRef(null)
const contactFormRef = useRef(null)
const socialIconsRef = useRef(null)
const logoRef = useRef(null)
const linksRef = useRef(null)

const [formData, setFormData] = useState({
name: "",
email: "",
message: "",
})

const [isSubmitting, setIsSubmitting] = useState(false)

useEffect(() => {
const footer = footerRef.current
const contactForm = contactFormRef.current
const socialIcons = socialIconsRef.current
const logo = logoRef.current
const links = linksRef.current

// Animación principal del footer
gsap.fromTo(
    footer,
    {
    opacity: 0,
    y: 100,
    },
    {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: footer,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
    },
    },
)

// Animación del formulario de contacto
gsap.fromTo(
    contactForm.children,
    {
    opacity: 0,
    y: 50,
    scale: 0.9,
    },
    {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.8,
    stagger: 0.1,
    ease: "back.out(1.7)",
    scrollTrigger: {
        trigger: contactForm,
        start: "top 85%",
        toggleActions: "play none none reverse",
    },
    },
)

// Animación de los iconos sociales
gsap.fromTo(
    socialIcons.children,
    {
    opacity: 0,
    scale: 0,
    rotation: -180,
    },
    {
    opacity: 1,
    scale: 1,
    rotation: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "elastic.out(1, 0.5)",
    scrollTrigger: {
        trigger: socialIcons,
        start: "top 90%",
        toggleActions: "play none none reverse",
    },
    },
)

// Animación del logo
gsap.fromTo(
    logo,
    {
    opacity: 0,
    scale: 0.5,
    rotation: -45,
    },
    {
    opacity: 1,
    scale: 1,
    rotation: 0,
    duration: 1,
    ease: "elastic.out(1, 0.3)",
    scrollTrigger: {
        trigger: logo,
        start: "top 90%",
        toggleActions: "play none none reverse",
    },
    },
)

// Animación de los enlaces
gsap.fromTo(
    links.children,
    {
    opacity: 0,
    x: -30,
    },
    {
    opacity: 1,
    x: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: {
        trigger: links,
        start: "top 90%",
        toggleActions: "play none none reverse",
    },
    },
)

// Animación hover para iconos sociales
const socialButtons = socialIcons.querySelectorAll(".social-icon")
socialButtons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
    gsap.to(button, {
        scale: 1.2,
        rotation: 10,
        duration: 0.3,
        ease: "power2.out",
    })
    })

    button.addEventListener("mouseleave", () => {
    gsap.to(button, {
        scale: 1,
        rotation: 0,
        duration: 0.3,
        ease: "power2.out",
    })
    })
})
}, [])

const handleInputChange = (e) => {
const { name, value } = e.target
setFormData((prev) => ({
    ...prev,
    [name]: value,
}))
}

const handleSubmit = async (e) => {
e.preventDefault()
setIsSubmitting(true)

// Simulación de envío
await new Promise((resolve) => setTimeout(resolve, 2000))

// Animación de éxito
gsap.to(contactFormRef.current, {
    scale: 1.05,
    duration: 0.2,
    yoyo: true,
    repeat: 1,
    ease: "power2.inOut",
})

setFormData({ name: "", email: "", message: "" })
setIsSubmitting(false)
alert("¡Mensaje enviado con éxito!")
}

return (
<footer className="footer" ref={footerRef}>
    <div className="footer-container">
    {/* Sección de Contacto */}
    <div className="contact-section">
        <div className="contact-content">
        <div className="contact-info">
            <h2 className="contact-title">¿Tienes un proyecto en mente?</h2>
            <p className="contact-description">
            Estamos aquí para ayudarte a convertir tus ideas en realidad. Contáctanos y hablemos sobre tu próximo
            proyecto.
            </p>
            <div className="contact-details">
            <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>neodevsolutions1@gmail.com</span>
            </div>
            <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+58 424-2853055</span>
            </div>
            <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Caracas / Venezuela</span>
            </div>
            </div>
        </div>

        <form className="contact-form" ref={contactFormRef} onSubmit={handleSubmit}>
            <h3>Envíanos un mensaje</h3>
            <div className="form-group">
            <input
                type="text"
                name="name"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={handleInputChange}
                required
            />
            </div>
            <div className="form-group">
            <input
                type="email"
                name="email"
                placeholder="Tu email"
                value={formData.email}
                onChange={handleInputChange}
                required
            />
            </div>
            <div className="form-group">
            <textarea
                name="message"
                placeholder="Tu mensaje"
                rows="3"
                value={formData.message}
                onChange={handleInputChange}
                required
            ></textarea>
            </div>
            <button
            type="submit"
            className={`submit-btn ${isSubmitting ? "submitting" : ""}`}
            disabled={isSubmitting}
            >
            {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
            </button>
        </form>
        </div>
    </div>

    {/* Separador */}
    <div className="footer-divider"></div>

    {/* Sección Principal del Footer */}
    <div className="footer-main">
        <div className="footer-content">
        {/* Logo y Descripción */}
        <div className="footer-brand" ref={logoRef}>
            <div className="logo-container">
            <img src="src/assets/img/logo.png" alt="NeoDev Logo" className="neodev-logo-img" />
            </div>
            <p className="brand-description">
            Desarrollamos soluciones de software innovadoras que impulsan el crecimiento de tu negocio en la era
            digital.
            </p>
        </div>

        {/* Enlaces Rápidos */}
        <div className="footer-links" ref={linksRef}>
            <div className="links-column">
            <h4>Servicios</h4>
            <ul>
                <li>
                <a href="#desarrollo-web">Desarrollo Web</a>
                </li>
                <li>
                <a href="#aplicaciones-moviles">Apps Móviles</a>
                </li>
                <li>
                <a href="#consultoria">Consultoría</a>
                </li>
                <li>
                <a href="#mantenimiento">Mantenimiento</a>
                </li>
            </ul>
            </div>

            <div className="links-column">
            <h4>Empresa</h4>
            <ul>
                <li>
                <a href="#sobre-nosotros">Sobre Nosotros</a>
                </li>
                <li>
                <a href="#equipo">Nuestro Equipo</a>
                </li>
                <li>
                <a href="#carreras">Carreras</a>
                </li>
                <li>
                <a href="#blog">Blog</a>
                </li>
            </ul>
            </div>
        </div>

        {/* Redes Sociales */}
        <div className="social-section">
            <h4>Síguenos</h4>
            <div className="social-icons" ref={socialIconsRef}>
            <a href="#" className="social-icon instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            </a>
            <a href="#" className="social-icon tiktok" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
            </a>
            </div>
        </div>
        </div>
    </div>

    {/* Footer Bottom */}
    <div className="footer-bottom">
        <div className="footer-bottom-content">
        <div className="copyright">
            <p>&copy; 2025 NeoDev. Todos los derechos reservados.</p>
        </div>
        <div className="legal-links">
            <a href="#terminos">Términos y Condiciones</a>
            <span className="separator">|</span>
            <a href="#privacidad">Política de Privacidad</a>
            <span className="separator">|</span>
            <a href="#cookies">Política de Cookies</a>
        </div>
        </div>
    </div>
    </div>
</footer>
)
}

export default Footer
