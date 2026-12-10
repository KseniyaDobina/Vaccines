import type { SectionName } from "../components/Layout/navigation";

export function sectionSubtitle(section: SectionName): string {
 const subtitles: Partial<Record<SectionName, string>> = {
  "Мои прививки": "История уже сделанных вакцинаций.",
  "План прививок": "Будущие вакцинации с привязкой к вашему возрасту.",
  "Профиль": "Личные данные для персональных рекомендаций.",
  "О проекте": "История учебного проекта и его автор.",
 };
 return subtitles[section] ?? "Ваша история вакцинации всегда под рукой.";
}
