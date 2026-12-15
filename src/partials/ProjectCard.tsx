import type { ReactNode } from 'react';

import { sortTags } from '@/utils/tags';

type LinkEntry = { label: string; href: string };

type Props = {
  id: string;
  name: string;
  challenge: string;
  solution: ReactNode;
  win?: string;
  img: { src: string; alt: string };
  tags: string[];
  links?: LinkEntry[];
  collaboration?: ReactNode;
};

const ProjectCard = ({
  id,
  name,
  challenge,
  solution,
  win,
  img,
  tags,
  links,
  collaboration,
}: Props) => (
  <div
    id={id}
    className="project-card flex scroll-mt-6 flex-col gap-6 border-t border-slate-700 pt-8 md:flex-row"
    data-tags={tags.join('|')}
  >
    <div className="w-full shrink-0 md:w-36">
      <img
        className="h-24 w-24 object-contain md:h-36 md:w-36"
        src={img.src}
        alt={img.alt}
        loading="lazy"
      />
    </div>
    <div className="flex flex-col gap-3">
      <h3 className="text-xl font-semibold text-gray-100">{name}</h3>
      <p className="font-medium text-gray-200">{challenge}</p>
      <div className="text-sm text-gray-300">{solution}</div>
      {win && <p className="text-sm text-gray-300">{win}</p>}
      {collaboration && (
        <p className="text-sm text-gray-300">With {collaboration}</p>
      )}
      {links && links.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {links.map(({ label, href }) => (
            <a
              key={href}
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label} »
            </a>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {sortTags(tags).map((label) => (
          <button
            key={label}
            type="button"
            className="tag"
            data-tag={label}
            aria-pressed="false"
            title={`Show projects tagged ${label}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export { ProjectCard };
