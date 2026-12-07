import {Icon} from "../../components/ui/Icon";
import {StatCard} from "../../features/dashboard/components/StatCard";
import {VaccinationList} from "../../features/vaccinations/components/VaccinationList";
import type {Vaccination} from "../../types/vaccination";

type DashboardPageProps = {
    vaccinations: Vaccination[];
    totalCompleted: number;
    onShowAll: () => void;
    onOpenPlan: () => void
};

export function DashboardPage({vaccinations, totalCompleted, onShowAll, onOpenPlan}: DashboardPageProps) {
    return <>
        <section className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr] 2xl:mt-11 2xl:gap-6">
            <div
                className="relative overflow-hidden rounded-[24px] bg-[#cfd8f2] p-6 text-[#29355f] sm:p-7 md:col-span-2 lg:col-span-1 2xl:min-h-[248px] 2xl:p-8">
                <div className="absolute -right-8 -top-14 h-44 w-44 rounded-full border-[30px] border-white/30"/>
                <div className="absolute -bottom-20 right-20 h-40 w-40 rounded-full border-[24px] border-white/30"/>
                <div className="relative flex h-full flex-col justify-between gap-9">
                    <div className="flex items-start justify-between">
                        <div><span
                            className="rounded-full bg-[#efe2ff] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.1em] text-[#655980]">Следующая вакцина</span>
                            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Гепатит B</h2><p
                                className="mt-1 text-sm text-[#4f5c84]">Финальный этап курса</p></div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/55"><Icon
                            name="syringe" size={24}/></div>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-[#aebbdc] pt-5">
                        <div><p
                            className="text-[10px] font-extrabold uppercase tracking-[.14em] text-[#49567b]">
                            Рекомендуемая
                            дата</p><p className="mt-1 text-sm font-bold">18 мая 2025</p></div>
                        <button aria-label="Открыть следующую вакцинацию"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#435990]">
                            <Icon name="arrow" size={17}/></button>
                    </div>
                </div>
            </div>
            <StatCard value={String(totalCompleted)} label="прививки внесено" hint="Данные из вашей истории"
                      icon="check" color="bg-[#f5e8f5] text-[#704775]"/>
            <StatCard value="86%" label="календаря выполнено" hint="Демонстрационный показатель" icon="shield"
                      color="bg-[#e7e8fb] text-[#6d6ca9]" progress/>
        </section>
        <section
            className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:mt-10 2xl:grid-cols-[minmax(0,1fr)_370px] 2xl:gap-8">
            <VaccinationList items={vaccinations} onShowAll={onShowAll}/>
            <div className="rounded-[22px] border border-[#e1e3f0] bg-[#fdfcff] p-6">
                <div className="flex items-center justify-between"><h2
                    className="text-lg font-extrabold tracking-tight">Защита</h2><span
                    className="text-xs font-bold text-[#546aa8]">6 из 7</span></div>
                <div className="mt-7 flex justify-center">
                    <div
                        className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[conic-gradient(#546aa8_0_86%,#eaebf4_86%_100%)]">
                        <div
                            className="flex h-[110px] w-[110px] flex-col items-center justify-center rounded-full bg-[#fdfcff]">
                            <span className="text-3xl font-extrabold tracking-tight">86%</span><span
                            className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#64677f]">готово</span>
                        </div>
                    </div>
                </div>
                <p className="mt-6 text-center text-sm leading-6 text-[#5a5d75]">В календаре осталась одна
                    рекомендованная вакцина.</p>
                <button onClick={onOpenPlan}
                        className="mt-5 min-h-11 w-full rounded-xl border border-[#aeb2c7] py-3 text-xs font-extrabold text-[#444861]">
                    Открыть план
                </button>
            </div>
        </section>
    </>;
}
