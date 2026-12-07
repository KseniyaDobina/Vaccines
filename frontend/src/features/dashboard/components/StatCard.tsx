import {Icon} from "../../../components/ui/Icon";

type StatCardProps = {
    value: string;
    label: string;
    hint: string;
    icon: "check" | "shield";
    color: string;
    progress?: boolean
};

export function StatCard({value, label, hint, icon, color, progress}: {
    value: string;
    label: string;
    hint: string;
    icon: "check" | "shield";
    color: string;
    progress?: boolean
}) {
    return (
        <div
            className="flex min-h-[220px] flex-col justify-between rounded-[24px] border border-[#e1e3f0] bg-[#fdfcff] p-6">
            <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}><Icon name={icon}
                                                                                                     size={21}/></div>
            <div>
                <div className="flex items-end justify-between">
                    <span
                        className="text-[38px] font-extrabold leading-none tracking-[-.05em]">{value}</span>{progress &&
                    <span className="mb-1 h-2 w-12 overflow-hidden rounded-full bg-[#e9eaf4]"><span
                        className="block h-full w-[86%] rounded-full bg-[#a28bc6]"/></span>}</div>
                <p className="mt-2 text-sm font-bold">{label}</p>
                <p className="mt-1 text-xs text-[#64677f]">{hint}</p>
            </div>
        </div>
    );
}

