import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

export const metadata = { title: "오시는길" };

export default function LocationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <SectionTitle eyebrow="Location" title="오시는길" />

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
        {site.mapEmbedUrl ? (
          <iframe
            src={site.mapEmbedUrl}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-[320px] items-center justify-center text-stone-500">
            지도 위치 (네이버/카카오 지도 iframe 주소를 site.ts 의 mapEmbedUrl 에 입력하세요)
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h3 className="mb-3 text-lg font-bold text-stone-900">주소 / 연락처</h3>
          <dl className="space-y-2 text-stone-700">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-stone-500">주소</dt>
              <dd>{site.address}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-stone-500">전화</dt>
              <dd>
                <a className="hover:underline" href={`tel:${site.phone.replace(/-/g, "")}`}>
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-stone-500">대표번호</dt>
              <dd>{site.tel}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h3 className="mb-3 text-lg font-bold text-stone-900">영업시간</h3>
          <p className="whitespace-pre-line leading-relaxed text-stone-700">
            {site.hours}
          </p>
        </div>
      </div>
    </div>
  );
}
