import styles from './Hero.module.css';

export default function Hero() {
  return <section className={styles.hero} id="top"><div className={styles.copy}><p className={styles.eyebrow}>[КАТЕГОРИЯ]</p><h1>[Заголовок]<br /><i>[Подзаголовок]</i></h1><p className={styles.description}>[Краткое описание проекта или предложения.]</p><a className={styles.cta} href="#features">[Текст кнопки] <span>↗</span></a><div className={styles.note}><span>✳</span>[Короткое дополнительное описание]</div></div><div className={styles.art} role="img" aria-label="Макет интерфейса приложения"><div className={styles.dashboard}><div className={styles.dashHead}><span></span><span></span><span></span></div><div className={styles.dashTitle}></div><div className={styles.dashRow}><div></div><div></div><div></div></div><div className={styles.chart}><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className={styles.dashLines}><i></i><i></i><i></i></div></div></div></section>;
}
