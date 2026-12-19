import projects from '@db/projects.json';
import { getTechnologyInfo } from './technologies';
import type { Project, TechnologiesFilter } from './types';

type Args = {
  searchFilter: string;
  frontendFilter: TechnologiesFilter[];
  backendFilter: TechnologiesFilter[];
};

const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function filterData({ searchFilter, frontendFilter, backendFilter }: Args): Project[] {
  const terms = normalize(searchFilter.trim()).split(/\s+/).filter(Boolean);

  return projects
    .filter(project => {
      const stack = [...project.frontend, ...project.backend].map(key => getTechnologyInfo(key).label);
      const text = normalize(
        [project.title, project.description, project.en?.title, project.en?.description, ...stack].join(' '),
      );

      return (
        terms.every(term => text.includes(term)) &&
        frontendFilter.every(({ key }) => project.frontend.includes(key)) &&
        backendFilter.every(({ key }) => project.backend.includes(key))
      );
    })
    .reverse();
}
