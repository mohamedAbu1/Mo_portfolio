export default function manifest() {
  return {
    name: "codeify | Full-Stack Developer",
    short_name: "codeify",
    description: "Websites, mobile apps, and professional digital experiences by Mohamed Abu.",
    start_url: "/en",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0b0e12",
    theme_color: "#0b0e12",
    lang: "en",
    dir: "ltr",
    icons: [
      { src: "/icons/icon-192.svg", sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
      { src: "/icons/icon-512.svg", sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" },
    ],
  };
}
