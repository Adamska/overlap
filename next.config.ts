import type { NextConfig } from 'next';

const shaderRule = { loaders: ['raw-loader'], as: '*.js' };

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      '*.vert': shaderRule,
      '*.frag': shaderRule,
    },
  },
};

export default config;
