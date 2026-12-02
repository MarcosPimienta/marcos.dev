// What you offer. Each group renders as a collapsible section.
export const services: { id: string; title: string; items: string[] }[] = [
  {
    id: "configurators",
    title: "3D Product Configurators",
    items: [
      "Customers swap parts, colors and materials live, then add the exact build to cart",
      "Embedded in your store: Shopify, headless or custom checkout",
      "Rules that block incompatible options and keep pricing in sync",
      "Blender-to-glTF asset pipeline, optimized to load fast on phones",
      "Fixed-scope pilot: one product, core options, live on your site in a few weeks",
    ],
  },
  {
    id: "experiences",
    title: "Interactive 3D Product Pages & Launches",
    items: [
      "3D product viewers that replace static photo grids",
      "Launch and campaign microsites with real-time 3D scenes",
      "White-label 3D development for creative and e-commerce agencies",
      "Performance-conscious WebGL (Three.js, Babylon.js, React Three Fiber)",
    ],
  },
  {
    id: "geospatial",
    title: "3D Maps, Simulation & Digital Twins",
    items: [
      "Interactive 3D maps with geospatial layers and live data (Cesium, WebGL)",
      "Real-time digital twins combining sensor data with CAD models",
      "Mission-planning and operational dashboards with 3D overlays",
      "Custom data visualizations with particle and scene effects",
    ],
  },
  {
    id: "fullstack",
    title: "The Full Stack Behind It",
    items: [
      "React and TypeScript front ends, Node.js and Python APIs, PostgreSQL",
      "Payments, subscriptions, inventory and accounting integrations",
      "Authentication, security hardening and automated testing",
      "Deployment, monitoring and handoff documentation for your team",
    ],
  },
];
