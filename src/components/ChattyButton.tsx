import { useState } from 'react';
import type { ReactNode } from 'react';
import { burstFrom } from '../utils/burst';
import { play } from '../utils/sound';

/** Optional easter egg: a decoration that answers back when tapped. */
export default function ChattyButton({ lines, label, className = '', children, onTap }: {
  lines: readonly string[]; label: string; className?: string; children: ReactNode; onTap?: (count: number) => void;
}) {
  const [count, setCount] = useState(0);
  const tap = (event: React.MouseEvent<HTMLButtonElement>) => {
    const value = count >= lines.length ? 1 : count + 1;
    setCount(value); onTap?.(value); play('pop');
    if (value === lines.length) burstFrom(event.currentTarget);
  };
  return <span className={'chatty ' + className}>
    <button className="chatty-button" aria-label={label} onClick={tap}>{children}</button>
    <span className="chatty-line" role="status">{count > 0 && <span key={count}>{lines[count - 1]}</span>}</span>
  </span>;
}
