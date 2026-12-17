import styles from './Features.module.css';

const items = [
  { number: '01', title: '[Заголовок карточки]', text: '[Краткое описание карточки.]' },
  { number: '02', title: '[Заголовок карточки]', text: '[Краткое описание карточки.]' },
  { number: '03', title: '[Заголовок карточки]', text: '[Краткое описание карточки.]' }
];

export default function Features() {
  return <section className={styles.section} id="features"><div className={styles.heading} id="about"><p>[НАЗВАНИЕ СЕКЦИИ]</p><h2>[Заголовок секции]</h2></div><div className={styles.grid}>{items.map(item => <article className={styles.card} key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>;
}
