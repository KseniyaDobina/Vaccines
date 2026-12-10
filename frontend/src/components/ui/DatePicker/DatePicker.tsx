import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import "./DatePicker.css";

type DatePickerProps = {
    label?: string;
    name: string;
    required?: boolean;
    defaultValue?: string;
    placeholder?: string;
};

const MONTHS = [
    "Январь", "Февраль", "Март", "Апрель",
    "Май", "Июнь", "Июль", "Август",
    "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function formatDate(date: string) {
    if (!date) return "";

    const [year, month, day] = date.split("-");
    return `${day}.${month}.${year}`;
}

// Проверяем, существует ли введённая дата
function parseDate(value: string): string | null {
    const match = value.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);

    if (!match) return null;

    const [, day, month, year] = match;

    const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    if (
        date.getFullYear() !== Number(year) ||
        date.getMonth() !== Number(month) - 1 ||
        date.getDate() !== Number(day)
    ) {
        return null;
    }

    return `${year}-${month}-${day}`;
}

// Автоматически добавляем точки и ограничиваем ввод 8 цифрами
function formatInputDate(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 8);

    if (digits.length <= 2) return digits;

    if (digits.length <= 4) {
        return `${digits.slice(0, 2)}.${digits.slice(2)}`;
    }

    return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`;
}

export function DatePicker({
                               label,
                               name,
                               required,
                               defaultValue = "",
                               placeholder = "ДД.ММ.ГГГГ"
                           }: DatePickerProps) {
    const [selectedDate, setSelectedDate] = useState(defaultValue);
    const [inputValue, setInputValue] = useState(formatDate(defaultValue));
    const [isOpen, setIsOpen] = useState(false);

    const initialDate = defaultValue
        ? new Date(`${defaultValue}T12:00:00`)
        : new Date();

    const [currentMonth, setCurrentMonth] = useState(
        new Date(
            initialDate.getFullYear(),
            initialDate.getMonth(),
            1
        )
    );

    const [position, setPosition] = useState({
        top: 0,
        left: 0
    });

    const wrapperRef = useRef<HTMLDivElement>(null);
    const calendarRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const CURRENT_YEAR = new Date().getFullYear();
    const MAX_YEAR = CURRENT_YEAR + 80;

    const YEARS = Array.from(
        { length: MAX_YEAR - 1900 + 1 },
        (_, index) => MAX_YEAR - index
    );

    // Рассчитываем положение календаря относительно поля
    useEffect(() => {
        if (!isOpen) return;

        function updatePosition() {
            const input = inputRef.current;
            if (!input) return;

            const rect = input.getBoundingClientRect();

            const calendarWidth = 280;
            const calendarHeight = 300;
            const gap = 8;
            const margin = 16;

            const spaceAbove = rect.top;
            const spaceBelow = window.innerHeight - rect.bottom;

            const openAbove =
                spaceAbove >= calendarHeight + gap ||
                spaceAbove > spaceBelow;

            let top = openAbove
                ? rect.top - calendarHeight - gap
                : rect.bottom + gap;

            let left = rect.right - calendarWidth;

            // Не даём календарю выйти за границы экрана
            top = Math.max(
                margin,
                Math.min(top, window.innerHeight - calendarHeight - margin)
            );

            left = Math.max(
                margin,
                Math.min(left, window.innerWidth - calendarWidth - margin)
            );

            setPosition({ top, left });
        }

        updatePosition();

        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);

        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [isOpen]);

    // Закрываем календарь при клике за его пределами или Escape
    useEffect(() => {
        if (!isOpen) return;

        function handleOutsideClick(event: PointerEvent) {
            const target = event.target as Node;

            if (
                !wrapperRef.current?.contains(target) &&
                !calendarRef.current?.contains(target)
            ) {
                setIsOpen(false);
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopImmediatePropagation();
                setIsOpen(false);
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick);
        window.addEventListener("keydown", handleEscape, true);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
            window.removeEventListener("keydown", handleEscape, true);
        };
    }, [isOpen]);

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const firstDay = (
        new Date(year, month, 1).getDay() + 6
    ) % 7;

    const days = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
    ];

    function changeMonth(direction: number) {
        setCurrentMonth(
            new Date(year, month + direction, 1)
        );
    }

    function selectDate(day: number) {
        const value = [
            year,
            String(month + 1).padStart(2, "0"),
            String(day).padStart(2, "0")
        ].join("-");

        setSelectedDate(value);
        setInputValue(formatDate(value));
        setIsOpen(false);
    }

    const today = new Date();

    const todayValue = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    return (
        <div className="date-picker" ref={wrapperRef}>
            {label && (
                <label
                    className="date-picker__label"
                    htmlFor={name}
                >
                    {label}
                </label>
            )}

            <div className="date-picker__control">
                <input
                    ref={inputRef}
                    id={name}
                    type="text"
                    className="date-picker__input"
                    placeholder={placeholder}
                    value={inputValue}
                    required={required}
                    maxLength={10}
                    inputMode="numeric"
                    pattern="\d{2}\.\d{2}\.\d{4}"
                    title="Введите дату в формате ДД.ММ.ГГГГ"
                    onChange={(event) => {
                        const value = formatInputDate(event.target.value);

                        setInputValue(value);

                        const parsedDate = parseDate(value);

                        if (parsedDate) {
                            setSelectedDate(parsedDate);

                            const [year, month] = parsedDate.split("-");

                            setCurrentMonth(
                                new Date(
                                    Number(year),
                                    Number(month) - 1,
                                    1
                                )
                            );
                        } else {
                            setSelectedDate("");
                        }

                        if (value.length === 10 && !parsedDate) {
                            event.target.setCustomValidity(
                                "Введите существующую дату"
                            );
                        } else {
                            event.target.setCustomValidity("");
                        }
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();

                            const parsedDate = parseDate(inputValue);

                            if (parsedDate) {
                                setSelectedDate(parsedDate);
                                setIsOpen(false);
                            } else {
                                event.currentTarget.setCustomValidity(
                                    "Введите корректную дату в формате ДД.ММ.ГГГГ"
                                );
                                event.currentTarget.reportValidity();
                            }
                        }
                    }}

                    onClick={() => setIsOpen(true)}
                />

                <button
                    type="button"
                    className="date-picker__toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Открыть календарь"
                    aria-expanded={isOpen}
                >
                    ▦
                </button>
            </div>

            <input
                type="hidden"
                name={name}
                value={selectedDate}
            />

            {isOpen && createPortal(
                <div
                    ref={calendarRef}
                    className="date-picker__calendar"
                    role="dialog"
                    aria-label="Выбор даты"
                    style={{
                        position: "fixed",
                        top: position.top,
                        left: position.left
                    }}
                >

                    <div className="date-picker__header">
                        <button
                            type="button"
                            onClick={() => changeMonth(-1)}
                            aria-label="Предыдущий месяц"
                        >
                            ‹
                        </button>

                        <div className="date-picker__selectors">
                            <select
                                className="date-picker__month"
                                value={month}
                                onChange={(event) => {
                                    setCurrentMonth(
                                        new Date(year, Number(event.target.value), 1)
                                    );
                                }}
                                aria-label="Выбрать месяц"
                            >
                                {MONTHS.map((monthName, index) => (
                                    <option key={monthName} value={index}>
                                        {monthName}
                                    </option>
                                ))}
                            </select>

                            <select
                                className="date-picker__year"
                                value={year}
                                onChange={(event) => {
                                    setCurrentMonth(
                                        new Date(Number(event.target.value), month, 1)
                                    );
                                }}
                                aria-label="Выбрать год"
                            >
                                {YEARS.map((yearOption) => (
                                    <option key={yearOption} value={yearOption}>
                                        {yearOption}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            type="button"
                            onClick={() => changeMonth(1)}
                            aria-label="Следующий месяц"
                        >
                            ›
                        </button>
                    </div>


                    <div className="date-picker__grid">
                        {WEEKDAYS.map((day) => (
                            <span
                                key={day}
                                className="date-picker__weekday"
                            >
                                {day}
                            </span>
                        ))}

                        {days.map((day, index) => {
                            if (day === null) {
                                return <span key={`empty-${index}`} />;
                            }

                            const value = [
                                year,
                                String(month + 1).padStart(2, "0"),
                                String(day).padStart(2, "0")
                            ].join("-");

                            const isSelected = value === selectedDate;
                            const isToday = value === todayValue;

                            return (
                                <button
                                    key={day}
                                    type="button"
                                    className={[
                                        "date-picker__day",
                                        isSelected && "is-selected",
                                        isToday && "is-today"
                                    ].filter(Boolean).join(" ")}
                                    onClick={() => selectDate(day)}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
