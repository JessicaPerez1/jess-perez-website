import "../styles/global.css";

import styles from "./layout.module.css";
import SplashScreen from "../components/SplashScreen";
import ProjectsNavigation from "../components/ProjectsNavigation";
import SiteName from "../components/SiteName";

const siteUrl = process.env.SITE_URL;

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Jessica Perez-Jacob",
    template: "%s | Jessica Perez-Jacob",
  },
  description: "Jessica Perez Portfolio and Projects",
  icons: [{ rel: "icon", url: "/tv-glitch.png" }],
  ...(siteUrl ? { openGraph: { images: ["/tv-glitch.png"] } } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SplashScreen />
        <div className={styles.container}>
          <div className={styles.innerContainer}>
            <header className={styles.header}>
              <h2 className={`${styles.name} ${styles.headerNoBreak}`}>
                <SiteName />
              </h2>
              <p className={`${styles.title} ${styles.headerNoBreak}`}>
                Software engineer at
                {" "}
                <a href="https://work.co" target="_blank" rel="noopener noreferrer">
                  Work&Co
                </a>
              </p>
              <section className={styles.contactSection} aria-label="Contact and profiles">
                <ul className={styles.profileLinks}>
                  <li>
                    <a
                      className={`${styles.emailLink} ${styles.emailUnderline}`}
                      aria-label="Email Jessica Perez-Jacob at 1jessicaperez@gmail.com"
                      href="mailto:1jessicaperez@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      1jessicaperez@gmail.com
                    </a>
                  </li>
                  <li>
                    <a
                      className={styles.linkedinLink}
                      href="https://www.linkedin.com/in/jessica-p-a13a20b5/"
                      title="Open LinkedIn profile"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      className={styles.githubLink}
                      href="https://github.com/JessicaPerez1"
                      title="Open personal GitHub profile"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Personal GitHub
                    </a>
                    <span aria-hidden="true"> / </span>
                    <a
                      className={styles.githubLink}
                      href="https://github.com/jesspworkandco"
                      title="Open work GitHub profile"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Work GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      className={styles.cvLink}
                      href="/assets/Jess_Perez_CV.pdf"
                      title="Open CV"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      CV
                    </a>
                  </li>
                </ul>
              </section>
              <ProjectsNavigation />
            </header>
            <main className={styles.main}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
