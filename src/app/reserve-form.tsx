"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  FIELD_ORDER,
  earliestPickup,
  formatPickupDay,
  validateReserve,
  type ReserveErrors,
  type ReserveField,
  type ReserveValues,
} from "./reserve-rules";

type ReserveSlot = { time: string; breads: { name: string; price: string }[] };

const EMPTY: ReserveValues = { name: "", phone: "", bread: "", qty: "1", date: "", agree: false };

export function ReserveForm({ slots }: { slots: ReserveSlot[] }) {
  const [values, setValues] = useState<ReserveValues>(EMPTY);
  const [errors, setErrors] = useState<ReserveErrors>({});
  const [result, setResult] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const refs = useRef<Partial<Record<ReserveField, HTMLInputElement | HTMLSelectElement | null>>>({});

  useEffect(() => {
    const tick = () => setMinDate(earliestPickup(new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const breads = slots.flatMap((slot) => slot.breads.map((b) => ({ ...b, time: slot.time })));
  const picked = breads.find((b) => b.name === values.bread);

  const set = <K extends ReserveField>(key: K, value: ReserveValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setResult("");
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const now = new Date();
    setMinDate(earliestPickup(now));
    const found = validateReserve(values, now);
    setErrors(found);
    const first = FIELD_ORDER.find((f) => found[f]);
    if (first) {
      setResult("");
      refs.current[first]?.focus();
      return;
    }
    setResult(
      `데모 사이트라 실제로 전송되지는 않았습니다. 입력하신 내용: ${values.name.trim()} 님, ${formatPickupDay(values.date)} ${picked?.time ?? ""} 픽업, ${values.bread} ${Number(values.qty)}개`,
    );
  };

  const fieldProps = (key: ReserveField, extraDescribedBy?: string) => ({
    id: `reserve-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": [extraDescribedBy, `reserve-${key}-error`].filter(Boolean).join(" "),
  });

  const error = (key: ReserveField) => (
    <p className="field__error" id={`reserve-${key}-error`}>
      {errors[key] ?? ""}
    </p>
  );

  return (
    <form className="reserve__form" noValidate data-endpoint="" onSubmit={onSubmit}>
      <div className="field">
        <label className="field__label" htmlFor="reserve-name">
          이름
        </label>
        <input
          {...fieldProps("name")}
          ref={(el) => {
            refs.current.name = el;
          }}
          className="field__control"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
        />
        {error("name")}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="reserve-phone">
          연락처
        </label>
        <input
          {...fieldProps("phone")}
          ref={(el) => {
            refs.current.phone = el;
          }}
          className="field__control"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
        {error("phone")}
      </div>

      <div className="field field--wide" data-error={errors.bread ? "" : undefined}>
        <label className="field__label" htmlFor="reserve-bread">
          빵
        </label>
        <select
          {...fieldProps("bread", "reserve-bread-help")}
          ref={(el) => {
            refs.current.bread = el;
          }}
          className="field__control"
          value={values.bread}
          onChange={(e) => set("bread", e.target.value)}
        >
          <option value="">빵을 골라 주세요</option>
          {breads.map((b) => (
            <option key={b.name} value={b.name}>
              {b.name} {b.price}
            </option>
          ))}
        </select>
        <p className="field__help" id="reserve-bread-help">
          {picked ? `${picked.time}부터 픽업` : ""}
        </p>
        {error("bread")}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="reserve-qty">
          수량
        </label>
        <input
          {...fieldProps("qty")}
          ref={(el) => {
            refs.current.qty = el;
          }}
          className="field__control"
          type="number"
          inputMode="numeric"
          min={1}
          max={19}
          value={values.qty}
          onChange={(e) => set("qty", e.target.value)}
        />
        {error("qty")}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="reserve-date">
          픽업 날짜
        </label>
        <input
          {...fieldProps("date")}
          ref={(el) => {
            refs.current.date = el;
          }}
          className="field__control"
          type="date"
          min={minDate}
          value={values.date}
          onChange={(e) => set("date", e.target.value)}
        />
        {error("date")}
      </div>

      <div className="field field--wide">
        <label className="field__check">
          <input
            {...fieldProps("agree")}
            ref={(el) => {
              refs.current.agree = el;
            }}
            type="checkbox"
            checked={values.agree}
            onChange={(e) => set("agree", e.target.checked)}
          />
          <span>예약 확인을 위한 이름·연락처 수집에 동의합니다. 픽업 7일 뒤 삭제.</span>
        </label>
        {error("agree")}
      </div>

      <div className="field field--wide">
        <button type="submit" className="btn btn--line reserve__submit">
          예약 보내기
        </button>
      </div>

      <p className="reserve__result field--wide" aria-live="polite">
        {result}
      </p>
    </form>
  );
}
