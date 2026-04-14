import styles from "./Home.module.css";

const pilotos = [
  { pos: 1, nome: "Max Verstappen", equipe: "Red Bull Racing", pontos: 410 },
  { pos: 2, nome: "Charles Leclerc", equipe: "Ferrari", pontos: 350 },
  { pos: 3, nome: "Lewis Hamilton", equipe: "Ferrari", pontos: 330 },
  { pos: 4, nome: "Lando Norris", equipe: "McLaren", pontos: 300 },
  { pos: 5, nome: "George Russell", equipe: "Mercedes", pontos: 280 },
  { pos: 6, nome: "Oscar Piastri", equipe: "McLaren", pontos: 260 },
  { pos: 7, nome: "Fernando Alonso", equipe: "Aston Martin", pontos: 210 },
  { pos: 8, nome: "Carlos Sainz", equipe: "Williams", pontos: 190 },
  { pos: 9, nome: "Pierre Gasly", equipe: "Alpine", pontos: 150 },
  { pos: 10, nome: "Sergio Pérez", equipe: "Cadillac", pontos: 120 },
];

export default function Home() {
  return (
    <div className={styles.container}>

      {/* TÍTULO */}
      <div className={styles.header}>
        <h1>F1 DRIVER STANDINGS 2026</h1>
        <p>Classificação oficial da temporada</p>
      </div>

      {/* TABELA */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>POS</th>
              <th>DRIVER</th>
              <th>TEAM</th>
              <th>PTS</th>
            </tr>
          </thead>

          <tbody>
            {pilotos.map((p, i) => (
              <tr key={i}>
                <td>{p.pos}</td>
                <td className={styles.nome}>{p.nome}</td>
                <td>{p.equipe}</td>
                <td className={styles.pontos}>{p.pontos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}