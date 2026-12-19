import Card from '../../../commons/components/Card';
import Filter from '../../../commons/components/Filter';
import Pagination from '../../../commons/components/Pagination';
import { catalogMessages } from '../../../commons/catalogMessages';
import type { PortfolioLanguage } from 'src/i18n/portfolio';
import useProjects from './hooks/useProjects';
import './styles.css';

const Projects = () => {
  const language: PortfolioLanguage = document.documentElement.lang === 'en' ? 'en' : 'es';
  const copy = catalogMessages[language];
  const {
    filterSummary,
    totalItems,
    currentPage,
    currentItems,
    itemsPerPage,
    resetPage,
    handleChangePage,
    handleChangeItemsPerPage,
  } = useProjects();

  return (
    <>
      <Filter onApply={resetPage} language={language} />
      <p className="catalog-results" role="status">
        <strong>{copy.count(totalItems)}</strong>
        {filterSummary.length > 0 && <span>{filterSummary.join(' · ')}</span>}
      </p>

      {totalItems > 0 ? (
        <>
          <ul className="catalog-grid" aria-label={copy.projectList}>
            {currentItems.map(project => (
              <li key={project.id}>
                <Card project={project} language={language} />
              </li>
            ))}
          </ul>
          <Pagination
            language={language}
            currentPage={currentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            handleChangePage={handleChangePage}
            handleChangeItemsPerPage={handleChangeItemsPerPage}
          />
        </>
      ) : (
        <div className="catalog-empty">
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyDescription}</p>
        </div>
      )}
    </>
  );
};

export default Projects;
