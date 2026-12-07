import type {FormEvent} from "react";
import {Icon} from "../../../components/ui/Icon";
import {Field} from "../../../components/ui/Field";

type AddVaccinationModalProps = {
    open: boolean;
    onClose: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void
};

export function AddVaccinationModal({open, onClose, onSubmit}: AddVaccinationModalProps) {
    if (!open) return null;
    return <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-[#292b45]/45 p-0 backdrop-blur-sm sm:items-center sm:p-5"
        onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
        <div role="dialog" aria-modal="true" aria-labelledby="add-vaccination-title"
             className="max-h-[92dvh] w-full min-w-0 max-w-lg overflow-y-auto overscroll-contain rounded-t-[26px] bg-[#fdfcff] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-[26px] sm:p-8">
            <div className="flex items-start justify-between">
                <div className="min-w-0 pr-3"><p
                    className="text-xs font-extrabold uppercase tracking-[.14em] text-[#546aa8]">Новая запись</p><h2
                    id="add-vaccination-title"
                    className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">Добавить прививку</h2></div>
                <button onClick={onClose} aria-label="Закрыть"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eff0f8] text-[#4f526c]">
                    <Icon name="close" size={18}/></button>
            </div>
            <form onSubmit={onSubmit} className="mt-7 space-y-4">
                <Field label="Название вакцины" name="name" placeholder="Например, Гепатит B" required/>
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Доза" name="dose" placeholder="Доза 1 из 3" required/>
                    <Field label="Дата" name="date" type="date" required/>
                </div>
                <Field label="Клиника" name="clinic" placeholder="Название клиники" required/>
                <button
                    className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#566da8] text-sm font-bold text-white">
                    <Icon name="check" size={18}/>Сохранить запись
                </button>
            </form>
        </div>
    </div>;
}
