import type { AdvantagesProps } from "../AboutUsAdvantages.types";

export default function AboutUsAdvantages({ advantages }: AdvantagesProps) {
  return (
    <div className="about__section about__section--advantages">
      <p className="about__subtitle">
        Переваги доставки суші та ролів SushiGo:
      </p>

      <ul className="about__list">
        {advantages.map((advantageText) => (
          <li key={advantageText} className="about__list-item">
            {advantageText}
          </li>
        ))}
      </ul>

      <span className="about__note">*деталі акції уточнюйте в оператора</span>
    </div>
  );
}
