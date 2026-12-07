import styles from './Display.module.css';

export default function Display() {
  return (
    <section className={styles.containerDisplay}>
      <div className={styles.totals}>
        <div className={styles.entradas}>
          <small>↑ ENTRADAS (FILTRADAS)</small>
          <span className={styles.valorEntrada}>R$ 4.100,00</span>
        </div>

        <div className={styles.saidas}>
          <small>↓ SAÍDAS (FILTRADAS)</small>
          <span className={styles.valorSaida}>R$ 905,00</span>
        </div>

        <div className={styles.saldos}>
          <small>= SALDO</small>
          <span className={styles.valorSaldo}>R$ 3.195,00</span>
        </div>
      </div>
    </section>
  )
}
