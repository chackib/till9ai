import type { Service } from "../models/service";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className={`service-card ${service.featured ? "featured" : ""}`}>
      <div className="card-top">
        <span className="service-icon">{service.icon}</span>
        <span className="service-number">{service.number}</span>
      </div>
      {service.featured && <span className="main-badge">الخدمة الرئيسية ★</span>}
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul>
        {service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
      <a href="#contact">اكتشف الحل <span>←</span></a>
    </article>
  );
}
