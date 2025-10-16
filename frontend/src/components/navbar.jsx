"use client"
import { useState, useEffect } from "react";
import '../styles/navbar.css'

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    
    // Función para manejar el clic en el menú hamburguesa
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };
    
    // Detectar si la pantalla es móvil (menos de 776px)
    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 776);
        };
        
        // Verificar al cargar y cuando cambie el tamaño de la ventana
        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);
        
        // Limpiar el event listener cuando se desmonte el componente
        return () => {
            window.removeEventListener('resize', checkIfMobile);
        };
    }, []);
    
    // Cerrar el menú cuando se hace clic en un enlace (solo en móvil)
    const handleLinkClick = () => {
        if (isMobile) {
            setMenuOpen(false);
        }
    };
    
    return (
        <nav className="nav-bar">
            <div className="logo">
                <img src="../src/assets/img/logo.png" alt="logo de NeoDev" />
            </div>
            
            {/* Menú hamburguesa (visible solo en móvil) */}
            {isMobile && (
                <div className={`hamburger-menu ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            )}
            
            {/* Menú de navegación (cambia de estilo según el tamaño de pantalla) */}
            <div className={`text-nav ${isMobile ? 'mobile' : ''} ${menuOpen ? 'open' : ''}`}>
                <div className="item-text-nav">
                    <a href="#" onClick={handleLinkClick}>Servicios</a>
                </div>
                <div className="item-text-nav">
                    <a href="#" onClick={handleLinkClick}>Desarrolladores</a>
                </div>
                <div className="item-text-nav">
                    <a href="#" onClick={handleLinkClick}>Contacto</a>
                </div>
                
                {/* Botón integrado en el menú móvil */}
                {isMobile && (
                    <div className="item-text-nav mobile-button">
                        <a href="#" onClick={handleLinkClick} className="mobile-cta">Haz tu pedido</a>
                    </div>
                )}
            </div>
            
            {/* Botón CTA (visible solo en escritorio) */}
            {!isMobile && (
                <div className="buttom-haz">
                    <a href="#">Haz tu pedido</a>
                </div>
            )}
        </nav>
    );
}

export default NavBar;