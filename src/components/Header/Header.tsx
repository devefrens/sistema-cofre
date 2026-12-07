import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerTitle}>
        <b className={styles.title}>💰 Meu Cofrinho — prévia</b>

        <span className={styles.headerDadosEx}>DEMO • dados de exemplo</span>
      </div>
    </header>
  )
}
