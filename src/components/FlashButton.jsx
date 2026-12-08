import { useEffect, useRef, useState } from 'react';

/* Button that briefly shows a confirmation label after a click. */
export default function FlashButton({ label, flashLabel, duration, onClick, className, disabled, ...rest }) {
  const [flashing, setFlashing] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = (e) => {
    onClick?.(e);
    setFlashing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFlashing(false), duration);
  };

  return (
    <button type="button" className={className} disabled={flashing || disabled} onClick={handleClick} {...rest}>
      {flashing ? flashLabel : label}
    </button>
  );
}
