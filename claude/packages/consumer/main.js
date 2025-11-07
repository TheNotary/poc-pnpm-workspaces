import { getMessage } from '@my-scope/my-lib';

document.querySelector('#app').innerHTML = `
  <h1>${getMessage()}</h1>
  <p>Try editing packages/my-lib/src/index.js and watch this update automatically!</p>
`;
