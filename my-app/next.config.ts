/**
 * next.config.ts — Next.js framework configuration
 *
 * This file customizes how Next.js builds and runs your app.
 * `reactStrictMode: true` runs extra checks in development to catch bugs early.
 */
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.1.6:3000'], // your computer's LAN IP — the one your phone uses to reach the dev server
};

module.exports = nextConfig;
