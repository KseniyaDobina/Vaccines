import type {FormEvent} from "react";
import type {Profile} from "@/types/vaccination.ts";
import {Icon} from "../../components/ui/Icon";
import {Field} from "../../components/ui/Field/Field";
import {ProfileData} from "./ProfileData";
import {DatePicker} from "@/components/ui/DatePicker/DatePicker.tsx";

// type ProfilePageProps = {
//     profile: Profile;
//     editing: boolean;
//     onEdit: () => void;
//     onCancel: () => void;
//     onSave: (event: FormEvent<HTMLFormElement>) => void
// };

export function ProfilePage({
                                profile,
                                editing,
                                onEdit,
                                onCancel,
                                onSave,
                            }: {
    profile: { fullName: string; email: string; birthday: string };
    editing: boolean;
    onEdit: () => void;
    onCancel: () => void;
    onSave: (event: FormEvent<HTMLFormElement>) => void;
}) {
    return (
        <section
            className="mt-9 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:mt-11 2xl:grid-cols-[minmax(0,1fr)_390px] 2xl:gap-8">
            <div className="rounded-[24px] border border-[#e1e3f0] bg-[#fdfcff] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9e9f2] pb-6">
                    <div className="flex items-center gap-4">
                        <div
                            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e5e9fa] text-xl font-extrabold text-[#6274ac]">ДК
                        </div>
                        <div><h2 className="text-lg font-extrabold">{profile.fullName}</h2><p
                            className="mt-1 text-xs text-[#62657d]">Профиль клиента</p></div>
                    </div>
                    {!editing && <button onClick={onEdit}
                                         className="flex items-center gap-2 rounded-xl border border-[#dadbea] px-4 py-2.5 text-xs font-extrabold text-[#656987] hover:bg-[#f1f1f9]">
                        <Icon name="edit" size={16}/>Редактировать</button>}
                </div>
                {editing ? (
                    <form onSubmit={onSave} className="mt-6 space-y-4">
                        <Field label="ФИО" name="fullName" defaultValue={profile.fullName} required/>
                        <Field label="Электронная почта" name="email" type="email" defaultValue={profile.email}
                               required/>
                        <DatePicker
                            label="Дата рождения"
                            name="birthday"
                            placeholder="Дата рождения"
                            defaultValue={profile.birthday}
                            required/>
                        <div className="grid gap-3 pt-2 sm:flex sm:flex-wrap">
                            <button
                                className="min-h-12 rounded-xl bg-[#566da8] px-5 py-3 text-xs font-extrabold text-white">Сохранить
                                изменения
                            </button>
                            <button type="button" onClick={onCancel}
                                    className="min-h-12 rounded-xl border border-[#aeb2c7] px-5 py-3 text-xs font-extrabold text-[#555872]">Отмена
                            </button>
                        </div>
                    </form>
                ) : (
                    <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                        <ProfileData label="ФИО" value={profile.fullName}/>
                        <ProfileData label="Почта" value={profile.email}/>
                        <ProfileData label="Дата рождения" value={new Intl.DateTimeFormat("ru-RU", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        }).format(new Date(`${profile.birthday}T12:00:00`))}/>
                        <ProfileData label="Возраст" value="15 лет"/>
                    </dl>
                )}
                <div className="mt-8 border-t border-[#e9e9f2] pt-6">
                    <button onClick={() => window.alert("Это учебный проект: выход из аккаунта пока не подключен.")}
                            className="flex items-center gap-2 text-xs font-extrabold text-[#9b657e]"><Icon
                        name="logout" size={17}/>Выйти из профиля
                    </button>
                </div>
            </div>
            <div className="h-fit rounded-[24px] bg-[#dfe8f8] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 text-[#6478af]"><Icon
                    name="shield" size={23}/></div>
                <h3 className="mt-5 text-base font-extrabold">Безопасность данных</h3>
                <p className="mt-2 text-xs leading-5 text-[#5d6179]">Ваши данные используются только для персонализации
                    учебного макета и не отправляются на сервер.</p>
                <div className="mt-5 rounded-2xl bg-white/55 p-4 text-[11px] leading-5 text-[#5d6179]">Вы в любой момент
                    можете изменить информацию или выйти из профиля.
                </div>
            </div>
        </section>
    );
}

