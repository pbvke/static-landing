import styles from './Header.module.css';

export default function Header() {
  return <header className={styles.header}><a className={styles.logo} href="#top">[Название]</a><nav className={styles.nav} aria-label="Основная навигация"><a href="#features">[Раздел 1]</a><a href="#about">[Раздел 2]</a></nav><a className={styles.shop} href="#features">[Ссылка] <span>↗</span></a></header>;
}
