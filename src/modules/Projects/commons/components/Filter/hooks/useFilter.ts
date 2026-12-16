import { useEffect, useState } from 'react';
import { getTechnologiesByType } from '@utils/technologies';
import type { TechnologiesFilter } from '@utils/types';
import useProjectsStore from '@stores/projectsStore';

const frontendOptions = getTechnologiesByType('FRONTEND');
const backendOptions = getTechnologiesByType('BACKEND');

type Selection = {
  searchFilter: string;
  frontendFilter: TechnologiesFilter[];
  backendFilter: TechnologiesFilter[];
};

const emptySelection: Selection = { searchFilter: '', frontendFilter: [], backendFilter: [] };

const readSelection = (fallback: Selection) => {
  const params = new URLSearchParams(window.location.search);
  const hasFilters = ['search', 'frontendSearch', 'backendSearch'].some(key => params.has(key));
  if (!hasFilters) {
    return fallback;
  }

  const frontendKeys = (params.get('frontendSearch') ?? '').split(',');
  const backendKeys = (params.get('backendSearch') ?? '').split(',');

  return {
    searchFilter: params.get('search') ?? '',
    frontendFilter: frontendOptions.filter(({ key }) => frontendKeys.includes(key)),
    backendFilter: backendOptions.filter(({ key }) => backendKeys.includes(key)),
  };
};

const useFilter = (onApply: () => void) => {
  const [initial] = useState(() => {
    const { searchFilter, frontendFilter, backendFilter } = useProjectsStore.getState();
    return readSelection({ searchFilter, frontendFilter, backendFilter });
  });
  const [draft, setDraft] = useState(initial);

  useEffect(() => {
    useProjectsStore.setState(initial);

    const restoreFromHistory = () => {
      const selection = readSelection(emptySelection);
      setDraft(selection);
      useProjectsStore.setState(selection);
      onApply();
    };

    window.addEventListener('popstate', restoreFromHistory);
    return () => window.removeEventListener('popstate', restoreFromHistory);
  }, [initial, onApply]);

  const apply = (selection: Selection) => {
    const search = selection.searchFilter.trim();
    const url = new URL(window.location.href);
    const entries = {
      search,
      frontendSearch: selection.frontendFilter.map(({ key }) => key).join(','),
      backendSearch: selection.backendFilter.map(({ key }) => key).join(','),
    };
    for (const [key, value] of Object.entries(entries)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== window.location.href) window.history.pushState(null, '', url);
    useProjectsStore.setState({ ...selection, searchFilter: search });
    onApply();
  };

  const setTechnology = (
    group: 'frontendFilter' | 'backendFilter',
    technology: TechnologiesFilter,
    selected: boolean
  ) => {
    setDraft(previous => ({
      ...previous,
      [group]: selected
        ? [...previous[group], technology]
        : previous[group].filter(({ key }) => key !== technology.key),
    }));
  };

  return {
    draft,
    frontendOptions,
    backendOptions,
    setTechnology,
    setSearch: (searchFilter: string) => setDraft(previous => ({ ...previous, searchFilter })),
    submit: () => apply(draft),
    clear: () => {
      setDraft(emptySelection);
      apply(emptySelection);
    },
  };
};

export default useFilter;
