import type { CSSProperties } from 'react';
import { getTechnologyInfo } from '@utils/technologies';
import './styles.css';

type Props = {
  technologies: string[];
  label: string;
};

const TechnologySection = ({ technologies, label }: Props) => {
  if (technologies.length === 0) return null;

  return (
    <ul className="catalog-card-tech" role="list" aria-label={label}>
      {technologies.map(key => {
        const { label, color, iconUrl } = getTechnologyInfo(key);
        const style: CSSProperties & { '--technology-color': string } = {
          '--technology-color': color,
        };

        return (
          <li className="technology-badge" key={key} style={style}>
            {iconUrl && (
              <img
                src={iconUrl}
                alt=""
                width="16"
                height="16"
                loading="lazy"
                decoding="async"
                onError={event => {
                  event.currentTarget.hidden = true;
                }}
              />
            )}
            <span>{label}</span>
          </li>
        );
      })}
    </ul>
  );
};

export default TechnologySection;
