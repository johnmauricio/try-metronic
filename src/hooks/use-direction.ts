import { useEffect, useState } from 'react';

type Direction = 'ltr' | 'rtl';

const DIRECTION_KEY = 'direction';

export function useDirection() {
  const [direction, setDirection] = useState<Direction>(() => {
    const stored = localStorage.getItem(DIRECTION_KEY);
    return (stored as Direction) || 'ltr';
  });

  useEffect(() => {
    document.documentElement.setAttribute('dir', direction);
    localStorage.setItem(DIRECTION_KEY, direction);
  }, [direction]);

  const toggleDirection = () => {
    setDirection((prev) => (prev === 'ltr' ? 'rtl' : 'ltr'));
  };

  return { direction, setDirection, toggleDirection };
}
