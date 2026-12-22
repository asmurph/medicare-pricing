/* eslint-disable */

'use strict';

const path = require('path');

module.exports = {
  root: path.resolve(__dirname, '../'),
  src: path.resolve(__dirname, '../', 'src'),
  outputPath: path.resolve(__dirname, '../', `build`),
  entryPath: path.resolve(__dirname, '../', 'src/index.js'),
  templatePath: path.resolve(__dirname, '../', 'public/index.html'),
  imagesFolder: `images`,
  cssFolder: `css`,
};
