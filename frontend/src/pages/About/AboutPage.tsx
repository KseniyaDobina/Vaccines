
import { SocialLink } from "@/components/common/SocialLink";
import "./AboutPage.css";

export function AboutPage() {
    return (
        <section className="about-page">
            <div className="about-hero">
                <div className="about-hero__content">
                    <span className="about-badge">
                        Учебный проект
                    </span>

                    <h2 className="about-hero__title">
                        Здоровье, забота и память о любимой кошке
                    </h2>

                    <p className="about-hero__description">
                        «Вакцины» появились как учебный проект:
                        хотелось создать понятный и добрый сервис,
                        где человек не потеряет историю прививок
                        и заранее увидит, что понадобится ему
                        через несколько лет.
                    </p>
                </div>
            </div>

            <div className="about-grid">
                <article className="about-card">
                    <p className="about-card__label about-card__label--purple">
                        История создания
                    </p>

                    <h3 className="about-card__title">
                        Почему именно вакцинации?
                    </h3>

                    <p className="about-card__description">
                        Бумажные сертификаты легко потерять,
                        а даты следующих доз — забыть. Проект
                        объединяет историю и будущий план
                        в одном спокойном интерфейсе.

                        Сейчас это учебная версия, которая
                        растет вместе с навыками автора.
                    </p>
                </article>

                <article className="about-card">
                    <p className="about-card__label about-card__label--blue">
                        Об авторе
                    </p>

                    <h3 className="about-card__title">
                        Сделано с личным смыслом
                    </h3>

                    <p className="about-card__description">
                        Автор изучает веб-разработку и создает
                        этот сайт самостоятельно. Маленькие лапки
                        и британская кошка — не просто декор,
                        а теплая память о любимом питомце,
                        которая останется частью проекта.
                    </p>

                    <div className="about-socials">
                        <SocialLink label="TG" title="Telegram" />
                        <SocialLink label="GH" title="GitHub" />
                        <SocialLink label="IN" title="Instagram" />
                    </div>
                </article>
            </div>
        </section>
    );
}
