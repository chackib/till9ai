import type { Service } from "../models/service";

export const services: Service[] = [
  {
    id: "automation",
    number: "01",
    icon: "⌘",
    title: "AI & n8n Automation",
    description: "نحوّل خطوات عملك المتكررة إلى سير آلي سريع، واضح، وموثوق.",
    bullets: ["أتمتة إدخال البيانات", "ربط Gmail مع Google Sheets", "تقارير وإشعارات تلقائية"],
    featured: true,
  },
  {
    id: "chatbots",
    number: "02",
    icon: "✦",
    title: "AI Chatbots",
    description: "مساعد ذكي يفهم أسئلة عملائك ويجيب من معلومات نشاطك.",
    bullets: ["دعم فوري للعملاء", "تأهيل العملاء المحتملين", "ربط مع موقعك وأدواتك"],
  },
  {
    id: "support",
    number: "03",
    icon: "↗",
    title: "Customer Service",
    description: "تجربة خدمة أسرع عبر تنظيم الطلبات والردود والمتابعة.",
    bullets: ["تصنيف الرسائل آلياً", "إنشاء ومتابعة التذاكر", "تنبيه الفريق في الوقت المناسب"],
  },
];
