import type {ReactNode} from "react";

export type IconName =
    "grid"
    | "syringe"
    | "calendar"
    | "user"
    | "bell"
    | "plus"
    | "arrow"
    | "check"
    | "shield"
    | "close"
    | "info"
    | "cat"
    | "edit"
    | "logout"
    | "list";

export function Icon({
                         name,
                         size = 20,
                         strokeWidth = 1.8,
                     }: {
    name: IconName;
    size?: number;
    strokeWidth?: number;
}) {
    const paths: Record<string, ReactNode> = {
        grid: <>
            <rect x="3" y="3" width="7" height="7" rx="2"/>
            <rect x="14" y="3" width="7" height="7" rx="2"/>
            <rect x="3" y="14" width="7" height="7" rx="2"/>
            <rect x="14" y="14" width="7" height="7" rx="2"/>
        </>,
        syringe: <>
            <path d="m18 2 4 4M17 7l2-2M4.5 15.5l4 4M2 22l4-4M8 18 18 8l-4-4L4 14l4 4Z"/>
            <path d="m11 7 6 6"/>
        </>,
        calendar: <>
            <rect x="3" y="5" width="18" height="16" rx="3"/>
            <path d="M16 3v4M8 3v4M3 10h18"/>
            <path d="m8 15 2 2 5-5"/>
        </>,
        user: <>
            <circle cx="12" cy="8" r="4"/>
            <path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>
        </>,
        bell: <>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/>
            <path d="M10 21h4"/>
        </>,
        plus: <path d="M12 5v14M5 12h14"/>,
        arrow: <>
            <path d="M5 12h14M13 6l6 6-6 6"/>
        </>,
        check: <path d="m5 12 4 4L19 6"/>,
        shield: <>
            <path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6L12 3Z"/>
            <path d="m8.5 12 2.2 2.2 4.8-5"/>
        </>,
        close: <path d="m6 6 12 12M18 6 6 18"/>,
        info: <>
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 11v5M12 8h.01"/>
        </>,
        cat: <>
            <circle cx="15" cy="15" r="10"/>
            <path d="M12 11v5M12 8h.01"/>
        </>,
        edit: <>
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z"/>
        </>,
        logout: <>
            <path d="M10 17l5-5-5-5M15 12H3"/>
            <path d="M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"/>
        </>,
        list: <>
            <path d="M8 6h13M8 12h13M8 18h13"/>
            <path d="M3 6h.01M3 12h.01M3 18h.01"/>
        </>,
    };
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {paths[name]}
        </svg>
    );
}
