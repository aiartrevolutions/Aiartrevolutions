import React from 'react';

const QuoraIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
    {...props}
  >
    <defs />
    <g fill="none" fillRule="evenodd">
      <circle cx="12" cy="12" r="12" fill="#B92B27" />
      <path
        fill="#FFF"
        d="M14.5 7.5c1.38 0 2.5 1.12 2.5 2.5 0 1.17-.73 2.16-1.76 2.41v1.69c0 .28-.22.5-.5.5h-1v3.2a.5.5 0 0 1-.85.37L10.1 15.9A4.5 4.5 0 0 1 9.5 8.5c0-1.93 1.57-3.5 3.5-3.5z"
      />
    </g>
  </svg>
);

export default QuoraIcon;
