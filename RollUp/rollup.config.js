const typescript = require('rollup-plugin-typescript2')
const { nodeResolve } = require('@rollup/plugin-node-resolve')
const commonjs = require('@rollup/plugin-commonjs')
const json = require('@rollup/plugin-json')
const sass = require('rollup-plugin-sass')
const excludeDependenciesFromBundle = require('rollup-plugin-exclude-dependencies-from-bundle')

module.exports = {
  input: 'src/index.tsx',
  output: [
    {
      file: 'dist/index.js',
      format: 'esm',
      sourcemap: true
    },
    {
      file: 'dist/index.cjs',
      format: 'cjs',
      sourcemap: true,
      exports: 'named'
    }
  ],
  plugins: [
    excludeDependenciesFromBundle(),
    nodeResolve({
      extensions: ['.mjs', '.js', '.jsx', '.json', '.node', '.ts', '.tsx']
    }),
    commonjs(),
    json(),
    typescript({
      tsconfig: './tsconfig.build.json',
      useTsconfigDeclarationDir: true,
      clean: true
    }),
    sass({ output: 'dist/index.css' })
  ]
}

