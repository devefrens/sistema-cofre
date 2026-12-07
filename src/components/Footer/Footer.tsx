import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.note}>
        Pergunta enquanto testa: se você filtrar só “lazer”, o saldo deveria ser do mês inteiro ou só do que está na tela? 
        Decida — e anote o porquê. As duas respostas podem estar certas, desde que você saiba qual escolheu.
      </p>
    </footer>
  )
}
