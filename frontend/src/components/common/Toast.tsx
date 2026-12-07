import {Icon} from "../ui/Icon";

export function Toast({visible, message = "Данные сохранены"}: { visible: boolean; message?: string }) {
    if (!visible) return null;
    return <div role="status" aria-live="polite"
                className="fixed bottom-24 left-4 right-4 z-[60] mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl bg-[#555f91] px-5 py-3 text-sm font-bold text-white shadow-xl xl:bottom-8">
        <Icon name="check" size={17}/>{message}</div>;
}
