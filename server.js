const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const packageJson = require('./package.json');
const { expressCspHeader, SELF, INLINE, NONE, EVAL } = require('express-csp-header');

const app = express();

const responseHeaders = (req, res, next) => {
  res.set({
    "Cache-Control": "private, no-cache",
    Pragma: "no-cache",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "Origin-Agent-Cluster": "?1",
    "X-DNS-Prefetch-Control": "off",
    "X-Permitted-Cross-Domain-Policies": "none",
    "X-XSS-Protection": "1; mode=block",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  });
  next();
};
app.use(express.static(path.join(__dirname, 'build'), {
  index: false,
  dotfiles: 'deny',
  setHeaders: (res, path, stat) => {
    res.set({
      'Cache-Control': 'private, no-cache',
      Pragma: 'no-cache',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'Origin-Agent-Cluster': '?1',
      'X-DNS-Prefetch-Control': 'off',
      'X-Permitted-Cross-Domain-Policies': 'none',
      'X-XSS-Protection': '1; mode=block',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    });
  }
}));

app.use(expressCspHeader({
  directives: {
    'base-uri': [SELF],
    'object-src': [NONE],
    'script-src': [SELF, EVAL, INLINE],
    'style-src': [SELF, INLINE]
  }
}));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());
app.disable("x-powered-by");
app.use(responseHeaders);

const currentTime = Date.now();
const port = process.env.PORT;

app.get('/*', (req, res) => {  res.sendFile(path.join(__dirname, 'build', 'index.html'));});

app.listen(port, () => {
  console.log(
    `Server ${packageJson.name} version ${packageJson.version} listening on ${port}. Startup took ${Date.now() - currentTime} milliseconds.`
  );
});

module.exports = app;
