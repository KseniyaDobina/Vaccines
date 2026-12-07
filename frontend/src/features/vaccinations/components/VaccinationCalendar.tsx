import type {Vaccination} from "../../../types/vaccination";
import {Icon} from "../../../components/ui/Icon";

export function VaccinationCalendar({items}: { items: Vaccination[] }) {
    const months = [
        ["Январь", ""], ["Февраль", "Столбняк"], ["Март", ""], ["Апрель", ""],
        ["Май", "Гепатит B"], ["Июнь", ""], ["Июль", ""], ["Август", ""],
        ["Сентябрь", ""], ["Октябрь", "Грипп"], ["Ноябрь", ""], ["Декабрь", ""],
    ];
    return (
        <div className="rounded-[22px] border border-[#e1e3f0] bg-[#fdfcff] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div><h2 className="text-lg font-extrabold">Календарь записей</h2><p
                    className="mt-1 text-xs text-[#64677f]">{items.length} прививки распределены по месяцам</p></div>
                <span
                    className="rounded-full bg-[#eeeafa] px-3 py-1.5 text-xs font-extrabold text-[#5d4f8c]">2025</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {months.map(([month, vaccine]) => (
                    <div key={month}
                         className={`min-h-28 rounded-2xl border p-4 ${vaccine ? "border-[#d6d6ec] bg-[#f1f0fb]" : "border-[#ececf3] bg-white/60"}`}>
                        <p className="text-[11px] font-extrabold uppercase tracking-[.08em] text-[#62657c]">{month}</p>
                        {vaccine ? (
                            <div className="mt-4 flex items-center gap-2"><span
                                className="h-2 w-2 rounded-full bg-[#9b8cc6]"/><span
                                className="text-xs font-extrabold text-[#525570]">{vaccine}</span></div>
                        ) : <p className="mt-4 text-[11px] text-[#707287]">Нет записей</p>}
                    </div>
                ))}
            </div>
        </div>
    );
}

