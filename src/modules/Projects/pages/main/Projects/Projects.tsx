import Card from '../../../commons/components/Card';
import Filter from '../../../commons/components/Filter';
import Pagination from '../../../commons/components/Pagination';
import useProjects from './hooks/useProjects';
import './styles.css';

const Projects = () => {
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
      <Filter onApply={resetPage} />
      <p className="catalog-results" role="status">
        <strong>{totalItems === 1 ? '1 proyecto' : `${totalItems} proyectos`}</strong>
        {filterSummary.length > 0 && <span>{filterSummary.join(' · ')}</span>}
      </p>

      {totalItems > 0 ? (
        <>
          <ul className="catalog-grid" aria-label="Listado de proyectos">
            {currentItems.map(project => (
              <li key={project.id}>
                <Card project={project} />
              </li>
            ))}
          </ul>
          <Pagination
            currentPage={currentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            handleChangePage={handleChangePage}
            handleChangeItemsPerPage={handleChangeItemsPerPage}
          />
        </>
      ) : (
        <div className="catalog-empty">
          <h3>No encontramos proyectos</h3>
          <p>Prueba con otra búsqueda o quita algún filtro de tecnología.</p>
        </div>
      )}
    </>
  );
};

export default Projects;
