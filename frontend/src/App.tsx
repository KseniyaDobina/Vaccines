
import { useEffect, useMemo, useState, type FormEvent } from "react";

import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { MobileNavigation } from "@/components/Layout/MobileNavigation";
import type { SectionName } from "@/components/Layout/navigation";

import { Toast } from "./components/common/Toast";

import { DashboardPage } from "./pages/Dashboard/DashboardPage";
import { VaccinationsPage } from "./pages/Vaccinations/VaccinationsPage";
import { FuturePlan } from "./pages/VaccinationPlan/FuturePlan";
import { ProfilePage } from "./pages/Profile/ProfilePage";
import { AboutPage } from "./pages/About/AboutPage";
import CatPage from "./pages/Test/Loader";

import { AddVaccinationModal } from "./features/vaccinations/components/AddVaccinationModal";
import { initialVaccinations } from "./features/vaccinations/data/initialVaccinations";

import type { Vaccination, Profile } from "./types/vaccination";

import { sectionSubtitle } from "./app/sectionSubtitle";

export default function App() {
    // ==============================
    // State
    // ==============================

    const [activeSection, setActiveSection] = useState<SectionName>("Обзор");

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isToastVisible, setIsToastVisible] = useState(false);

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

    const [viewMode, setViewMode] = useState<"list" | "calendar">("list");

    const [vaccinations, setVaccinations] = useState<Vaccination[]>(
        initialVaccinations
    );

    const [profile, setProfile] = useState<Profile>({
        fullName: "Имя пользователя",
        email: "user@example.com",
        birthday: "2000-01-01",
    });

    // ==============================
    // Effects
    // ==============================

    useEffect(() => {
        function handleEscape(event: KeyboardEvent) {
            if (event.key !== "Escape") return;

            setIsAddModalOpen(false);
            setIsProfileMenuOpen(false);
        }

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    useEffect(() => {
        if (!isToastVisible) return;

        const timeoutId = window.setTimeout(() => {
            setIsToastVisible(false);
        }, 3000);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [isToastVisible]);

    // ==============================
    // Derived data
    // ==============================

    const totalCompleted = useMemo(
        () => vaccinations.filter((item) => item.status === "done").length,
        [vaccinations]
    );

    const visibleVaccinations =
        activeSection === "Мои прививки"
            ? vaccinations
            : vaccinations.slice(0, 3);

    // ==============================
    // Vaccination handlers
    // ==============================

    function handleAddVaccination(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = new FormData(event.currentTarget);
        const dateValue = String(form.get("date") ?? "");

        const formattedDate = dateValue
            ? new Intl.DateTimeFormat("ru-RU", {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }).format(new Date(`${dateValue}T12:00:00`))
            : "Дата не указана";

        setVaccinations((current) => [
            {
                id: Date.now(),
                name: String(form.get("name") ?? ""),
                dose: String(form.get("dose") ?? ""),
                date: formattedDate,
                clinic: String(form.get("clinic") ?? ""),
                status: "done",
                tone: "blue",
            },
            ...current,
        ]);

        setIsAddModalOpen(false);
        setIsToastVisible(true);
    }

    // ==============================
    // Profile handlers
    // ==============================

    function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        setProfile({
            fullName: String(form.get("fullName") ?? ""),
            email: String(form.get("email") ?? ""),
            birthday: String(form.get("birthday") ?? ""),
        });

        setIsEditingProfile(false);
        setIsToastVisible(true);
    }

    // ==============================
    // Navigation
    // ==============================

    function navigate(section: SectionName) {
        setActiveSection(section);
        setIsProfileMenuOpen(false);
    }

    // ==============================
    // Render
    // ==============================

    return (
        <div className="min-h-screen bg-[#f6f7fc] text-[#292b45]">
            <Sidebar
                active={activeSection}
                onNavigate={navigate}
            />

            <main className="min-w-0 pb-32 xl:ml-66 xl:pb-12 2xl:ml-72">
                <Header
                    profile={profile}
                    isProfileMenuOpen={isProfileMenuOpen}
                    onToggleProfileMenu={() =>
                        setIsProfileMenuOpen((open) => !open)
                    }
                    onNavigate={navigate}
                />

                <div className="relative mx-auto w-full max-w-330 min-w-0 px-4 py-8 sm:px-8 lg:px-11 lg:py-11 2xl:max-w-[1720px] 2xl:px-14 2xl:py-14 min-[2300px]:max-w-[2040px] min-[2300px]:px-16 min-[3200px]:max-w-[2280px]">
                    {/* Page heading */}

                    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <h1 className="text-3xl font-extrabold tracking-[-.045em] sm:text-[40px]">
                                {activeSection === "Обзор"
                                    ? `Добрый день, ${profile.fullName.split(" ")[0]}`
                                    : activeSection}
                            </h1>

                            <p className="mt-2 text-sm text-[#5f627b] sm:text-base">
                                {sectionSubtitle(activeSection)}
                            </p>
                        </div>

                        {(activeSection === "Обзор" ||
                            activeSection === "Мои прививки") && (
                            <button
                                type="button"
                                onClick={() => setIsAddModalOpen(true)}
                                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#566da8] px-5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(111,130,189,.24)] transition hover:-translate-y-0.5 hover:bg-[#475c96]"
                            >
                                <span aria-hidden="true">＋</span>
                                Добавить прививку
                            </button>
                        )}
                    </section>

                    {/* Page content */}

                    {activeSection === "Обзор" && (
                        <DashboardPage
                            vaccinations={visibleVaccinations}
                            totalCompleted={totalCompleted}
                            onShowAll={() => navigate("Мои прививки")}
                            onOpenPlan={() => navigate("План прививок")}
                        />
                    )}

                    {activeSection === "Мои прививки" && (
                        <VaccinationsPage
                            items={visibleVaccinations}
                            viewMode={viewMode}
                            onViewModeChange={setViewMode}
                        />
                    )}

                    {activeSection === "План прививок" && <FuturePlan />}

                    {activeSection === "Профиль" && (
                        <ProfilePage
                            profile={profile}
                            editing={isEditingProfile}
                            onEdit={() => setIsEditingProfile(true)}
                            onCancel={() => setIsEditingProfile(false)}
                            onSave={handleSaveProfile}
                        />
                    )}

                    {activeSection === "О проекте" && <AboutPage />}

                    {activeSection === "Котик" && <CatPage />}
                </div>
            </main>

            {/* Mobile navigation */}

            <MobileNavigation
                active={activeSection}
                onNavigate={navigate}
            />

            {/* Modals and notifications */}

            <AddVaccinationModal
                open={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={handleAddVaccination}
            />

            <Toast visible={isToastVisible} />
        </div>
    );
}
