import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-stone-600 md:grid-cols-3">
        <div>
          <h3 className="mb-2 text-base font-bold text-stone-800">{site.name}</h3>
          <p>{site.tagline}</p>
        </div>
        <div className="space-y-1">
          <p><span className="text-stone-500">대표</span> &nbsp;{site.ceo}</p>
          <p><span className="text-stone-500">사업자등록번호</span> &nbsp;{site.businessNumber}</p>
          <p><span className="text-stone-500">주소</span> &nbsp;{site.address}</p>
        </div>
        <div className="space-y-1">
          <p><span className="text-stone-500">전화</span> &nbsp;<a className="hover:underline" href={`tel:${site.phone.replace(/-/g, "")}`}>{site.phone}</a></p>
          <p><span className="text-stone-500">대표번호</span> &nbsp;{site.tel}</p>
          <p><span className="text-stone-500">영업시간</span> &nbsp;<span className="whitespace-pre-line">{site.hours}</span></p>
        </div>
      </div>
      <div className="border-t border-stone-200 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
