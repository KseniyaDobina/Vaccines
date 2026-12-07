import type {Vaccination} from "../../../types/vaccination";
import {Icon} from "../../../components/ui/Icon";

type VaccinationRowProps = { item: Vaccination };

export function VaccinationRow({item}: { item: Vaccination }) {
    const colors = {
        coral: "bg-[#f1e3f0] text-[#75466f]",
        violet: "bg-[#ece6f8] text-[#5d4f8d]",
        mint: "bg-[#e4eef9] text-[#3f637d]",
        blue: "bg-[#e4edf9] text-[#466486]"
    };
    return (
        <div
            className="group -mx-2 grid grid-cols-[44px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-2xl px-2 py-4 transition duration-200 first:pt-3 last:pb-3 hover:bg-[#f0f1fb] hover:shadow-[0_8px_24px_rgba(105,108,155,.08)] sm:-mx-3 sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:gap-x-4 sm:px-3 sm:hover:translate-x-1">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[item.tone]}`}><Icon
                name="syringe" size={20}/></div>
            <div className="min-w-0 flex-1">
                <div className="flex min-w-0 flex-wrap items-center gap-2"><p
                    className="break-words text-sm font-extrabold">{item.name}</p><span
                    className="inline-flex items-center gap-1 rounded-full bg-[#eceafa] px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#5d4f8c]"><Icon
                    name="check" size={10}/>выполнено</span></div>
                <p className="mt-1 break-words text-xs leading-5 text-[#60637c]">{item.dose} · {item.clinic}</p>
            </div>
            <p className="col-start-2 text-left text-[11px] font-bold text-[#555970] sm:col-start-auto sm:shrink-0 sm:text-right sm:text-xs">{item.date}</p>
        </div>
    );
}

