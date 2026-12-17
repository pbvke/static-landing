import styles from './Footer.module.css';

export default function Footer() {
  return <footer className={styles.footer}><a className={styles.logo} href="#top">[Название]</a><p>[Короткое описание]</p><div><a href="#features">[Раздел 1]</a><a href="#about">[Раздел 2]</a></div><small>© [Год] [Название]</small></footer>;
}
