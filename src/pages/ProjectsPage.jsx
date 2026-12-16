import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import ReadmeModal from '../components/ReadmeModal';
import {
  PROJECT_FILTERS,
  PROJECTS,
  SITE_CONFIG,
} from '../data/portfolioData';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const { hash } = useLocation();

  useEffect(() => {
    document.title = SITE_CONFIG.seo.projectsTitle;
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.domains.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="container page-content">
      <header className="projects-page-header">
        <Link to="/" className="back-link">
          ← Ana Sayfaya Dön
        </Link>
        <h1 className="page-title">Projeler</h1>
        <p className="page-lead">
          Backend, yapay zekâ, web ve mobil geliştirme alanlarında geliştirdiğim{' '}
          {PROJECTS.length} proje. Her projenin kaynak koduna ulaşabilir veya
          GitHub üzerindeki README dosyasını doğrudan bu sayfa içinde
          inceleyebilirsiniz.
        </p>

        <div className="filter-bar" role="group" aria-label="Proje alan filtresi">
          {PROJECT_FILTERS.map((filter) => {
            const count =
              filter.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.domains.includes(filter.id)).length;
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                className={isActive ? 'filter-btn filter-btn-active' : 'filter-btn'}
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>
      </header>

      <section className="projects-list" aria-label="Proje listesi">
        {filteredProjects.map((project) => {
          const originalIndex = PROJECTS.findIndex((p) => p.id === project.id);
          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={originalIndex}
              onOpenReadme={setSelectedProject}
            />
          );
        })}
      </section>

      <ReadmeModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
