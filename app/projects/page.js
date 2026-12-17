import Link from "next/link";
import Image from "next/image";
import utilStyles from "../../styles/utils.module.css";
import projects from "../../data/projects.json";
import { formatProjectDate } from "../../lib/date";

export default function Projects() {
  return (
    <section className={utilStyles.section}>
      <ul className={utilStyles.list}>
        {projects?.length &&
          projects.map(({ date, title, description, image, href }) => (
            <li className={utilStyles.listItem} key={title}>
              <Link href={href} target="_blank" rel="noopener noreferrer">
                <span className={utilStyles.projectTitleGroup}>
                  <span className={utilStyles.projectTitleNoBreak}>{title}</span>
                </span>
                <span className={utilStyles.projectDescription}>{description}</span>
                <span className={utilStyles.projectDate}>
                  <time dateTime={date}>{formatProjectDate(date)}</time>
                </span>
                <span className={utilStyles.projectImageReveal} aria-hidden="true">
                  <Image
                    className={utilStyles.projectImage}
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 90vw, 32rem"
                    unoptimized={image.src.includes("ssense.png")}
                  />
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
