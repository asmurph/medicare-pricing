/* eslint-disable import/no-mutable-exports */
import { devGlobalVars } from './env.development';
import { testGlobalVars } from './env.test';
import { prodGlobalVars } from './env.prod';
import { unitGlobalVars } from './env.unit';

let envConfig = {};

/**
 * ENV_VAR is a global variable set by the server.js
*/
switch (ENV_VAR) {
    case 'development':
        envConfig = devGlobalVars;
        break;
    case 'test':
        envConfig = testGlobalVars;
        break;
    case 'production':
        envConfig = prodGlobalVars;
        break;
    case 'unit':
        envConfig = unitGlobalVars;
        break;
    default:
        envConfig = devGlobalVars;
}

export { envConfig };