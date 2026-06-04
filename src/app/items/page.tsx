import SectionTitle from "@/components/SectionTitle";

export const metadata = { title: "취급품목" };

const categories = [
  {
    name: "고철",
    items: ["생철", "중량고철", "경량고철", "선반철", "압축고철"],
  },
  {
    name: "비철금속",
    items: ["구리(동)", "황동(놋쇠)", "알루미늄", "아연", "납"],
  },
  {
    name: "스테인리스",
    items: ["STS 304", "STS 316", "STS 201"],
  },
  {
    name: "전선·전기제품",
    items: ["피복전선", "고압선", "동선", "통신선", "모터·변압기"],
  },
  {
    name: "폐지·박스",
    items: ["골판지(박스)", "신문지", "백상지", "잡지"],
  },
  {
    name: "기타",
    items: ["폐배터리", "공구·기계류", "스크랩 전반"],
  },
];

export default function ItemsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle
        eyebrow="Items"
        title="취급품목"
        description="아래 외 품목도 대부분 매입 가능합니다. 사진을 보내주시면 더 빠른 견적이 가능합니다."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div
            key={c.name}
            className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <h3 className="mb-3 border-b border-stone-100 pb-2 text-lg font-bold text-blue-700">
              {c.name}
            </h3>
            <ul className="space-y-1.5 text-stone-700">
              {c.items.map((i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
