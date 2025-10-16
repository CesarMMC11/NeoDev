import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/commentcards.css";

gsap.registerPlugin(ScrollTrigger);

const CommentCards = () => {

    return (
        <div className="container-comments">
            <div className="card-comments">
                <div className="name-container">
                    <img src="https://i.pinimg.com/474x/bc/df/1d/bcdf1dc5c5f2d1b6665f7f3ea8740ec7.jpg" alt="usuario" />
                    <h4>Santiago Gonzalez</h4> <br />
                </div>
                <p>"NeoDev Solutions llevó nuestro proyecto web al siguiente nivel. Diseño impecable y funcionalidad perfecta. ¡Recomendadísimos!"</p>
            </div>

            <div className="card-comments">
                <div className="name-container">
                    <img src="https://i.pinimg.com/474x/bc/df/1d/bcdf1dc5c5f2d1b6665f7f3ea8740ec7.jpg" alt="usuario" />
                    <h4>Alejandro Rivas</h4> <br />
                </div>
                <p>"El equipo es increíblemente profesional y atento. Entendieron exactamente lo que necesitábamos y lo ejecutaron con precisión."</p>
            </div>

            <div className="card-comments">
                <div className="name-container">
                    <img src="https://i.pinimg.com/474x/bc/df/1d/bcdf1dc5c5f2d1b6665f7f3ea8740ec7.jpg" alt="usuario" />
                    <h4>Valeria Gómez</h4> <br />
                </div>
                <p>"La calidad del desarrollo y el soporte que ofrecen es excepcional. Siempre están disponibles para mejoras y optimización."</p>
            </div>

            <div className="card-comments">
                <div className="name-container">
                    <img src="https://i.pinimg.com/474x/bc/df/1d/bcdf1dc5c5f2d1b6665f7f3ea8740ec7.jpg" alt="usuario" />
                    <h4>Maria Carolina Rodriguez</h4> <br />
                </div>
                <p>"Trabajar con NeoDev Solutions fue una experiencia fluida y efectiva. Nos entregaron un sitio rápido, moderno y bien optimizado."</p>
            </div>

            <div className="card-comments">
                <div className="name-container">
                    <img src="https://i.pinimg.com/474x/bc/df/1d/bcdf1dc5c5f2d1b6665f7f3ea8740ec7.jpg" alt="usuario" />
                    <h4>Sebastián Cruz</h4> <br />
                </div>
                <p>"El equipo de NeoDev superó nuestras expectativas. Gran atención al detalle y un servicio increíble. Sin duda los recomendaría."</p>
            </div>

            <div className="card-comments">
                <div className="name-container">
                    <img src="https://i.pinimg.com/474x/bc/df/1d/bcdf1dc5c5f2d1b6665f7f3ea8740ec7.jpg" alt="usuario" />
                    <h4>Iván Perlaza</h4> <br />
                </div>
                <p>"Nos entregaron un sitio web funcional y atractivo en tiempo récord. La comunicación fue excelente y el resultado impecable."</p>
            </div>
        </div>
        
    );
};

export default CommentCards;
