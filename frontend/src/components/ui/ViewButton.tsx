import {Icon} from "./Icon";

type ViewButtonProps = { active: boolean; icon: "list" | "calendar"; label: string; onClick: () => void };

export function ViewButton({active, icon, label, onClick}: {
    active: boolean;
    icon: "list" | "calendar";
    label: string;
    onClick: () => void
}) {
    return (
        <button onClick={onClick} aria-pressed={active}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${active ? "bg-[#e9ecfa] text-[#40568f]" : "text-[#5c5f77] hover:text-[#454960]"}`}>
            <Icon name={icon} size={16}/>
            {label}
        </button>
    );
}

