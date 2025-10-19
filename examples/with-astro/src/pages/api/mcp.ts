import { xmcpHandler } from "@xmcp/adapter";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ request }) => {
  return xmcpHandler(request);
};

export const POST: APIRoute = async ({ request }) => {
  return xmcpHandler(request);
};

