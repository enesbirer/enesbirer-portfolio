export default function ProjectCard({ project, index, onOpenReadme }) {
  const numberLabel = String(index + 1).padStart(2, '0');
  const readmeLabel = project.readmeButtonLabel || 'README Görüntüle';

  return (
    <article id={project.id} className="project-card">
      <div className="project-card-header">
        <div className="project-title-row">
          <span className="project-index">{numberLabel}</span>
          <h2 className="project-title">{project.title}</h2>
          {project.status && (
            <span className="project-status">{project.status}</span>
          )}
        </div>
      </div>

      <p className="project-description">{project.description}</p>

      <ul className="tag-list project-tags" aria-label={`${project.title} teknolojileri`}>
        {project.technologies.map((tech) => (
          <li key={tech} className="tech-tag">
            {tech}
          </li>
        ))}
      </ul>

      <div className="project-actions">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            GitHub Deposu ↗
          </a>
        )}

        {project.modelUrl && (
          <a
            href={project.modelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            Model Deposu ↗
          </a>
        )}

        {project.appUrl && (
          <a
            href={project.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            {project.appLabel || 'Uygulamayı Aç ↗'}
          </a>
        )}

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onOpenReadme(project)}
        >
          {readmeLabel}
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            Canlı Demo ↗
          </a>
        )}
      </div>
    </article>
  );
}
