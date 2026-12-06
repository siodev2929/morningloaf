// Pure rules for the bread reservation form (no React), so they can be checked on their own.

export type ReserveValues = {
  name: string;
  phone: string;
  bread: string;
  qty: string;
  date: string;
  agree: boolean;
};

export type ReserveField = keyof ReserveValues;
export type ReserveErrors = Partial<Record<ReserveField, string>>;

export const FIELD_ORDER: ReserveField[] = ["name", "phone", "bread", "qty", "date", "agree"];

const pad = (n: number) => String(n).padStart(2, "0");

/** Seoul calendar date and hour for a moment in time. */
export function seoulToday(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? "0");
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour") };
}

/** Earliest pickup date as YYYY-MM-DD: tomorrow before 18:00 Seoul time, the day after from 18:00. */
export function earliestPickup(now: Date) {
  const { year, month, day, hour } = seoulToday(now);
  const d = new Date(Date.UTC(year, month - 1, day + (hour < 18 ? 1 : 2)));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function parseDate(value: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return { month: d.getUTCMonth() + 1, day: d.getUTCDate(), weekday: d.getUTCDay() };
}

export function validateReserve(v: ReserveValues, now: Date): ReserveErrors {
  const errors: ReserveErrors = {};

  if (!v.name.trim()) errors.name = "이름을 적어 주세요";

  const phone = v.phone.trim();
  const digits = phone.replace(/-/g, "");
  if (!/^[0-9-]+$/.test(phone) || !/^\d{9,11}$/.test(digits)) errors.phone = "연락처를 확인해 주세요";

  if (!v.bread) errors.bread = "빵을 골라 주세요";

  const qty = v.qty.trim() === "" ? NaN : Number(v.qty);
  if (!Number.isInteger(qty) || qty < 1) errors.qty = "수량을 적어 주세요";
  else if (qty >= 20) errors.qty = "19개까지 예약받아요. 20개부터는 전화로";

  const parsed = parseDate(v.date);
  if (!parsed) errors.date = "날짜를 골라 주세요";
  else if (v.date < earliestPickup(now)) errors.date = "전날 오후 6시까지 예약받아요";
  else if (parsed.weekday === 1) errors.date = "월요일은 쉬어요";

  if (!v.agree) errors.agree = "동의가 필요해요";

  return errors;
}

/** "M월 D일" for a YYYY-MM-DD value. */
export function formatPickupDay(value: string) {
  const parsed = parseDate(value);
  return parsed ? `${parsed.month}월 ${parsed.day}일` : "";
}
