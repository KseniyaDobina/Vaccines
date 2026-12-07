import {Icon} from "../ui/Icon";
import {navItems, type SectionName} from "./navigation";

type MobileNavigationProps = { active: SectionName; onNavigate: (section: SectionName) => void };

export function MobileNavigation({active, onNavigate}: MobileNavigationProps) {
    return <nav aria-label="Мобильная навигация"
                className="fixed inset-x-2 bottom-[max(.5rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-5 items-stretch rounded-2xl border border-[#b9bdcf] bg-[#fdfcff]/95 p-1.5 shadow-[0_12px_40px_rgba(74,76,120,.14)] backdrop-blur xl:hidden sm:inset-x-3 sm:p-2">{navItems.map((item) =>
        <button key={item.label} onClick={() => onNavigate(item.label)}
                aria-current={active === item.label ? "page" : undefined}
                className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1.5 text-center text-[8px] font-extrabold leading-[1.1] sm:text-[9px] ${active === item.label ? "bg-[#e9ecfa] text-[#40568f]" : "text-[#5f627b]"}`}>
            <Icon name={item.icon} size={19}/><span className="max-w-full break-words">{item.label}</span>
        </button>)}</nav>;
}
