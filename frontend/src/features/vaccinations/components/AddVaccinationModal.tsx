import type {FormEvent} from "react";
import {Icon} from "@/components/ui/Icon.tsx";
import {Field} from "@/components/ui/Field/Field.tsx";
import {DatePicker} from "@/components/ui/DatePicker/DatePicker.tsx";

import "./AddVaccinationModal.css";

type AddVaccinationModalProps = {
    open: boolean;
    onClose: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AddVaccinationModal({
                                        open,
                                        onClose,
                                        onSubmit
                                    }: AddVaccinationModalProps) {
    if (!open) return null;

    return (
        <div
            className="vaccination-modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                className="vaccination-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-vaccination-title"
            >
                <div className="vaccination-modal__header">
                    <div>
                        <p className="vaccination-modal__subtitle">
                            Новая запись
                        </p>

                        <h2
                            id="add-vaccination-title"
                            className="vaccination-modal__title"
                        >
                            Добавить прививку
                        </h2>
                    </div>

                    <button
                        type="button"
                        className="vaccination-modal__close"
                        onClick={onClose}
                        aria-label="Закрыть"
                    >
                        <Icon name="close" size={18}/>
                    </button>
                </div>

                <form
                    className="vaccination-modal__form"
                    onSubmit={onSubmit}
                >
                    <Field
                        label="Название вакцины"
                        name="name"
                        placeholder="Например, Гепатит B"
                        required
                    />

                    <div className="vaccination-modal__row">
                        <Field
                            label="Доза"
                            name="dose"
                            placeholder="Доза 1 из 3"
                            required
                        />

                        <DatePicker
                            label="Дата"
                            name="date"
                            required
                        />
                    </div>

                    <Field
                        label="Клиника"
                        name="clinic"
                        placeholder="Название клиники"
                        required
                    />

                    <button
                        type="submit"
                        className="vaccination-modal__submit"
                    >
                        <Icon name="check" size={18}/>
                        Сохранить запись
                    </button>
                </form>
            </div>
        </div>
    );
}
