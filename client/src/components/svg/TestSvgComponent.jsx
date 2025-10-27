import * as React from 'react';
const TestSvgComponent = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="8.848 6.438 30.304 35.124" {...props}>
    <g stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit={10}>
      <path
        fill="#FFF"
        d="M28.526 41.062h-13.84a5.339 5.339 0 0 1-5.338-5.339V12.277a5.339 5.339 0 0 1 5.339-5.34h13.839a5.339 5.339 0 0 1 5.338 5.34v23.446a5.339 5.339 0 0 1-5.338 5.339z"
      />
      <path fill="currentColor" d="M15.837 35.996h3.372M15.837 30.61h5.809" />
    </g>
    <g
      fill="none"
      stroke="#536DFE"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
    >
      <path d="M27.22 23.522h0c0 .94-.841 1.702-1.878 1.702H17.87c-1.037 0-1.878-.762-1.878-1.702v0c0-2.272 2.032-4.113 4.537-4.113h2.152c2.506 0 4.538 1.841 4.538 4.113z" />
      <circle cx={21.606} cy={14.617} r={2.865} />
    </g>
    <g stroke="#536DFE" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit={10}>
      <circle cx={32.106} cy={34.494} r={6.545} fill="#FFF" />
      <path fill="none" d="m29.573 34.524 1.669 1.669 3.397-3.398" />
    </g>
  </svg>
);
export default TestSvgComponent;
