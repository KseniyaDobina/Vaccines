import {Paw} from "../common/Paw";
import {Icon} from "../ui/Icon";
import type {Profile} from "../../types/vaccination";
import type {SectionName} from "./navigation";

type HeaderProps = {
    profile: Profile;
    isProfileMenuOpen: boolean;
    onToggleProfileMenu: () => void;
    onNavigate: (section: SectionName) => void
};

export function Header({profile, isProfileMenuOpen, onToggleProfileMenu, onNavigate}: HeaderProps) {
    return (
        <header
            className="flex h-[76px] items-center justify-between border-b border-[#d1d3e2] bg-[#fbfbfe]/90 px-4 backdrop-blur-md sm:px-8 lg:px-11 2xl:h-[84px] 2xl:px-14">
            <div className="flex items-center gap-2 xl:hidden">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#566da8] text-white"><Paw
                    small/></div>
                <span className="font-extrabold tracking-tight">Вакцины</span></div>
            <p className="hidden text-sm font-medium text-[#5f627c] xl:block">Личный кабинет</p>
            <div className="flex items-center gap-3">
                <button aria-label="Уведомления"
                        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#aeb2c7] bg-white text-[#555872]">
                    <Icon name="bell" size={18}/><span
                    className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#bb8fcb] ring-2 ring-white"/>
                </button>
                <div className="relative border-l border-[#e1e3f0] pl-3">
                    <button onClick={onToggleProfileMenu} aria-expanded={isProfileMenuOpen}
                            className="flex items-center gap-3 rounded-xl p-1 pr-2 text-left transition hover:bg-[#f0f1fa]">
                        <div
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5e9fa] text-sm font-extrabold text-[#5e6fa8]">
                            {profile.fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
                        </div>
                        <div className="hidden sm:block"><p className="text-sm font-bold">{profile.fullName}</p><p
                            className="text-[11px] text-[#62657d]">Мой профиль</p></div>
                    </button>
                    {isProfileMenuOpen && <div
                        className="fixed left-4 right-4 top-[68px] z-50 rounded-2xl border border-[#b8bbcf] bg-white p-3 shadow-[0_18px_50px_rgba(66,68,105,.16)] sm:absolute sm:left-auto sm:right-0 sm:top-[54px] sm:w-64">
                        <div className="rounded-xl bg-[#f3f3fb] p-3"><p
                            className="text-sm font-extrabold">{profile.fullName}</p><p
                            className="mt-1 truncate text-[11px] text-[#60637c]">{profile.email}</p></div>
                        <button onClick={() => onNavigate("Профиль")}
                                className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-[#666983] hover:bg-[#f4f4fa]">
                            <Icon name="user" size={16}/>Открыть профиль
                        </button>
                        <button onClick={() => window.alert("Выход из аккаунта будет подключён вместе с Keycloak.")}
                                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-[#9b657e] hover:bg-[#faf1f5]">
                            <Icon name="logout" size={16}/>Выйти из профиля
                        </button>
                    </div>}
                </div>
            </div>
        </header>
    );
}
