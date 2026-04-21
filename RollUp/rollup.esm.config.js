const basicConfig = require('./rollup.config')

module.exports = {
  ...basicConfig,
  output: {
    file: 'dist/index.es.js',
    format: 'esm',
    sourcemap: true
  }
}