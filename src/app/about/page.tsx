import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

export const metadata = { title: "회사소개" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <SectionTitle eyebrow="About" title="회사소개" />

      <p className="mb-8 text-lg leading-relaxed text-stone-700">
        {site.name}은 지역 주민·사업장과 함께 자원 재활용을 실천해 온 고물상입니다.
        고철·비철·폐지 등 모든 재활용 자원을 정직한 시세로 매입하며,
        깨끗하고 안전한 작업장 운영으로 환경 보호에 기여하고 있습니다.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h3 className="mb-3 text-lg font-bold text-stone-900">대표 인사말</h3>
          <p className="leading-relaxed text-stone-700">
            오랜 시간 한 자리에서 자원 재활용 사업을 이어오며 가장 중요하게
            여겨온 가치는 “정직”입니다. 한 분 한 분께 최고의 시세와 신뢰를
            드리겠습니다.
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <h3 className="mb-3 text-lg font-bold text-stone-900">사업장 정보</h3>
          <dl className="space-y-2 text-stone-700">
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-stone-500">상호</dt>
              <dd>{site.name}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-stone-500">대표</dt>
              <dd>{site.ceo}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-stone-500">사업자번호</dt>
              <dd>{site.businessNumber}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-stone-500">주소</dt>
              <dd>{site.address}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-stone-500">영업시간</dt>
              <dd className="whitespace-pre-line">{site.hours}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
