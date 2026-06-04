import SectionTitle from "@/components/SectionTitle";

export const metadata = { title: "시세안내" };

// 시세는 매일 변동되므로 운영자가 이 배열만 수정하면 됩니다.
const prices = [
  { name: "생철", unit: "kg", price: "450원" },
  { name: "중량고철", unit: "kg", price: "380원" },
  { name: "경량고철", unit: "kg", price: "280원" },
  { name: "구리(동)", unit: "kg", price: "11,500원" },
  { name: "황동", unit: "kg", price: "7,200원" },
  { name: "알루미늄", unit: "kg", price: "2,400원" },
  { name: "스테인리스 304", unit: "kg", price: "2,100원" },
  { name: "피복전선", unit: "kg", price: "3,800원" },
  { name: "골판지 박스", unit: "kg", price: "120원" },
];

const updatedAt = "2026-06-04";

export default function PricesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <SectionTitle
        eyebrow="Prices"
        title="시세안내"
        description="국제 시세·물량·등급에 따라 가격이 매일 변동됩니다. 정확한 단가는 전화 문의 부탁드립니다."
      />

      <p className="mb-4 text-right text-sm text-stone-500">
        최근 업데이트: {updatedAt}
      </p>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-stone-50 text-sm text-stone-600">
            <tr>
              <th className="px-4 py-3">품목</th>
              <th className="px-4 py-3">단위</th>
              <th className="px-4 py-3 text-right">단가</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-stone-800">
            {prices.map((p) => (
              <tr key={p.name}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-stone-500">{p.unit}</td>
                <td className="px-4 py-3 text-right font-semibold text-blue-700">
                  {p.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        ※ 본 시세는 참고용이며, 등급·상태·물량에 따라 실제 매입가가 달라질 수
        있습니다. 정확한 단가는 전화 또는 견적 문의를 통해 안내드립니다.
      </div>
    </div>
  );
}
