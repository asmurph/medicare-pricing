/* eslint-disable */

'use strict';

const common = require('./webpack/webpack.common.js');
const { merge } = require('webpack-merge');

let envConfig = {};

switch (process.env.NODE_ENV) {
  case 'development':
    envConfig = require(`./webpack/webpack.dev.js`);
    break;
  default:
    envConfig = require(`./webpack/webpack.prod.js`);
}

module.exports = merge(common, envConfig);
