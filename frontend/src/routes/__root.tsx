// src/routes/__root.tsx
import { OpenAPI } from "@/client";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import React, { Suspense } from "react";
import NotFound from "@/components/Common/NotFound";

// 🔧 One-time API client config
OpenAPI.BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
// Only set TOKEN if we actually have one
const existingToken = localStorage.getItem("access_token");
if (existingToken) {
  OpenAPI.TOKEN = existingToken; // string
}

const loadDevtools = () =>
  Promise.all([
    import("@tanstack/router-devtools"),
    import("@tanstack/react-query-devtools"),
  ]).then(([routerDevtools, reactQueryDevtools]) => {
    return {
      default: () => (
        <>
          <routerDevtools.TanStackRouterDevtools />
          <reactQueryDevtools.ReactQueryDevtools />
        </>
      ),
    };
  });

const TanStackDevtools =
  process.env.NODE_ENV === "production" ? () => null : React.lazy(loadDevtools);

export const Route = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Suspense>
        <TanStackDevtools />
      </Suspense>
    </>
  ),
  notFoundComponent: () => <NotFound />,
});
