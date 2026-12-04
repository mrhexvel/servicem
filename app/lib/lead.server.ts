/**
 * Обработка заявки с сайта.
 * Если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID — заявка уходит в Telegram.
 * Иначе пишется в лог сервера.
 *
 * Переменные берутся из окружения или из файла .env в корне проекта
 * (ни dev-сервер, ни react-router-serve сами .env не читают).
 */
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";

/** Настройки Telegram: переменная окружения важнее, иначе значение из .env (читается заново на каждую заявку). */
function telegramConfig() {
  let file: Record<string, string | undefined> = {};
  if (existsSync(".env")) {
    try {
      file = parseEnv(readFileSync(".env", "utf8"));
    } catch (e) {
      console.error("[lead] не удалось прочитать .env", e);
    }
  }
  const pick = (k: string) => process.env[k]?.trim() || file[k]?.trim() || "";
  return { token: pick("TELEGRAM_BOT_TOKEN"), chatId: pick("TELEGRAM_CHAT_ID") };
}

export async function handleLead(request: Request) {
  const fd = await request.formData();
  const val = (k: string) => String(fd.get(k) ?? "").trim().slice(0, 600);

  if (val("company")) return { ok: true }; // бот заполнил ловушку

  const phone = val("phone");
  if (phone.replace(/\D/g, "").length < 9) {
    return { ok: false, error: "Проверьте номер телефона — нужно минимум 9 цифр." };
  }

  const lead = {
    name: val("name"),
    phone,
    brand: val("brand"),
    model: val("model"),
    issue: val("issue"),
  };

  const { token, chatId } = telegramConfig();

  if (!token || !chatId) {
    console.info("[lead] Telegram не настроен, заявка только в логе:\n" + JSON.stringify(lead, null, 2));
    return { ok: true };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatLead(lead),
        parse_mode: "HTML",
        link_preview_options: { is_disabled: true },
      }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { description?: string };
      throw new Error(`Telegram ${res.status}: ${body.description ?? "unknown error"}`);
    }
    console.info(`[lead] заявка отправлена в Telegram (${phone})`);
    return { ok: true };
  } catch (e) {
    console.error("[lead] не удалось отправить", e);
    return { ok: false, error: "Не получилось отправить. Позвоните нам, пожалуйста." };
  }
}

/* ---------- Оформление сообщения для Telegram ---------- */

type Lead = { name: string; phone: string; brand: string; model: string; issue: string };

const BRAND_MARK: Record<string, string> = {
  Samsung: "🔵",
  Apple: "⚫️",
  Xiaomi: "🟠",
};

/** Экранирование для parse_mode=HTML: пользовательский текст не должен ломать разметку. */
const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function formatLead(l: Lead) {
  const when = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Bishkek",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  const device = [l.brand && `<b>${esc(l.brand)}</b>`, l.model && esc(l.model)].filter(Boolean).join(" · ");

  return [
    "🛠 <b>Новая заявка на ремонт</b>",
    "",
    `${BRAND_MARK[l.brand] ?? "⚪️"} ${device || "Устройство не указано"}`,
    "",
    `👤 ${l.name ? esc(l.name) : "<i>имя не указано</i>"}`,
    `📞 ${esc(l.phone)}`,
    "",
    "💬 <b>Что случилось</b>",
    l.issue ? `<blockquote>${esc(l.issue)}</blockquote>` : "<i>не описано — уточните по телефону</i>",
    "",
    `<i>🕒 ${when} · заявка с сайта</i>`,
  ].join("\n");
}
