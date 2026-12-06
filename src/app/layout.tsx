import type { Metadata } from "next";
import { Gowun_Batang } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./site.css";

const gowun = Gowun_Batang({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gowun",
});

const description = "마포 사워도우 빵집 모닝로프. 첫 빵은 아침 7시 30분에 나옵니다.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "모닝로프 | 마포 사워도우 빵집",
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "모닝로프",
    description,
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/photos/home-made-sour-dough-bread-1920.jpg", width: 1920, height: 1239 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={gowun.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var c=document.documentElement.classList;c.add('js');if(!location.hash)c.add('nav-top')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
