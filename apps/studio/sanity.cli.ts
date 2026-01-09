import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'cmx3srxi',
    dataset: 'production'
  },
  deployment: {
    appId: 'l50a9t80qb1tniby2nmdhfbj',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  }
})
