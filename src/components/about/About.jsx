import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about__container">
                <h2 className="section__title">Sobre mí</h2>
                <p className="about__text">
                    Soy estudiante y me gusta aprender sobre tecnología y desarrollo de software.
                    Este portafolio reúne algunos de mis proyectos y las herramientas que he ido
                    practicando.
                </p>
                <a
                    className="btn btn__accent"
                    href="https://github.com/DogePra"
                    target="_blank"
                    rel="noreferrer"
                >
                    Ver GitHub
                </a>
            </div>
        </section>
    );
};

export default About;
