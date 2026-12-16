import { useState } from 'react';
import './Projects.css';

const projectsData = [
    {
        title: 'Portafolio web',
        tech: 'React',
        description:
            'Sitio personal hecho con React para mostrar mis proyectos y practicar componentes.',
    },
    {
        title: 'Sistema académico con login',
        tech: 'Java, JDBC, MySQL',
        description:
            'Aplicación de escritorio con inicio de sesión y conexión a base de datos para gestionar información académica.',
    },
    {
        title: 'ParqueFauna',
        tech: 'Java POO',
        description:
            'Proyecto en Java para practicar programación orientada a objetos modelando un parque de fauna.',
    },
];

const ProjectCard = ({ project }) => {
    const [showMore, setShowMore] = useState(false);

    return (
        <article className="project__card">
            <h3 className="project__title">{project.title}</h3>
            <p className="project__tech">{project.tech}</p>
            {showMore && <p className="project__description">{project.description}</p>}
            <button
                className="project__btn"
                onClick={() => setShowMore((prev) => !prev)}
                type="button"
            >
                {showMore ? 'Ver menos' : 'Ver más'}
            </button>
        </article>
    );
};

const Projects = () => {
    return (
        <section id="portfolio" className="projects">
            <div className="projects__container">
                <h2 className="section__title section__title--light">Proyectos</h2>
                <div className="projects__grid">
                    {projectsData.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
