
import { Icon } from "@/components/ui/Icon";
import { StatCard } from "@/features/dashboard/components/StatCard";
import { VaccinationList } from "@/features/vaccinations/components/VaccinationList";
import type { Vaccination } from "@/types/vaccination";

import "./DashboardPage.css";

type DashboardPageProps = {
    vaccinations: Vaccination[];
    totalCompleted: number;
    onShowAll: () => void;
    onOpenPlan: () => void;
};

export function DashboardPage({
                                  vaccinations,
                                  totalCompleted,
                                  onShowAll,
                                  onOpenPlan,
                              }: DashboardPageProps) {
    return (
        <>
            <section className="dashboard-overview">
                <article className="dashboard-next">
                    <div className="dashboard-next__content">
                        <div className="dashboard-next__header">
                            <div>
                                <span className="dashboard-next__badge">
                                    Следующая вакцина
                                </span>

                                <h2 className="dashboard-next__title">
                                    Гепатит B
                                </h2>

                                <p className="dashboard-next__subtitle">
                                    Финальный этап курса
                                </p>
                            </div>

                            <div className="dashboard-next__icon">
                                <Icon name="syringe" size={24} />
                            </div>
                        </div>

                        <div className="dashboard-next__footer">
                            <div>
                                <p className="dashboard-next__date-label">
                                    Рекомендуемая дата
                                </p>

                                <p className="dashboard-next__date">
                                    18 мая 2025
                                </p>
                            </div>

                            <button
                                type="button"
                                aria-label="Открыть следующую вакцинацию"
                                className="dashboard-next__button"
                            >
                                <Icon name="arrow" size={17} />
                            </button>
                        </div>
                    </div>
                </article>

                <StatCard
                    value={String(totalCompleted)}
                    label="прививки внесено"
                    hint="Данные из вашей истории"
                    icon="check"
                    color="bg-[#f5e8f5] text-[#704775]"
                />

                <StatCard
                    value="86%"
                    label="календаря выполнено"
                    hint="Демонстрационный показатель"
                    icon="shield"
                    color="bg-[#e7e8fb] text-[#6d6ca9]"
                    progress
                />
            </section>

            <section className="dashboard-content">
                <VaccinationList
                    items={vaccinations}
                    onShowAll={onShowAll}
                />

                <aside className="dashboard-protection">
                    <div className="dashboard-protection__header">
                        <h2 className="dashboard-protection__title">
                            Защита
                        </h2>

                        <span className="dashboard-protection__count">
                            6 из 7
                        </span>
                    </div>

                    <div className="dashboard-protection__chart">
                        <div className="dashboard-protection__chart-inner">
                            <span className="dashboard-protection__percentage">
                                86%
                            </span>

                            <span className="dashboard-protection__status">
                                готово
                            </span>
                        </div>
                    </div>

                    <p className="dashboard-protection__description">
                        В календаре осталась одна рекомендованная вакцина.
                    </p>

                    <button
                        type="button"
                        onClick={onOpenPlan}
                        className="dashboard-protection__button"
                    >
                        Открыть план
                    </button>
                </aside>
            </section>
        </>
    );
}
