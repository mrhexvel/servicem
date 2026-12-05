import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("remont-samsung", "routes/brand.tsx", { id: "brand-samsung" }),
  route("remont-iphone", "routes/brand.tsx", { id: "brand-apple" }),
  route("remont-xiaomi", "routes/brand.tsx", { id: "brand-xiaomi" }),
] satisfies RouteConfig;
