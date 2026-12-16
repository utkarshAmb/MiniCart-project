import { useRef } from 'react';
import { useMagnetic } from '../hooks/useMagnetic.js';

/* Wraps any control so it follows the pointer slightly. Purely visual. */
export default function Magnetic({ children, block = false }) {
  const ref = useRef(null);
  useMagnetic(ref);
  return (
    <span ref={ref} className={block ? 'magnet magnet-block' : 'magnet'}>
      {children}
    </span>
  );
}
