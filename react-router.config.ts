import type { Config } from "@react-router/dev/config";

export default {
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,
  // Сайт работает за nginx: браузер шлёт форму с https://servicem.net, а до Node запрос
  // доходит по http. Без этого React Router считает заявку чужой и отвечает 400.
  allowedActionOrigins: ["servicem.net"],
} satisfies Config;
