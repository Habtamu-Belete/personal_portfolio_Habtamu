const ProjectCard = ({ project }) => (
  <div className="card">
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <a href={project.link} className="card-link"><u>View Project Code</u></a>
  </div>
);
export default ProjectCard;