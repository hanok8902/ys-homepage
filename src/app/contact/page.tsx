import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata = { title: "견적·문의" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <SectionTitle
        eyebrow="Contact"
        title="견적 · 문의"
        description="전화가 가장 빠릅니다. 아래 양식 제출 시 메일 앱이 열립니다."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <a
          href={`tel:${site.phone.replace(/-/g, "")}`}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-4 text-lg font-bold text-white hover:bg-blue-700"
        >
          📞 전화 {site.phone}
        </a>
        <a
          href={`sms:${site.phone.replace(/-/g, "")}`}
          className="flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-6 py-4 text-lg font-bold text-stone-700 hover:bg-stone-50"
        >
          💬 문자 보내기
        </a>
      </div>

      <ContactForm />
    </div>
  );
}
