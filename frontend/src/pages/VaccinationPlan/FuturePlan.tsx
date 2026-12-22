
import { useState, type FormEvent } from "react";

import { Icon } from "@/components/ui/Icon";
import { Field } from "@/components/ui/Field/Field";
import { DatePicker } from "@/components/ui/DatePicker/DatePicker";

type PlanItem = {
    id: number;
    age: string;
    date: string;
    name: string;
    note: string;
    current: boolean;
};

const initialPlans: PlanItem[] = [
    {
        id: 1,
        age: "Сейчас · 27 лет",
        date: "18 мая 2025",
        name: "Гепатит B",
        note: "Финальная, третья доза курса",
        current: true,
    },
    {
        id: 2,
        age: "В 28 лет",
        date: "Август 2028",
        name: "Дифтерия и столбняк",
        note: "Плановая ревакцинация",
        current: false,
    },
    {
        id: 3,
        age: "В 30 лет",
        date: "Август 2030",
        name: "Грипп",
        note: "Ежегодная сезонная вакцинация",
        current: false,
    },
    {
        id: 4,
        age: "В 65 лет",
        date: "Август 2035",
        name: "Проверка календаря",
        note: "Уточнить рекомендации с врачом",
        current: false,
    },
];

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
});

export function FuturePlan() {
    const [plans, setPlans] = useState<PlanItem[]>(initialPlans);

    function addPlan(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formElement = event.currentTarget;
        const form = new FormData(formElement);

        const dateValue = String(form.get("date") ?? "");
        const ageValue = String(form.get("age") ?? "");
        const nameValue = String(form.get("name") ?? "");

        if (!dateValue || !ageValue || !nameValue.trim()) {
            return;
        }

        setPlans((items) => [
            ...items,
            {
                id: Date.now(),
                age: `В ${ageValue} лет`,
                date: dateFormatter.format(
                    new Date(`${dateValue}T12:00:00`)
                ),
                name: nameValue.trim(),
                note: "Добавлено пользователем",
                current: false,
            },
        ]);

        formElement.reset();
    }

    function removePlan(id: number) {
        setPlans((items) =>
            items.filter((item) => item.id !== id)
        );
    }

    return (
        <section className="mt-9 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:mt-11 2xl:grid-cols-[minmax(0,1fr)_390px] 2xl:gap-8">

            {/* План вакцинации */}

            <div className="rounded-3xl border border-[#e1e3f0] bg-[#fdfcff] p-5 sm:p-7">

                {/* Заголовок */}

                <div className="rounded-2xl bg-[#eef1fb] p-5 sm:flex sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[.12em] text-[#546aa8]">
                            Персональный план
                        </p>

                        <h2 className="mt-2 text-xl font-extrabold">
                            Ваш путь вакцинации
                        </h2>

                        <p className="mt-1 text-sm text-[#62657d]">
                            Сейчас вам 27 лет. Мы покажем, что важно сделать дальше.
                        </p>
                    </div>

                    <div className="mt-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#7e72aa] shadow-sm sm:mt-0">
                        <Icon name="calendar" size={25} />
                    </div>
                </div>

                {/* Временная шкала */}

                <div className="relative mt-8 space-y-1 before:absolute before:bottom-8 before:left-4.75 before:top-5 before:w-px before:bg-[#dcddec]">

                    {plans.map((plan) => {
                        const markerClass = plan.current
                            ? "bg-[#7789c0] text-white"
                            : "bg-[#e8e8f4] text-[#61647c]";

                        const cardClass = plan.current
                            ? "border-[#ccd2ec] bg-[#f0f2fc]"
                            : "border-[#e7e7f0] bg-white";

                        return (
                            <div
                                key={plan.id}
                                className="group relative flex gap-4 pb-7 last:pb-0"
                            >
                                {/* Маркер */}

                                <div
                                    className={`z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-[#fdfcff] ${markerClass}`}
                                >
                                    {plan.current ? (
                                        <Icon name="bell" size={16} />
                                    ) : (
                                        <span className="h-2 w-2 rounded-full bg-current" />
                                    )}
                                </div>

                                {/* Карточка плана */}

                                <div
                                    className={`min-w-0 flex-1 rounded-2xl border p-4 transition duration-200 group-hover:-translate-y-0.5 group-hover:border-[#c8c9e3] group-hover:shadow-[0_10px_30px_rgba(96,99,145,.1)] ${cardClass}`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-extrabold text-[#555d8a]">
                                            {plan.age}
                                        </span>

                                        <div className="flex items-center gap-1">
                                            <span className="text-[10px] font-bold text-[#5f627b]">
                                                {plan.date}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => removePlan(plan.id)}
                                                aria-label={`Удалить ${plan.name}`}
                                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#8b4969] transition hover:bg-[#f7eaf0] hover:text-[#763653]"
                                            >
                                                <Icon name="close" size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="mt-2 text-sm font-extrabold">
                                        {plan.name}
                                    </p>

                                    <p className="mt-1 text-xs text-[#61647c]">
                                        {plan.note}
                                    </p>
                                </div>
                            </div>
                        );
                    })}

                    {/* Пустой план */}

                    {plans.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-[#d8d9e8] p-8 text-center text-sm text-[#65677e]">
                            План пока пуст. Добавьте первую будущую прививку.
                        </div>
                    )}
                </div>
            </div>

            {/* Добавление вакцинации */}

            <aside className="h-fit rounded-3xl bg-[#dcd7f5] p-6 shadow-[0_14px_34px_rgba(111,104,159,.12)]">
                <h3 className="mt-5 text-lg font-extrabold">
                    Добавить вакцинирование в план
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#5e5b73]">
                    Запланируйте вакцину самостоятельно. Запись можно удалить в любой момент.
                </p>

                <form
                    onSubmit={addPlan}
                    className="mt-5 space-y-3"
                >
                    <Field
                        name="name"
                        placeholder="Название вакцины"
                        required
                    />

                    <Field
                        name="age"
                        type="number"
                        min={0}
                        max={120}
                        placeholder="Возраст, например: 27"
                        required
                    />

                    <DatePicker
                        name="date"
                        placeholder="Дата"
                        required
                    />

                    <button
                        type="submit"
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5d568d] text-xs font-extrabold text-white transition hover:bg-[#4e477e]"
                    >
                        <Icon name="plus" size={16} />
                        Добавить вакцину
                    </button>
                </form>

                <p className="mt-4 text-[10px] leading-4 text-[#5e5b73]">
                    План носит информационный характер. Перед вакцинацией проконсультируйтесь с врачом.
                </p>
            </aside>
        </section>
    );
}
