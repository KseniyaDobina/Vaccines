import {Paw} from "../common/Paw";
import {SocialLink} from "../common/SocialLink";
import {Icon} from "../ui/Icon";
import {navItems, type SectionName} from "./navigation";

type SidebarProps = { active: SectionName; onNavigate: (section: SectionName) => void };

export function Sidebar({active, onNavigate}: SidebarProps) {
    return (
        <aside
            className="fixed inset-y-0 left-0 z-30 hidden w-[264px] flex-col overflow-hidden border-r border-[#b8b7d3] bg-[#ebeafd] px-5 py-7 xl:flex 2xl:w-[288px] 2xl:px-6 2xl:py-8">
            <Paw className="pointer-events-none absolute -right-2 top-28 rotate-[24deg] text-white/55"/>
            <Paw className="pointer-events-none absolute left-6 top-[340px] -rotate-12 text-[#c4c0e4]/55" small/>
            <Paw className="pointer-events-none absolute right-8 top-[420px] rotate-12 text-white/55" small/>
            <div className="relative z-10 flex items-center gap-3 px-2">
                <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#566da8] text-white shadow-[0_7px_18px_rgba(111,130,189,.22)]">
                    <Paw small/></div>
                <div>
                    <div className="text-[17px] font-extrabold tracking-[-.03em]">Вакцины</div>
                    <div className="text-[10px] font-bold uppercase tracking-[.17em] text-[#5f627d]">
                        здоровье под контролем
                    </div>
                </div>
            </div>
            <nav aria-label="Основная навигация" className="relative z-10 mt-10 space-y-1">
                {navItems.map((item) => <button key={item.label} onClick={() => onNavigate(item.label)}
                                                aria-current={active === item.label ? "page" : undefined}
                                                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${active === item.label ? "bg-[#e9ecfa] text-[#40568f]" : "text-[#5d6078] hover:bg-[#f0f1fa] hover:text-[#3c3f60]"}`}>
                    <Icon name={item.icon} size={19}/>{item.label}</button>)}
            </nav>
            <img src="/british-cat.jpg" alt="Нарисованная британская кошка — маскот проекта"
                 className="relative z-10 mx-auto mt-auto w-[185px] rounded-[28px] object-cover mix-blend-multiply"/>
            <footer className="relative z-10 px-2 pt-3"><p
                className="text-[9px] font-extrabold uppercase tracking-[.14em] text-[#62647f]">Автор проекта</p>
                <div className="mt-2 flex gap-2"><SocialLink label="TG" title="Telegram"/><SocialLink label="GH"
                                                                                                      title="GitHub"/><SocialLink
                    label="IN" title="Instagram"/></div>
                <p className="mt-3 text-[9px] font-semibold text-[#5d6078]">Учебный проект · 2026</p></footer>
        </aside>
    );
}
