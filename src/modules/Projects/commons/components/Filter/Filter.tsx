import { useState } from 'react';
import useFilter from './hooks/useFilter';
import './styles.css';

type Props = {
  onApply: () => void;
};

const Filter = ({ onApply }: Props) => {
  const [showTechnologies, setShowTechnologies] = useState(false);
  const { draft, frontendOptions, backendOptions, setSearch, setTechnology, submit, clear } =
    useFilter(onApply);
  const selectionCount = draft.frontendFilter.length + draft.backendFilter.length;
  const groups = [
    { field: 'frontendFilter', label: 'Frontend', options: frontendOptions },
    { field: 'backendFilter', label: 'Backend y datos', options: backendOptions },
  ] as const;

  return (
    <form
      className="catalog-filter"
      role="search"
      aria-label="Filtrar proyectos"
      onSubmit={event => {
        event.preventDefault();
        submit();
      }}
    >
      <div className="catalog-filter-bar">
        <label className="catalog-search">
          <span>Buscar proyectos</span>
          <input
            type="search"
            name="search"
            placeholder="Nombre, descripción o tecnología"
            value={draft.searchFilter}
            onChange={event => setSearch(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="catalog-filter-toggle"
          aria-controls="catalog-technologies"
          aria-expanded={showTechnologies}
          onClick={() => setShowTechnologies(open => !open)}
        >
          Tecnologías{selectionCount > 0 && ` (${selectionCount})`}
          <span aria-hidden="true">{showTechnologies ? '−' : '+'}</span>
        </button>
        <button type="submit" className="catalog-filter-submit">
          Buscar
        </button>
        <button type="button" className="catalog-filter-clear" onClick={clear}>
          Limpiar filtros
        </button>
      </div>
      <div className="catalog-technologies" id="catalog-technologies" hidden={!showTechnologies}>
        {groups.map(({ field, label, options }) => (
          <fieldset key={field}>
            <legend>{label}</legend>
            <div className="catalog-technology-options">
              {options.map(technology => (
                <label key={technology.key}>
                  <input
                    type="checkbox"
                    checked={draft[field].some(({ key }) => key === technology.key)}
                    onChange={event => setTechnology(field, technology, event.target.checked)}
                  />
                  {technology.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button type="submit" className="catalog-filter-submit">
          Aplicar filtros
        </button>
      </div>
    </form>
  );
};

export default Filter;
