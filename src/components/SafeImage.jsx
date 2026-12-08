import { useEffect, useState } from 'react';
import { FALLBACK_IMAGE } from '../utils.js';

/* <img> that swaps to the fallback once if the source fails to load. */
export default function SafeImage({ src, alt = '', ...rest }) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  return (
    <img
      src={current}
      alt={alt}
      onError={() => current !== FALLBACK_IMAGE && setCurrent(FALLBACK_IMAGE)}
      {...rest}
    />
  );
}
