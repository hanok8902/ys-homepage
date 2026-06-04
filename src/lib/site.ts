export const site = {
  name: "연세자원",
  shortName: "연세자원",
  tagline: "정직한 시세, 당일 방문 매입",
  description:
    "고철·비철·스테인리스·폐지 등 각종 재활용 자원을 정직한 시세로 매입하는 연세자원입니다.",
  phone: "010-1234-5678",
  tel: "02-365-0000",
  email: "contact@yonsejawon.co.kr",
  address: "서울특별시 서대문구 연세로 50",
  hours: "평일 08:00 ~ 18:00\n토요일 08:00 ~ 14:00\n일요일·공휴일 휴무",
  businessNumber: "123-45-67890",
  ceo: "김연세",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=126.93%2C37.56%2C126.95%2C37.57&layer=mapnik&marker=37.565%2C126.939",
} as const;

export const nav = [
  { href: "/", label: "홈" },
  { href: "/about", label: "회사소개" },
  { href: "/items", label: "취급품목" },
  { href: "/prices", label: "시세안내" },
  { href: "/location", label: "오시는길" },
  { href: "/contact", label: "견적·문의" },
] as const;
