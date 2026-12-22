import React from 'react';

/**
 * Figma Component: Icon Button / Back (32:1608 / 55:1979)
 */
export function IconButtonBack({ onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go back"
      data-node-id="32:1608"
      className={`bg-[#f2f5fd] border border-[#bdc6d8] border-solid flex h-[45.6px] w-[45.4px] items-center justify-center rounded-[999px] shrink-0 cursor-pointer hover:bg-[#e8eefc] active:scale-95 transition ${className}`}
    >
      <span className="font-['Inter'] font-normal leading-none text-[20px] text-[#475569] text-center select-none">
        ←
      </span>
    </button>
  );
}
