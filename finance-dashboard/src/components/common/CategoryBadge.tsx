import React from 'react';
import type { Category } from '../../types';
import { CATEGORY_META } from '../../types';
import { cn } from '../../lib/utils';

interface Props {
  category: Category;
  showDot?: boolean;
  className?: string;
}

const CategoryBadge: React.FC<Props> = ({ category, showDot = true, className }) => {
  const { color } = CATEGORY_META[category];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded px-1.5 py-0.5',
        'text-[10px] font-medium uppercase tracking-wide',
        className,
      )}
      style={{
        backgroundColor: `${color}12`,
        color,
        border: `1px solid ${color}22`,
      }}
    >
      {showDot && (
        <span
          className="w-1 h-1 rounded-full shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      {category}
    </span>
  );
};

export default CategoryBadge;
