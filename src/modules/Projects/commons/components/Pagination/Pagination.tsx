import { type FC } from 'react';
import type { PortfolioLanguage } from 'src/i18n/portfolio';
import { catalogMessages } from '../../catalogMessages';
import usePagination from './hooks/usePagination';
import classNames from 'classnames';
import './styles.css';
import ChevronLeftIcon from '@icons/ChevronLeftIcon';
import ChevronRightIcon from '@icons/ChevronRightIcon';

type Props = {
  language: PortfolioLanguage;
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  handleChangePage: (newCurrentPage: number) => void;
  handleChangeItemsPerPage: (newItemsPerPage: number) => void;
};

const Paginate: FC<Props> = ({
  language,
  currentPage,
  totalItems,
  itemsPerPage,
  handleChangePage,
  handleChangeItemsPerPage,
}) => {
  const copy = catalogMessages[language];
  const {
    arrayItemsPerPage,
    disabledFirstItem,
    disabledLastItem,
    arrayPage,
    handleChangePageFirstItem,
    handleChangePageLastItem,
  } = usePagination({
    currentPage,
    totalItems,
    itemsPerPage,
  });

  return (
    <nav className="pagination-container-root" aria-label={copy.pagination}>
      <div className="pagination-container">
        <button
          type="button"
          className={classNames('pagination-item', {
            'pagination-item--disabled': disabledFirstItem,
          })}
          aria-label={copy.previousPage}
          disabled={disabledFirstItem}
          onClick={() => handleChangePageFirstItem(handleChangePage)}
        >
          <ChevronLeftIcon styles={{ color: 'currentColor' }} />
        </button>
        {arrayPage.map(page => (
          <button
            type="button"
            className={classNames('pagination-item', {
              'pagination-item--active': Number(currentPage) === Number(page),
            })}
            key={page}
            aria-label={copy.goToPage(page)}
            aria-current={Number(currentPage) === Number(page) ? 'page' : undefined}
            onClick={() => handleChangePage(page)}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          className={classNames('pagination-item', {
            'pagination-item--disabled': disabledLastItem,
          })}
          aria-label={copy.nextPage}
          disabled={disabledLastItem}
          onClick={() => handleChangePageLastItem(handleChangePage)}
        >
          <ChevronRightIcon styles={{ color: 'currentColor' }} />
        </button>
      </div>

      <div className="items-per-page-control">
        <label className="items-per-page-label" htmlFor="items-per-page">
          {copy.perPage}
        </label>
        <select
          id="items-per-page"
          name="itemsPerPage"
          className="pagination-item-per-page"
          aria-label={copy.perPageLabel}
          value={itemsPerPage}
          onChange={e => handleChangeItemsPerPage(Number(e.target.value))}
        >
          {arrayItemsPerPage.map(itemPerPage => (
            <option key={itemPerPage} value={itemPerPage}>
              {itemPerPage}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
};

export default Paginate;
