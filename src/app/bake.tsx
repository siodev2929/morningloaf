"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

const DEFAULT_MESSAGE = "빵 나오는 시간 07:30, 11:00, 15:00";

type BakeState = { message: string; now: number | null; next: number | null; nextLabel: string };

const DEFAULT_STATE: BakeState = { message: DEFAULT_MESSAGE, now: null, next: null, nextLabel: "" };

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function seoulNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: WEEKDAYS.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function bakeState(date: Date): BakeState {
  const { day, minutes } = seoulNow(date);
  if (day === 1)
    return { message: "월요일 휴무. 화요일 7시 30분에 첫 빵 나와요", now: null, next: 0, nextLabel: "화요일 첫 빵" };
  if (minutes < 450) return { message: "첫 빵은 7시 30분에 나와요", now: null, next: 0, nextLabel: "오늘 첫 빵" };
  if (minutes < 660) return { message: "7시 30분 빵 나왔어요. 다음은 11시", now: 0, next: 1, nextLabel: "다음" };
  if (minutes < 900) return { message: "11시 빵 나왔어요. 다음은 오후 3시", now: 1, next: 2, nextLabel: "다음" };
  if (minutes < 1140) return { message: "오늘 마지막 빵 나왔어요. 소진 시 마감", now: 2, next: null, nextLabel: "" };
  const when = day === 0 ? "화요일" : "내일";
  return { message: `오늘 영업 끝났어요. ${when} 7시 30분에 첫 빵 나와요`, now: null, next: 0, nextLabel: `${when} 첫 빵` };
}

function useBakeState() {
  const [state, setState] = useState<BakeState>(DEFAULT_STATE);
  useEffect(() => {
    const tick = () => setState(bakeState(new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

export function BakeStatus({ className, style }: { className?: string; style?: CSSProperties }) {
  const { message } = useBakeState();
  const parts = message.split(". ");
  return (
    <p className={className} style={style}>
      {parts.map((part, i) => (
        <span key={part}>
          {part}
          {i < parts.length - 1 ? ". " : ""}
        </span>
      ))}
    </p>
  );
}

type Bread = { name: string; note: string; price: string };
type Slot = { time: string; datetime: string; photo: string; alt: string; breads: Bread[] };

export function BakeRows({ slots }: { slots: Slot[] }) {
  const { now, next, nextLabel } = useBakeState();
  return (
    <ol className="bake__rows">
      {slots.map((slot, i) => (
        <li key={slot.time} className="bake__row" data-now={now === i || undefined} data-reveal>
          <div className="bake__when">
            <p className="bake__time">
              <time dateTime={slot.datetime}>{slot.time}</time>
            </p>
            {now === i && (
              <div className="bake__mark">
                <p className="bake__mark-now">나왔어요</p>
                <p className="bake__mark-note">소진 시 조기 마감</p>
              </div>
            )}
            {next === i && nextLabel && (
              <div className="bake__mark">
                <p className="bake__mark-next">{nextLabel}</p>
              </div>
            )}
          </div>
          <div className="photo bake__photo">
            <Image src={slot.photo} alt={slot.alt} fill sizes="(min-width: 60rem) 30vw, 100vw" />
          </div>
          <ul className="bake__breads">
            {slot.breads.map((b) => (
              <li key={b.name} className="bread">
                <h3 className="bread__name">{b.name}</h3>
                <p className="bread__note">{b.note}</p>
                <p className="bread__price">{b.price}</p>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
