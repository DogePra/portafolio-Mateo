import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="contact__container">
                <h2 className="section__title section__title--light">Contacto</h2>
                <p className="contact__text">
                    Si quieres ponerte en contacto conmigo, puedes escribirme o visitar mi perfil de GitHub.
                </p>
                <div className="contact__links">
                    <div className="contact__item">
                        <span className="contact__label">Correo:</span>
                        <a className="contact__link" href="mailto:TU_CORREO">
                            mateo.andramunio.epn.edu.ec
                        </a>
                    </div>
                    <div className="contact__item">
                        <span className="contact__label">GitHub:</span>
                        <a
                            className="contact__link"
                            href="https://github.com/DogePra"
                            target="_blank"
                            rel="noreferrer"
                        >
                            github.com/DogePra
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
