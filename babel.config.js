module.exports = {
  env: {
    test: {
      presets: [
        [
          "@babel/preset-env",
          {
            modules: "commonjs",
            debug: false,
            targets: {
              node: "current",
            },
          },
        ],
        "@babel/preset-react",
      ],
      plugins: [
        "@babel/plugin-transform-runtime"
      ],
    },
    production: {
      presets: [
        [
          "@babel/preset-env",
          { useBuiltIns: "entry", corejs: 3
          }
        ],
        "@babel/preset-react",
      ],
      plugins: [
        "@babel/plugin-transform-runtime"
      ],
    },
    development: {
      presets: [
        [
          "@babel/preset-env",
          {
            modules: "commonjs",
            debug: true,
            useBuiltIns: "entry",
            corejs: 3,
          },
        ],
        "@babel/preset-react",
      ],
      plugins: [
        "@babel/plugin-transform-runtime"
      ],
    },
    unit: {
      presets: [
        [
          "@babel/preset-env",
          { useBuiltIns: "entry", corejs: 3
          }
        ],
        "@babel/preset-react",
      ],
      plugins: [
        "@babel/plugin-transform-runtime"
      ],
    },
    stage: {
      presets: [
        [
          "@babel/preset-env",
          { useBuiltIns: "entry", corejs: 3
          }
        ],
        "@babel/preset-react",
      ],
      plugins: [
        "@babel/plugin-transform-runtime"
      ],
    },
  },
};