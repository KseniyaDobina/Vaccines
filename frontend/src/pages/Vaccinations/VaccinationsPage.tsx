
import { ViewButton } from "@/components/ui/ViewButton";
import { VaccinationCalendar } from "@/features/vaccinations/components/VaccinationCalendar";
import { VaccinationList } from "@/features/vaccinations/components/VaccinationList";
import type { Vaccination } from "@/types/vaccination";

type VaccinationsPageProps = {
    items: Vaccination[];
    viewMode: "list" | "calendar";
    onViewModeChange: (mode: "list" | "calendar") => void;
};

export function VaccinationsPage({
                                     items,
                                     viewMode,
                                     onViewModeChange,
                                 }: VaccinationsPageProps) {
    return (
        <section className="mt-9">
            <div className="mb-4 flex justify-stretch sm:justify-end">
                <div className="grid w-full grid-cols-2 rounded-xl border border-[#b9bdcf] bg-[#fdfcff] p-1 sm:flex sm:w-auto">
                    <ViewButton
                        active={viewMode === "list"}
                        icon="list"
                        label="Список"
                        onClick={() => onViewModeChange("list")}
                    />

                    <ViewButton
                        active={viewMode === "calendar"}
                        icon="calendar"
                        label="Календарь"
                        onClick={() => onViewModeChange("calendar")}
                    />
                </div>
            </div>

            {viewMode === "list" ? (
                <VaccinationList items={items} />
            ) : (
                <VaccinationCalendar items={items} />
            )}
        </section>
    );
}
