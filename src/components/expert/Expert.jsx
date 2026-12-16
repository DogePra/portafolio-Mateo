import './Expert.css';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'MySQL'];

const Expert = () => {
    return (
        <section id="expert" className="expert">
            <div className="expert__container">
                <h2 className="section__title">Experticia</h2>
                <p className="expert__intro">Tecnologías y herramientas que he ido practicando:</p>
                <div className="expert__grid">
                    {skills.map((skill) => (
                        <div className="expert__card" key={skill}>
                            <span className="expert__icon" aria-hidden="true">&lt;/&gt;</span>
                            <h3 className="expert__name">{skill}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Expert;
