import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

const features = [
  {
    title: "정직한 시세",
    desc: "당일 시세를 그대로 적용하고, 계근부터 정산까지 투명하게 처리합니다.",
  },
  {
    title: "당일 방문 매입",
    desc: "전화 한 통이면 차량이 직접 방문해 상하차까지 도와드립니다.",
  },
  {
    title: "모든 자원 매입",
    desc: "고철·비철·스테인리스·전선·폐지 등 종류 구분 없이 매입합니다.",
  },
];

const items = [
  { name: "고철", emoji: "⚙️" },
  { name: "비철", emoji: "🔩" },
  { name: "스테인리스", emoji: "🪙" },
  { name: "전선", emoji: "🔌" },
  { name: "폐지·박스", emoji: "📦" },
  { name: "고압선·구리", emoji: "🧵" },
];

const gallery = [
  { src: "https://loremflickr.com/800/800/scrap,metal/all?lock=21", alt: "고철 적재" },
  { src: "https://loremflickr.com/800/800/steel,industry/all?lock=22", alt: "재활용 야적장" },
  { src: "https://loremflickr.com/800/800/copper,wire/all?lock=23", alt: "동선 분리" },
  { src: "https://loremflickr.com/800/800/truck,industrial/all?lock=24", alt: "운반 차량" },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image
          src="https://loremflickr.com/1920/900/steel,factory,industry/all?lock=11"
          alt=""
          fill
          priority
          unoptimized
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:py-32">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
            {site.shortName}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {site.tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-stone-200">
            {site.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${site.phone.replace(/-/g, "")}`}
              className="rounded-md bg-blue-600 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-blue-700"
            >
              📞 {site.phone} 전화상담
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white/40 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              온라인 견적 문의
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          eyebrow="Why Us"
          title="저희가 선택받는 이유"
          description="오랜 현장 노하우로 한 분 한 분 신뢰를 쌓아왔습니다."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h3 className="mb-2 text-lg font-bold text-stone-900">{f.title}</h3>
              <p className="text-stone-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionTitle
            eyebrow="Items"
            title="주요 취급품목"
            description="아래 외 품목도 매입 가능하니 편하게 문의 주세요."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {items.map((it) => (
              <div
                key={it.name}
                className="flex flex-col items-center rounded-lg bg-white p-5 text-center shadow-sm"
              >
                <span className="text-3xl">{it.emoji}</span>
                <span className="mt-2 font-semibold text-stone-800">{it.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/items"
              className="inline-block rounded-md bg-stone-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-900"
            >
              전체 품목 보기 →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          eyebrow="Gallery"
          title="작업 현장"
          description="깨끗하고 안전한 작업장에서 정직하게 일합니다."
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.map((g) => (
            <div
              key={g.src}
              className="relative aspect-square overflow-hidden rounded-lg bg-stone-200"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                unoptimized
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-stone-400">
          * 이미지는 임시 예시이며, 실제 사업장 사진으로 교체 예정입니다.
        </p>
      </section>

      <section className="bg-blue-600">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white">
              지금 바로 시세를 확인해 보세요
            </h2>
            <p className="mt-1 text-blue-100">영업시간 내 전화 즉시 응답</p>
          </div>
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className="rounded-md bg-white px-6 py-3 text-base font-bold text-blue-700 hover:bg-blue-50"
          >
            📞 {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
