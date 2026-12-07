import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  css: ['app.sass'],
  extras: ['roboto-font', 'material-icons'],

  build: {
    vueRouterMode: 'hash',
  },

  devServer: {
    open: true,
  },

  framework: {
    config: {},
    plugins: [],
  },
}))
