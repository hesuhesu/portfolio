import { type ReactNode } from 'react';

interface MiniProgressProps {
  title?: string;
  count?: string | ReactNode;
  width: string;
  barColor: string;
  showHeader?: boolean;
}

const MiniProgress = ({
  title,
  count,
  width,
  barColor,
  showHeader = true,
}: MiniProgressProps) => {
  return (
    <article className="miniprogress_wrap">
      {showHeader && (
        <div className="flex_row_between align-items-end">
          <p className="progress_title">{title}</p>
          <div className="progress_count">{count}</div>
        </div>
      )}
      <div className="miniprogress">
        <div className="bar" style={{ width, background: barColor }} />
      </div>
    </article>
  );
};

export default MiniProgress;
