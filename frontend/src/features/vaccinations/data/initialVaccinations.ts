import type {Vaccination} from "../../../types/vaccination";

export const initialVaccinations: Vaccination[] = [
    {
        id: 1,
        name: "Грипп",
        dose: "Ежегодная вакцинация",
        date: "12 октября 2024",
        clinic: "Клиника «Медси»",
        status: "done",
        tone: "coral"
    },
    {
        id: 2,
        name: "Гепатит B",
        dose: "Доза 2 из 3",
        date: "18 мая 2026",
        clinic: "Городская поликлиника № 4",
        status: "done",
        tone: "violet"
    },
    {
        id: 3,
        name: "Столбняк",
        dose: "Ревакцинация",
        date: "03 февраля 2022",
        clinic: "Клиника «Рассвет»",
        status: "done",
        tone: "mint"
    },
];
