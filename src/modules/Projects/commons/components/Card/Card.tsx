import type { Project } from '@utils/types';
import { getTechnologyInfo } from '@utils/technologies';
import './styles.css';

const Card = ({ project }: { project: Project }) => {
  const { title, description, frontend, backend, url, externalLink, urlRepository, image } = project;
  const name = title.replace(/^\d+°\s*/, '');
  const technologies = [...new Set([...frontend, ...backend])];

  return (
    <article className="catalog-card">
      <a
        className="catalog-card-media"
        href={url}
        aria-label={`Abrir ${name}`}
        target={externalLink ? '_blank' : undefined}
        rel={externalLink ? 'noreferrer' : undefined}
      >
        <span className="catalog-image-fallback" aria-hidden="true">{name}</span>
        <img
          src={image}
          alt=""
          width="640"
          height="400"
          loading="lazy"
          decoding="async"
          onError={event => { event.currentTarget.hidden = true; }}
        />
      </a>
      <div className="catalog-card-body">
        <h3>{name}</h3>
        {description && <p>{description}</p>}
        <ul className="catalog-card-tech" aria-label="Tecnologías">
          {technologies.map(key => (
            <li key={key}>{getTechnologyInfo(key).label}</li>
          ))}
        </ul>
        <div className="catalog-card-actions">
          <a
            className="project-action"
            href={url}
            aria-label={`Abrir proyecto ${name}`}
            target={externalLink ? '_blank' : undefined}
            rel={externalLink ? 'noreferrer' : undefined}
          >
            Abrir proyecto <span aria-hidden="true">↗</span>
          </a>
          {urlRepository && (
            <a
              className="project-source"
              href={urlRepository}
              aria-label={`Ver código de ${name}`}
              target="_blank"
              rel="noreferrer"
            >
              Código <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Card;
