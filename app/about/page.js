import aboutInfo from "../../data/about.json";
import utilStyles from "../../styles/utils.module.css";

export default function AboutPage() {
  return (
    <section className={utilStyles.section}>
      <ul className={utilStyles.list}>
        {aboutInfo.map((item) => (
          <li key={item} className={utilStyles.listItem}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}