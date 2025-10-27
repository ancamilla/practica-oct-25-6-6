import * as React from 'react';
const EditSvgComponent = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} fill="white" {...props}>
    <g clipPath="url(#a)">
      <path
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12.24.5 13.5 1.76 9 10 .8a1 1 0 0 1 1.43 0l1.77 1.78a1.001 1.001 0 0 1 0 1.42L5 12.24Z"
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default EditSvgComponent;
