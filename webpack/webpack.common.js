const webpack = require('webpack');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const LodashModuleReplacementPlugin = require('lodash-webpack-plugin');
const commonPaths = require('./paths');

module.exports = {
  entry: ['core-js/stable', commonPaths.entryPath],
  output: {
    path: commonPaths.outputPath,
    publicPath: '/',
    chunkFilename: '[id].[chunkhash].js',
    filename: '[name].[contenthash].js',
    libraryTarget: 'umd'
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        type: 'javascript/auto',
        loader: 'babel-loader',
        exclude: /(node_modules)/,
        options: {
          presets: ['@babel/preset-env'],
        },
      },
      {
        test: /\.html$/,
        exclude: /node_modules/,
        use: {
          loader: 'html-loader',
          options: { minimize: true },
        },
      },
    ],
  },
  plugins: [
    new webpack.ProgressPlugin(),
    new CleanWebpackPlugin({
      cleanOnceBeforeBuildPatterns: commonPaths.outputPath,
    }),
    new LodashModuleReplacementPlugin({
      cloning: true,
      currying: true,
      caching: true,
      collections: true,
      shorthands: true,
      paths: true,
      exotics: true
    }),
    new webpack.optimize.ModuleConcatenationPlugin(),
  ],
};
