"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [items, setItems] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`[견적문의] ${name || "이름미입력"}`);
    const body = encodeURIComponent(
      `이름: ${name}\n연락처: ${phone}\n품목/수량: ${items}\n\n내용:\n${message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-700">이름</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          className="w-full rounded-md border border-stone-300 px-3 py-2 outline-none focus:border-blue-500"
          placeholder="홍길동"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-700">연락처</label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          className="w-full rounded-md border border-stone-300 px-3 py-2 outline-none focus:border-blue-500"
          placeholder="010-0000-0000"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-700">품목 / 수량</label>
        <input
          value={items}
          onChange={(e) => setItems(e.target.value)}
          type="text"
          className="w-full rounded-md border border-stone-300 px-3 py-2 outline-none focus:border-blue-500"
          placeholder="예: 고철 200kg, 구리 30kg"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-stone-700">내용</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="w-full rounded-md border border-stone-300 px-3 py-2 outline-none focus:border-blue-500"
          placeholder="방문 희망 일정, 위치, 사진 첨부 안내 등 자유롭게 작성해 주세요."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-md bg-stone-800 px-6 py-3 font-semibold text-white hover:bg-stone-900"
      >
        문의 보내기
      </button>
      <p className="text-center text-xs text-stone-500">
        * 제출 시 메일 앱이 열리며 {site.email} 로 발송됩니다.
      </p>
    </form>
  );
}
