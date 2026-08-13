import { memo } from 'react';
import { PRIORITY_COLORS, PRIORITY_LABELS, STATUS_COLORS, STATUS_LABELS } from '../utils/constants';

const Badge = memo(({ type, value }) => {
  const colors = type === 'priority' ? PRIORITY_COLORS : STATUS_COLORS;
  const labels = type === 'priority' ? PRIORITY_LABELS : STATUS_LABELS;

  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[value]}`}>
      {labels[value]}
    </span>
  );
});

Badge.displayName = 'Badge';
export default Badge;
