import {SocialLink} from "../../components/common/SocialLink";

export function AboutPage() {
    return (
        <section className="mt-9">
            <div
                className="relative overflow-hidden rounded-[28px] border border-[#aaa4c5] bg-[#d8d3eb] p-7 text-[#2f304c] sm:p-10">
                <div className="relative">
                    <div>
                        <span
                            className="rounded-full bg-white/65 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-[#55506f]">Учебный проект</span>
                        <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight tracking-[-.04em]">Здоровье,
                            забота и память о любимой кошке</h2>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#4e4b65]">«Вакцины» появились как учебный
                            проект: хотелось создать понятный и добрый сервис, где человек не потеряет историю прививок
                            и заранее увидит, что понадобится ему через несколько лет.</p>
                    </div>
                </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-[22px] border border-[#e1e3f0] bg-[#fdfcff] p-6"><p
                    className="text-xs font-extrabold uppercase tracking-[.12em] text-[#65598c]">История создания</p><h3
                    className="mt-3 text-xl font-extrabold">Почему именно вакцинации?</h3><p
                    className="mt-3 max-w-[70ch] text-sm leading-7 text-[#5d6078]">Бумажные сертификаты легко потерять,
                    а даты следующих доз — забыть. Проект объединяет историю и будущий план в одном спокойном
                    интерфейсе. Сейчас это учебная версия, которая растет вместе с навыками автора.</p></div>
                <div className="rounded-[22px] border border-[#e1e3f0] bg-[#fdfcff] p-6"><p
                    className="text-xs font-extrabold uppercase tracking-[.12em] text-[#546aa8]">Об авторе</p><h3
                    className="mt-3 text-xl font-extrabold">Сделано с личным смыслом</h3><p
                    className="mt-3 text-sm leading-7 text-[#5d6078]">Автор изучает веб-разработку и создает этот сайт
                    самостоятельно. Маленькие лапки и британская кошка — не просто декор, а теплая память о любимом
                    питомце, которая останется частью проекта.</p>
                    <div className="mt-5 flex gap-2">
                        <SocialLink label="TG" title="Telegram"/><SocialLink label="GH" title="GitHub"/><SocialLink
                        label="IN" title="Instagram"/></div>
                </div>
            </div>
        </section>
    );
}
