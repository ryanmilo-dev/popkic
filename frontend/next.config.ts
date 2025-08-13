// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack (dev)
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              svgo: true,
              icon: true,
              svgoConfig: {
                plugins: [{ name: "preset-default", params: { overrides: { removeViewBox: false } } }],
              },
            },
          },
        ],
        as: "*.js", // tell Turbopack the loader outputs JS
      },
    },
  },

  // Webpack (prod builds or when dev falls back to webpack)
  webpack(config) {
    const fileLoaderRule: any = config.module.rules.find((rule: any) => rule.test?.test?.(".svg"));
    if (fileLoaderRule) fileLoaderRule.exclude = /\.svg$/i;

    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: [{ loader: "@svgr/webpack", options: { svgo: true, icon: true } }],
    });

    return config;
  },
};

export default nextConfig;
