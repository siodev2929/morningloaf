import Image from "next/image";
import { BakeRows, BakeStatus } from "./bake";
import { CopyAddress } from "./copy-address";
import { ReserveForm } from "./reserve-form";
import { NavState } from "./nav-state";
import { Reveal } from "./reveal";

const ADDRESS = "서울시 마포구 예시로 12, 1층";
const HOURS = "화–일 07:30–19:00 (소진 시 조기 마감), 월요일 휴무";

const SLOTS = [
  {
    time: "07:30",
    datetime: "07:30",
    photo: "/photos/home-made-sour-dough-bread-1920.jpg",
    alt: "아침 롤",
    breads: [
      { name: "아침 롤", note: "통밀 30% 식사빵", price: "2,800원" },
      { name: "아몬드 크루아상", note: "발효버터, 아몬드 크림", price: "5,200원" },
    ],
  },
  {
    time: "11:00",
    datetime: "11:00",
    photo: "/photos/french-boule-bread-1920.jpg",
    alt: "어두운 배경 앞 나무 도마 위 둥근 사워도우",
    breads: [
      { name: "컨트리 사워도우", note: "800g 한 덩이", price: "9,000원" },
      { name: "통밀 사워도우", note: "통밀 60%", price: "9,500원" },
    ],
  },
  {
    time: "15:00",
    datetime: "15:00",
    photo: "/photos/pain-de-campagne-1920.jpg",
    alt: "바구니에 담긴 캄파뉴",
    breads: [
      { name: "호밀 캄파뉴", note: "호밀 40%", price: "10,000원" },
      { name: "올리브 치아바타", note: "그린 올리브", price: "5,500원" },
    ],
  },
];

const SITE_URL = process.env.SITE_URL ?? "http://localhost:3000";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "모닝로프",
  address: {
    "@type": "PostalAddress",
    streetAddress: "예시로 12, 1층",
    addressLocality: "마포구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  telephone: "02-000-0000",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "07:30",
    closes: "19:00",
  },
  priceRange: "₩",
  url: SITE_URL,
};

const CREDITS = [
  { what: "반죽하는 손", who: "Shixart1985, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Baker_woman%27s_hands_kneading_bread_dough.jpg" },
  { what: "르방 병", who: "Janus Sandsgaard, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:Sourdough.jpg" },
  { what: "발효 바구니", who: "Naturpuur, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Lesachtaler_Brotherstellung,_Bread_making_in_the_Lesachtal_Valley_20.jpg" },
  { what: "아침 롤", who: "Tomascastelazo, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Home_made_sour_dough_bread.jpg" },
  { what: "사워도우", who: "Lehightrails, CC0", href: "https://commons.wikimedia.org/wiki/File:French_Boule_Bread.jpg" },
  { what: "캄파뉴", who: "Isasza, CC BY 3.0", href: "https://commons.wikimedia.org/wiki/File:Pain_de_campagne.jpg" },
];

function Sketch() {
  return (
    <svg
      className="sketch"
      viewBox="0 0 640 420"
      role="img"
      aria-label="약도. 예시역 2번 출구에서 예시로를 따라가다 예시로12길로 들어가면 모닝로프"
    >
      <line className="sketch__road" x1="0" y1="330" x2="640" y2="330" />
      <polyline className="sketch__alley" points="280,330 280,190 450,190 450,120" />
      <rect className="sketch__box" x="73" y="296" width="14" height="14" />
      <rect className="sketch__box" x="526" y="256" width="28" height="28" />
      <circle className="sketch__shop" cx="450" cy="120" r="11" />
      <text className="sketch__label" x="24" y="378">
        예시로
      </text>
      <text className="sketch__label" x="24" y="278">
        예시역 2번 출구
      </text>
      <text className="sketch__label" x="300" y="228">
        예시로12길
      </text>
      <text className="sketch__label" x="620" y="238" textAnchor="end">
        예시공영주차장
      </text>
      <text className="sketch__label sketch__label--shop" x="474" y="129">
        모닝로프
      </text>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#main">
        본문으로 건너뛰기
      </a>
      <nav className="topbar" aria-label="주요 메뉴">
        <div className="nav container">
          <a className="nav__mark" href="#top">
            모닝로프
          </a>
          <ul className="nav__links">
            <li className="nav__wide">
              <a href="#bake">빵 나오는 시간</a>
            </li>
            <li>
              <a href="#reserve">빵 예약</a>
            </li>
            <li>
              <a href="#visit">오시는 길</a>
            </li>
          </ul>
        </div>
      </nav>
      <NavState />
      <header className="hero" id="top">
        <div className="hero__media">
          <Image
            src="/photos/baker-hands-crop-2380.jpg"
            alt="어두운 방에서 밀가루 위 반죽을 치대는 손"
            fill
            preload
            sizes="100vw"
            className="hero__img"
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__inner container">
          <div className="hero__copy">
            <h1 className="hero__title" style={{ ["--i" as string]: 0 }}>
              18시간 저온 숙성해
              <br />
              매일 새벽에 굽습니다
            </h1>
            <p className="hero__lead" style={{ ["--i" as string]: 1 }}>
              마포 사워도우 빵집 모닝로프. 첫 빵은 아침 7시 30분에 나옵니다.
            </p>
            <div className="hero__actions" style={{ ["--i" as string]: 2 }}>
              <a className="btn btn--fill" href="#bake">
                빵 나오는 시간
              </a>
              <a className="hero__link" href="#visit">
                오시는 길
              </a>
            </div>
            <BakeStatus className="hero__status" style={{ ["--i" as string]: 3 }} />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="intro section container" aria-labelledby="intro-title">
          <div className="intro__text">
            <h2 id="intro-title" className="section__title" data-reveal>
              당일 생산 당일 판매
            </h2>
            <p className="intro__body" data-reveal style={{ ["--i" as string]: 1 }}>
              르방(천연발효종)으로만 발효합니다. 전날 오전에 반죽해 18시간 저온 숙성하고 새벽 4시 30분부터 굽습니다. 개량제와 방부제는 넣지
              않습니다. 하루 지난 빵은 팔지 않습니다.
            </p>
          </div>
          <figure className="intro__big" data-reveal>
            <div className="photo photo--tall">
              <Image
                src="/photos/sourdough-1920.jpg"
                alt="거품이 오른 르방이 담긴 유리병"
                fill
                sizes="(min-width: 60rem) 36vw, 100vw"
              />
            </div>
            <figcaption className="caption">매일 아침 밥 주는 르방</figcaption>
          </figure>
          <figure className="intro__small" data-reveal style={{ ["--i" as string]: 1 }}>
            <div className="photo photo--square">
              <Image
                src="/photos/proofing-baskets-1440.jpg"
                alt="발효 바구니에 담긴 반죽 여러 개"
                fill
                sizes="(min-width: 60rem) 28vw, 70vw"
              />
            </div>
            <figcaption className="caption">발효 바구니에 담은 반죽</figcaption>
          </figure>
        </section>

        <section className="bake" id="bake" aria-labelledby="bake-title">
          <div className="container">
            <div className="bake__head">
              <h2 id="bake-title" className="section__title" data-reveal>
                빵 나오는 시간
              </h2>
              <BakeStatus className="bake__status" />
            </div>
            <BakeRows slots={SLOTS} />
            <div className="bake__foot">
              <p className="bake__note">당일 물량 소진 시 조기 마감. 인기 빵은 오후에 품절될 수 있어요.</p>
              <a className="bake__reserve" href="#reserve">
                빵 예약하기
              </a>
            </div>
          </div>
        </section>

        <section className="reserve" id="reserve" aria-labelledby="reserve-title">
          <div className="reserve__inner section container">
            <div className="reserve__text">
              <h2 id="reserve-title" className="section__title" data-reveal>
                빵 예약
              </h2>
              <p className="reserve__lead" data-reveal style={{ ["--i" as string]: 1 }}>
                예약하신 빵은 따로 빼 둡니다. 전날 오후 6시까지 예약해 주세요.
              </p>
              <ul className="reserve__notes" data-reveal style={{ ["--i" as string]: 2 }}>
                <li>결제는 찾으실 때 매장에서</li>
                <li>예약한 빵은 당일 19시까지 보관</li>
              </ul>
            </div>
            <ReserveForm slots={SLOTS} />
          </div>
        </section>

        <section className="visit section container" id="visit" aria-labelledby="visit-title">
          <h2 id="visit-title" className="section__title visit__title" data-reveal>
            오시는 길
          </h2>
          <div className="visit__info" data-reveal style={{ ["--i" as string]: 1 }}>
            <dl className="facts">
              <div>
                <dt>주소</dt>
                <dd>
                  {ADDRESS}
                  <CopyAddress address={ADDRESS} />
                </dd>
              </div>
              <div>
                <dt>지하철</dt>
                <dd>예시역 2번 출구 도보 4분</dd>
              </div>
              <div>
                <dt>영업</dt>
                <dd>{HOURS}</dd>
              </div>
              <div>
                <dt>전화</dt>
                <dd>
                  <a href="tel:020000000">02-000-0000</a>
                </dd>
              </div>
              <div>
                <dt>매장</dt>
                <dd>좌석 6석</dd>
              </div>
              <div>
                <dt>주차</dt>
                <dd>주차 불가. 예시공영주차장 도보 3분</dd>
              </div>
            </dl>
          </div>
          <div className="visit__map" data-reveal>
            <Sketch />
          </div>
          <div className="order" id="order" data-reveal style={{ ["--i" as string]: 2 }}>
            <h3 className="order__title">단체 주문</h3>
            <p className="order__text">20개 이상은 3일 전까지 전화로 예약해 주세요. 답례품, 행사용 포장도 됩니다.</p>
            <a className="order__tel" href="tel:020000000">
              02-000-0000
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer__mark">모닝로프</p>
          <p className="footer__line">
            <span>{ADDRESS}</span>
            <span>{HOURS}</span>
            <a href="tel:020000000">02-000-0000</a>
          </p>
          <p className="footer__demo">포트폴리오용 데모 사이트이며 실제 업체가 아닙니다.</p>
          <ul className="footer__credits" data-credits>
            {CREDITS.map((c) => (
              <li key={c.what}>
                <a href={c.href} rel="noopener" target="_blank">
                  {c.what}: {c.who}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
      <Reveal />
    </>
  );
}
