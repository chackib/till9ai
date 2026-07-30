"use client";

import { useState } from "react";
import { BrandMark } from "./components/BrandMark";
import { ServiceCard } from "./components/ServiceCard";
import { WorkflowDemo } from "./components/WorkflowDemo";
import { services } from "./services/services";

const WHATSAPP_NUMBER = "212600000000";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"ar" | "en">("ar");

  const startProject = () => {
    const message =
      lang === "ar"
        ? "مرحباً Till 9 AI، أريد مناقشة مشروع أتمتة لعملي."
        : "Hello Till 9 AI, I would like to discuss an automation project.";
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <main className="site-shell" dir={lang === "ar" ? "rtl" : "ltr"}>
      <nav className="nav container" aria-label="التنقل الرئيسي">
        <a className="brand" href="#top" aria-label="Till 9 AI - الرئيسية">
          <BrandMark />
          <span>TILL 9 <b>AI</b></span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="فتح القائمة"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#services" onClick={() => setMenuOpen(false)}>الخدمات</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>كيف نعمل</a>
          <a href="#results" onClick={() => setMenuOpen(false)}>لماذا نحن</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>تواصل معنا</a>
        </div>

        <div className="nav-actions">
          <button
            className="language"
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            aria-label="تغيير اللغة"
          >
            {lang === "ar" ? "EN" : "AR"}
          </button>
          <button className="button button-small" type="button" onClick={startProject}>
            ابدأ مشروعك <span>↙</span>
          </button>
        </div>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><i /> نبني أنظمة تعمل بدلاً عنك</div>
          <h1>
            وقت أقل في المهام.
            <span>وقت أكثر للنمو.</span>
          </h1>
          <p>
            نصمم حلول أتمتة ذكية تربط أدوات عملك، تقلل الأخطاء، وتحوّل
            العمليات المتكررة إلى أنظمة تعمل على مدار الساعة.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" type="button" onClick={startProject}>
              احصل على استشارة مجانية <span>↙</span>
            </button>
            <a className="text-link" href="#services">
              اكتشف خدماتنا <span>↓</span>
            </a>
          </div>
          <div className="trust-row">
            <div className="avatars" aria-hidden="true">
              <span>ن</span><span>س</span><span>م</span>
            </div>
            <p><b>حلول مصممة لعملك</b><br />من الفكرة إلى نظام جاهز للاستخدام</p>
          </div>
        </div>

        <WorkflowDemo />
      </section>

      <section className="logo-strip" aria-label="الأدوات التي نعمل بها">
        <div className="container strip-inner">
          <span>نعمل مع أدواتك المفضلة</span>
          <div className="tool-logo"><i className="gmail-dot" /> Gmail</div>
          <div className="tool-logo sheets">▦ <b>Google Sheets</b></div>
          <div className="tool-logo n8n">⌘ <b>n8n</b></div>
          <div className="tool-logo openai">◉ <b>OpenAI</b></div>
          <div className="tool-logo">◈ <b>Slack</b></div>
        </div>
      </section>

      <section className="services-section container" id="services">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><i /> ماذا نقدم</div>
            <h2>أتمتة تفهم عملك،<br /><span>وتختصر طريقك.</span></h2>
          </div>
          <p>
            حلول عملية تبدأ من تحدياتك اليومية وتنتهي بنظام واضح، سريع،
            وقابل للتوسع مع نمو مشروعك.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="container process-grid">
          <div>
            <div className="eyebrow light"><i /> عملية واضحة</div>
            <h2>من الفوضى إلى نظام<br /><span>في 3 خطوات.</span></h2>
          </div>
          <ol className="steps">
            <li><span>01</span><div><b>نفهم العملية</b><p>نحدد أين يضيع الوقت وما الذي يمكن تحسينه.</p></div></li>
            <li><span>02</span><div><b>نبني ونختبر</b><p>نصمم سير العمل ونختبر كل حالة قبل التسليم.</p></div></li>
            <li><span>03</span><div><b>نسلّم ونطوّر</b><p>نشرح النظام، نوثقه، ونبقى معك عند التوسع.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="results container" id="results">
        <div className="result-card">
          <span className="result-number">24/7</span>
          <b>أنظمة تعمل بلا توقف</b>
          <p>حتى عندما يكون فريقك خارج المكتب.</p>
        </div>
        <div className="result-card">
          <span className="result-number">-80%</span>
          <b>أخطاء يدوية أقل</b>
          <p>تدفق بيانات منظم ودقيق بين أدواتك.</p>
        </div>
        <div className="result-card">
          <span className="result-number">+10h</span>
          <b>وقت مسترجع أسبوعياً</b>
          <p>لفريق يركز على العملاء والنمو.</p>
        </div>
      </section>

      <section className="cta container" id="contact">
        <div>
          <div className="eyebrow light"><i /> هل أنت جاهز؟</div>
          <h2>دع عملك يعمل بذكاء.</h2>
          <p>احكِ لنا عن مهمة متكررة، وسنقترح عليك أول خطوة لأتمتتها.</p>
        </div>
        <button className="button button-light" type="button" onClick={startProject}>
          تحدث معنا الآن <span>↙</span>
        </button>
      </section>

      <footer className="footer container">
        <a className="brand" href="#top"><BrandMark /><span>TILL 9 <b>AI</b></span></a>
        <p>حلول أتمتة وذكاء اصطناعي للشركات الطموحة.</p>
        <span>© {new Date().getFullYear()} Till 9 AI</span>
      </footer>
    </main>
  );
}
