import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface FeedbackPanelProps {
  status: 'success' | 'warning' | 'info';
  title: string;
  message: string;
  children?: React.ReactNode;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  status,
  title,
  message,
  children,
}) => {
  const styles =
    status === 'success'
      ? {
          wrap: 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70',
          iconColor: 'text-emerald-700 dark:text-emerald-400',
          Icon: CheckCircle2,
          badge: 'CORECT',
        }
      : status === 'warning'
      ? {
          wrap: 'bg-amber-50/90 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/70',
          iconColor: 'text-amber-700 dark:text-amber-400',
          Icon: AlertTriangle,
          badge: 'NECESITĂ REVIZUIRE',
        }
      : {
          wrap: 'bg-sky-50/90 dark:bg-[#12365A]/60 border-sky-200 dark:border-[#1E436B]',
          iconColor: 'text-[#087E88] dark:text-[#4CE5CE]',
          Icon: Info,
          badge: 'INFORMAȚIE',
        };

  const { Icon } = styles;

  return (
    <div className={`rounded-xl border p-4 ${styles.wrap}`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${styles.iconColor}`} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-mono font-semibold tracking-wider ${styles.iconColor}`}>
              {styles.badge}
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h4>
          </div>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {message}
          </p>
          {children && <div className="mt-3">{children}</div>}
        </div>
      </div>
    </div>
  );
};
