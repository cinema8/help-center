import nextra from 'nextra'
 
const withNextra = nextra({ 
 	search: false 
 })
 
// You can include other Next.js configuration options here, in addition to Nextra settings:
export default withNextra({
  // ... Other Next.js config options
   images: {
    // the footer's certificates and the newsletter form ask for quality 100
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "9090",
        pathname: "/**",
      },
      // Cinema8 assets
      {
        protocol: "https",
        hostname: "cinema8.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.cinema8.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/portal/:slug*",
        destination: "/",
        permanent: true
      },
      {
        source: "/is-cinema8-compatible-with-embedly-api",
        destination: "/",
        permanent: true
      },
      {
        source: "/conditional-action-element",
        destination: "/",
        permanent: true
      },
      {
        source: "/use-cinema8-to-grow-your-videos",
        destination: "/",
        permanent: true
      },
      {
        source: "/authentication-sso",
        destination: "/",
        permanent: true
      },
      {
        source: "/element-properties-common-features",
        destination: "/",
        permanent: true
      },
      // Developer and integration pages removed or merged on 2026-12-10 (MCP P7b, PLAN §14.4 #5, #7, #9, #10, #11)
      ...[
        ["/advanced-tools-for-developers/how-to-use-cinema8-data-api", "/advanced-tools-for-developers/rest-api"],
        ["/integrations-and-third-party-platforms/server-side-webhooks", "/integrations-and-third-party-platforms/webhooks"],
        ["/integrations-and-third-party-platforms/creating-new-webhook-in-detail", "/integrations-and-third-party-platforms/webhooks"],
        ["/integrations-and-third-party-platforms/tips-tricks-creating-new-webhook-in-detail", "/integrations-and-third-party-platforms/webhooks"],
        ["/integrations-and-third-party-platforms/how-to-use-server-side-web-hooks-to-inject-custom-variables-in-to-video", "/integrations-and-third-party-platforms/webhooks"],
        ["/integrations-and-third-party-platforms/how-to-use-webhook-parameters-in-interactive-videos", "/integrations-and-third-party-platforms/webhooks"],
        ["/integrations-and-third-party-platforms/using-webhooks-in-interaction-design", "/integrations-and-third-party-platforms/webhooks"],
        ["/design-advanced-interactivity/how-to-use-server-side-webhooks-to-inject-custom-variables-in-to-video", "/integrations-and-third-party-platforms/webhooks"],
        ["/integrations-and-third-party-platforms/reporting-with-api", "/analyze-and-optimise"],
        ["/integrations-and-third-party-platforms/javascript-web-hooks", "/advanced-tools-for-developers/javascript-api"],
        ["/integrations-and-third-party-platforms/integrating-cinema8-with-other-platforms", "/integrations-and-third-party-platforms/connecting-cinema8-with-other-platforms"],
      ].map(([source, destination]) => ({ source, destination, permanent: true }))
    ]
    
  },
})