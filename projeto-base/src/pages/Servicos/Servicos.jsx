import styles from './Servicos.module.css';

function Servicos() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Serviços F1</h1>

      <div className={styles.grid}>

        <div className={styles.card}>
          <h2>🏎️ Equipes</h2>
          <p>
            Informações completas sobre todas as equipes da Fórmula 1,
            incluindo desempenho, carros e histórico.
          </p>
        </div>

        <div className={styles.card}>
          <h2>👨‍✈️ Pilotos</h2>
          <p>
            Dados atualizados dos pilotos, estatísticas, vitórias
            e classificação no campeonato.
          </p>
        </div>

        <div className={styles.card}>
          <h2>📊 Classificação</h2>
          <p>
            Tabela atualizada do campeonato de pilotos e construtores
            com pontuação em tempo real.
          </p>
        </div>

        <div className={styles.card}>
          <h2>📅 Calendário</h2>
          <p>
            Acompanhe todas as corridas da temporada, datas,
            horários e circuitos.
          </p>
        </div>
                
        <div className={styles.card}>
          <h2>📞 Telefone</h2>
          <p>
            Entre em contato conosco para dúvidas, sugestões ou
            parcerias. Estamos à disposição para atender você!
          </p>
        </div>

      </div>
    </div>
  );
}

export default Servicos;