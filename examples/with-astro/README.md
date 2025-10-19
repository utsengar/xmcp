# Astro with xmcp Adapter

This example demonstrates how to integrate xmcp into an Astro application using the Astro adapter.

## Getting Started

First, install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:4321](http://localhost:4321) with your browser to see the result.

The MCP endpoint will be available at [http://localhost:4321/api/mcp](http://localhost:4321/api/mcp).

## Project Structure

- `src/pages/api/mcp.ts` - MCP API endpoint using the xmcp adapter
- `src/tools/get-weather.ts` - Example MCP tool that fetches weather data
- `src/utils/index.ts` - Utility functions for the weather tool
- `xmcp.config.ts` - xmcp configuration with Astro adapter

## Learn More

To learn more about Astro and xmcp:

- [Astro Documentation](https://docs.astro.build) - learn about Astro features and API
- [xmcp Documentation](https://xmcp.dev) - learn about xmcp and MCP servers

## Building for Production

To build the application for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun run build
```

Then preview the production build:

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
# or
bun preview
```

