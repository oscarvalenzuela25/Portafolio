import { useCallback, useState } from 'react';
import useProjectsStore from '@stores/projectsStore';
import { filterData } from '@utils/filterData';

const scrollToCatalog = () => {
  document.getElementById('catalogo')?.scrollIntoView({ block: 'start' });
};

const useProjects = () => {
  const searchFilter = useProjectsStore(state => state.searchFilter);
  const frontendFilter = useProjectsStore(state => state.frontendFilter);
  const backendFilter = useProjectsStore(state => state.backendFilter);
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  const projects = filterData({ searchFilter, frontendFilter, backendFilter });
  const totalItems = projects.length;
  const currentPage = Math.min(page, Math.max(1, Math.ceil(totalItems / itemsPerPage)));
  const itemOffset = (currentPage - 1) * itemsPerPage;
  const currentItems = projects.slice(itemOffset, itemOffset + itemsPerPage);
  const labels = new Set([...frontendFilter, ...backendFilter].map(technology => technology.label));
  const filterSummary = [searchFilter.trim(), ...labels].filter(Boolean);

  const resetPage = useCallback(() => setPage(1), []);

  const handleChangePage = (pageSelected: number) => {
    setPage(pageSelected);
    scrollToCatalog();
  };

  const handleChangeItemsPerPage = (itemsPerPageSelected: number) => {
    setItemsPerPage(itemsPerPageSelected);
    resetPage();
    scrollToCatalog();
  };

  return {
    filterSummary,
    totalItems,
    currentPage,
    currentItems,
    itemsPerPage,
    resetPage,
    handleChangePage,
    handleChangeItemsPerPage,
  };
};

export default useProjects;
