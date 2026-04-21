const basicConfig = require('./rollup.config')
const replace = require('@rollup/plugin-replace')
const terser = require('@rollup/plugin-terser')

const umdBasePlugins = (basicConfig.plugins || []).filter(
  (plugin) => plugin && plugin.name !== 'exclude-dependencies-from-bundle'
)

module.exports = {
  ...basicConfig,
  output: {
    name: 'Comstorage',
    file: 'dist/index.umd.js',
    format: 'umd',
    exports: 'named',
    sourcemap: true,
    globals: {
      react: 'React',
      'react-dom': 'ReactDOM'
    },
    plugins: [terser()]
  },
  plugins: [
    replace({
      preventAssignment: true,
      'process.env.NODE_ENV': JSON.stringify('production')
    }),
    ...umdBasePlugins
  ],
  external: ['react', 'react-dom']
}