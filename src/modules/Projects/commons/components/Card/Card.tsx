import type { Project } from '@utils/types';
import type { PortfolioLanguage } from 'src/i18n/portfolio';
import { catalogMessages } from '../../catalogMessages';
import TechnologySection from './ui/TechnologySection/TechnologySection';
import './styles.css';

const Card = ({ project, language }: { project: Project; language: PortfolioLanguage }) => {
  const copy = catalogMessages[language];
  const { frontend, backend, url, externalLink, urlRepository, image } = project;
  const { title, description } = language === 'en' ? (project.en ?? project) : project;
  const name = title.replace(/^\d+°\s*/, '');
  const technologies = [...new Set([...frontend, ...backend])];

  return (
    <article className="catalog-card">
      <a
        className="catalog-card-media"
        href={url}
        aria-label={copy.openProject(name)}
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
        <TechnologySection technologies={technologies} label={copy.technologies} />
        <div className="catalog-card-actions">
          <a
            className="project-action"
            href={url}
            aria-label={copy.openProject(name)}
            target={externalLink ? '_blank' : undefined}
            rel={externalLink ? 'noreferrer' : undefined}
          >
            {copy.open} <span aria-hidden="true">↗</span>
          </a>
          {urlRepository && (
            <a
              className="project-source"
              href={urlRepository}
              aria-label={copy.sourceFor(name)}
              target="_blank"
              rel="noreferrer"
            >
              {copy.source} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Card;
