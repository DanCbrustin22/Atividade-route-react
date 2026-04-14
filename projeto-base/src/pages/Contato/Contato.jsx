import styles from './Contato.module.css';
function Contato() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contato</h1>

      <p>Email: contato@email.com</p>
      <p>Telefone: (19) 99999-9999</p>

      <form className={styles.form}>
        <input className={styles.input} type="text" placeholder="Nome" />
        <input className={styles.input} type="email" placeholder="Email" />
        <textarea className={styles.textarea} placeholder="Mensagem"></textarea>
        <button className={styles.button}>Enviar</button>
      </form>
    </div>
  );
}

export default Contato;