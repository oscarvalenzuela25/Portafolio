import { useState } from 'react';
import type { PortfolioLanguage } from 'src/i18n/portfolio';
import { catalogMessages } from '../../catalogMessages';
import useFilter from './hooks/useFilter';
import './styles.css';

type Props = {
  onApply: () => void;
  language: PortfolioLanguage;
};

const Filter = ({ onApply, language }: Props) => {
  const copy = catalogMessages[language];
  const [showTechnologies, setShowTechnologies] = useState(false);
  const { draft, frontendOptions, backendOptions, setSearch, setTechnology, submit, clear } =
    useFilter(onApply);
  const selectionCount = draft.frontendFilter.length + draft.backendFilter.length;
  const groups = [
    { field: 'frontendFilter', label: 'Frontend', options: frontendOptions },
    { field: 'backendFilter', label: copy.backend, options: backendOptions },
  ] as const;

  return (
    <form
      className="catalog-filter"
      role="search"
      aria-label={copy.filter}
      onSubmit={event => {
        event.preventDefault();
        submit();
      }}
    >
      <div className="catalog-filter-bar">
        <label className="catalog-search">
          <span>{copy.searchLabel}</span>
          <input
            type="search"
            name="search"
            placeholder={copy.searchPlaceholder}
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
          {copy.technologies}{selectionCount > 0 && ` (${selectionCount})`}
          <span aria-hidden="true">{showTechnologies ? '−' : '+'}</span>
        </button>
        <button type="submit" className="catalog-filter-submit">
          {copy.search}
        </button>
        <button type="button" className="catalog-filter-clear" onClick={clear}>
          {copy.clear}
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
          {copy.apply}
        </button>
      </div>
    </form>
  );
};

export default Filter;
