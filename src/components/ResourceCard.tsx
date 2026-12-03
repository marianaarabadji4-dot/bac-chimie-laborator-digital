import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { OfficialResource } from '../types';

interface ResourceCardProps {
  resource: OfficialResource;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  return (
    <article className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-[#087E88] dark:text-[#4CE5CE]">
            {resource.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{resource.institution}</span>
          <span aria-hidden="true">·</span>
          <span>Clasele {resource.grades.join(', ')}</span>
        </div>

        <h3 className="mt-2.5 text-lg font-display font-bold text-slate-900 dark:text-white leading-snug">
          {resource.title}
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {resource.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E436B] flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          Link verificat ({resource.verifiedAt})
        </span>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#12365A] text-white hover:bg-[#087E88] transition-colors whitespace-nowrap shrink-0"
        >
          Accesează resursa
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
