
import React from 'react';

export const BackIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-9 3-3 3 3m-3 9-3-3 3-3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 17.25h16.5" />
  </svg>
);
