import type {Vaccination} from "../../../types/vaccination";
import {VaccinationRow} from "./VaccinationRow";

type VaccinationListProps = { items: Vaccination[]; onShowAll?: () => void };

export function VaccinationList({items, onShowAll}: { items: Vaccination[]; onShowAll?: () => void }) {
    return (
        <div className="rounded-[22px] border border-[#e1e3f0] bg-[#fdfcff] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0"><h2 className="text-lg font-extrabold tracking-tight">Недавние прививки</h2><p
                    className="mt-1 text-xs text-[#64677f]">Последние записи в вашей истории</p></div>
                {onShowAll &&
                    <button onClick={onShowAll} className="text-xs font-extrabold text-[#546aa8]">Смотреть все</button>}
            </div>
            <div className="mt-5 divide-y divide-[#e8e8f2]">
                {items.map((item) => <VaccinationRow key={item.id} item={item}/>)}
            </div>
        </div>
    );
}

