export default defineAppConfig({
  ui: {
    colors: {
      primary: "fuchsia",
      neutral: "zinc",
    },
    pageHero: {
      slots: {
        root: "border-b border-default bg-muted",
        container: "max-w-5xl border-l border-r border-default bg-default",
      },
    },
    pageSection: {
      slots: {
        root: "border-b border-default bg-muted",
        container:
          "max-w-5xl border-l border-r border-default px-0 sm:px-0 lg:px-0 bg-default [&_table]:rounded-none! [&_th]:rounded-none! [&_td]:rounded-none! [&_th:first-child]:border-s-0! [&_td:first-child]:border-s-0! [&_th:last-child]:border-e-0! [&_td:last-child]:border-e-0!",
        features: "border-y border-default gap-px! bg-border",
      },
    },
    pageFeature: {
      slots: {
        root: "p-4 bg-default rounded-none",
      },
    },
    accordion: {
      slots: {
        root: "border-t border-b border-default",
        item: "px-4 sm:px-6 lg:px-8",
        button: "lg:py-8",
        label: "text-base font-medium",
      },
    },
    pageList: {
      base: "border-t border-b border-default",
    },
  },
  docus: {
    title: "Repix",
    description:
      "High-performance image transformation service built with TypeScript, Hono, and Sharp",
  },
  header: {
    title: "Repix",
    logo: {
      light: "/wordmark.png",
      dark: "/wordmark-dark.png",
      alt: "Repix Logo",
    },
  },
  github: {
    url: "https://github.com/bansal/repix",
    branch: "main",
  },
  socials: {
    x: "https://x.com/bansal_io",
  },
});
