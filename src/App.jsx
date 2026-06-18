import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Handshake,
  LockKeyhole,
  Mail,
  MapPinned,
  Phone,
  Stethoscope,
} from 'lucide-react';
import contractAdministrationImage from './images/contract_administration.png';
import industryEventsImage from './images/industry_events.png';
import negotiationsImage from './images/negotiations_and_representation.png';
import representInterestsImage from './images/represent_interests.png';

const CONTACT_EMAIL = 'aa@aa.aa';

const workAreas = [
  {
    title: 'Представляем интересы',
    image: representInterestsImage,
    imageOffset: '0px',
  },
  {
    title: 'Переговоры и представительство',
    image: negotiationsImage,
    imageOffset: '-30px',
  },
  {
    title: 'Сопровождение контрактов',
    image: contractAdministrationImage,
    imageOffset: '0px',
  },
  {
    title: 'Отраслевые мероприятия',
    image: industryEventsImage,
    imageOffset: '20px',
  },
];

const zigzagItems = [
  {
    title: 'Медицинская экспертиза',
    text: 'Понимаем специфику фармацевтики, медицинского оборудования, клиник и научных организаций.',
    icon: Stethoscope,
    image:
      'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=720&q=80',
  },
  {
    title: 'Выход на новые рынки',
    text: 'Помогаем найти дистрибьюторов, проверить партнеров и подготовить переговорную позицию.',
    icon: Globe2,
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=720&q=80',
  },
  {
    title: 'Сопровождение сделок',
    text: 'Берем на себя встречи, коммуникацию, согласование условий и контроль договоренностей.',
    icon: Handshake,
    image:
      'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=720&q=80',
  },
  {
    title: 'Конфиденциальность',
    text: 'Работаем аккуратно с коммерческой информацией и чувствительными переговорами.',
    icon: LockKeyhole,
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=720&q=80',
  },
];

const steps = [
  'Найти дистрибьютора',
  'Проверить партнера',
  'Провести переговоры',
  'Выйти на рынок',
  'Организовать встречи',
  'Согласовать контракт',
];

const environments = [
  {
    title: 'Фармацевтика',
    image:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Медоборудование',
    image:
      'https://images.unsplash.com/photo-1583912267550-d44c2b3568e7?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Клиники',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Научные организации',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=700&q=80',
  },
];

function App() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -80px 0px',
      },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 4200);

    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const handleContactSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const hasContact = data.email || data.phone || data.telegram || data.max;

    if (!data.name || !data.company || !hasContact) {
      setToast({
        type: 'error',
        message: 'Не отправлено. Заполните ФИО, организацию и хотя бы один контакт.',
      });
      return;
    }

    const subject = `Заявка на консультацию: ${data.company}`;
    const body = [
      'Новая заявка на консультацию',
      '',
      `ФИО представителя: ${data.name}`,
      `Название организации: ${data.company}`,
      `Email: ${data.email || '-'}`,
      `Phone Number: ${data.phone || '-'}`,
      `Telegram: ${data.telegram || '-'}`,
      `Max: ${data.max || '-'}`,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    form.reset();
    setToast({
      type: 'success',
      message: 'Отправлено.',
    });
    window.setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 350);
  };

  return (
    <main>
      <header className="hero">
        <nav className="nav">
          <div className="brand">
            <span className="brand-mark">A</span>
            <span>Digital Agency</span>
          </div>
          <div className="nav-links">
            <a href="#areas">О нас</a>
            <a href="#contact">Контакты</a>
            <a className="nav-cta" href="#contact">
              Получить консультацию
            </a>
          </div>
        </nav>
        <section className="hero-content">
          <h1>Фарм Ординат</h1>
          <p>
            Сопровождаем фармацевтические компании при выходе на новые рынки,
            переговорах и поиске надежных партнеров в Европе и СНГ.
          </p>
          <a className="hero-button" href="#contact">
            Обсудить задачу <ArrowRight size={18} />
          </a>
        </section>
      </header>

      <section className="section blue" id="areas">
        <h2>Основные направления работы</h2>
        <div className="area-grid">
          {workAreas.map((item) => (
            <article
              className="area-card"
              key={item.title}
              style={{ '--image-offset-x': item.imageOffset }}
            >
              <div className="area-media">
                <img src={item.image} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section why" id="why">
        <h2 className="reveal reveal-down">Почему компании работают с нами</h2>
        <div className="zigzag">
          {zigzagItems.map((item, index) => {
            const Icon = item.icon;
            const imageDirection = index % 2 === 0 ? 'reveal-left' : 'reveal-right';
            const copyDirection = index % 2 === 0 ? 'reveal-right' : 'reveal-left';
            const imageDelay = index % 2 === 0 ? 0 : 140;
            const copyDelay = index % 2 === 0 ? 140 : 0;

            return (
              <article className="zigzag-item" key={item.title}>
                <div
                  className={`zigzag-image reveal ${imageDirection}`}
                  style={{ '--reveal-delay': `${index * 120 + imageDelay}ms` }}
                >
                  <img src={item.image} alt={item.title} />
                </div>
                <div
                  className={`zigzag-copy reveal ${copyDirection}`}
                  style={{ '--reveal-delay': `${index * 120 + copyDelay}ms` }}
                >
                  <span className="icon-badge">
                    <Icon size={28} />
                  </span>
                  <p className="step">0{index + 1}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="market">
        <div className="market-map reveal reveal-left">
          <MapPinned size={42} />
          <p>Мы подключаемся, когда необходимо:</p>
        </div>
        <div className="step-list">
          {steps.map((step, index) => (
            <div
              className="market-step reveal reveal-arrow"
              key={step}
              style={{ '--reveal-delay': `${index * 110}ms` }}
            >
              <CheckCircle2 size={20} />
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section blue compact">
        <h2>Работаем в разных деловых средах</h2>
        <div className="environment-grid">
          {environments.map((item) => (
            <article className="environment" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Записаться на консультацию</h2>
        <form onSubmit={handleContactSubmit}>
          <label>
            ФИО представителя
            <input name="name" type="text" required />
          </label>
          <label>
            Название организации
            <input name="company" type="text" required />
          </label>
          <label>
            Email
            <input name="email" type="email" />
          </label>
          <label>
            Phone Number
            <input name="phone" type="tel" placeholder="+375" />
          </label>
          <label>
            Telegram
            <input name="telegram" type="text" />
          </label>
          <label>
            Max
            <input name="max" type="text" />
          </label>
          <button type="submit">Записаться</button>
        </form>
      </section>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark">A</span>
          <span>Digital Agency</span>
        </div>
        <div className="footer-links">
          <a href="mailto:info@example.com" aria-label="Email">
            <Mail size={18} />
          </a>
          <a href="tel:+375000000000" aria-label="Phone">
            <Phone size={18} />
          </a>
        </div>
      </footer>
      {toast && (
        <div className={`toast toast-${toast.type}`} role="status" aria-live="polite">
          {toast.message}
        </div>
      )}
    </main>
  );
}

export default App;
