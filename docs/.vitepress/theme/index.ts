// Custom theme extending VitePress default theme
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

export default {
    extends: DefaultTheme,
    enhanceApp({ app, router, siteData }) {
        // Register custom global components here if needed
        // app.component('MyComponent', MyComponent)
    }
} satisfies Theme
