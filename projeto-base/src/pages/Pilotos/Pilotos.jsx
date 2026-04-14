import styles from './Pilotos.module.css';

const pilotos = [
  { nome: "Max Verstappen", equipe: "Red Bull Racing", cor: "#0600EF" },
  { nome: "Isack Hadjar", equipe: "Red Bull Racing", cor: "#0600EF" },

  { nome: "Lewis Hamilton", equipe: "Ferrari", cor: "#DC0000" },
  { nome: "Charles Leclerc", equipe: "Ferrari", cor: "#DC0000" },

  { nome: "Lando Norris", equipe: "McLaren", cor: "#FF8700" },
  { nome: "Oscar Piastri", equipe: "McLaren", cor: "#FF8700" },

  { nome: "George Russell", equipe: "Mercedes", cor: "#00D2BE" },
  { nome: "Kimi Antonelli", equipe: "Mercedes", cor: "#00D2BE" },

  { nome: "Fernando Alonso", equipe: "Aston Martin", cor: "#006F62" },
  { nome: "Lance Stroll", equipe: "Aston Martin", cor: "#006F62" },

  { nome: "Pierre Gasly", equipe: "Alpine", cor: "#0090FF" },
  { nome: "Franco Colapinto", equipe: "Alpine", cor: "#0090FF" },

  { nome: "Carlos Sainz", equipe: "Williams", cor: "#005AFF" },
  { nome: "Alexander Albon", equipe: "Williams", cor: "#005AFF" },

  { nome: "Esteban Ocon", equipe: "Haas", cor: "#FFFFFF" },

  { nome: "Liam Lawson", equipe: "Racing Bulls", cor: "#1E41FF" },
  { nome: "Arvid Lindblad", equipe: "Racing Bulls", cor: "#1E41FF" },

  { nome: "Valtteri Bottas", equipe: "Cadillac", cor: "#464611" },
  { nome: "Sergio Pérez", equipe: "Cadillac", cor: "#464611" },

  { nome: "Nico Hülkenberg", equipe: "Audi", cor: "#E6002B" },
  { nome: "Gabriel Bortoleto", equipe: "Audi", cor: "#E6002B" },
];

function Pilotos() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Drivers</h1>

      <div className={styles.grid}>
        {pilotos.map((p, index) => (
          <div
            key={index}
            className={styles.card}
            style={{ borderTop: `4px solid ${p.cor}` }}
          >
            <div className={styles.info}>
              <h2>{p.nome}</h2>
              <p>{p.equipe}</p>
            </div>

            <div
              className={styles.teamBar}
              style={{ background: p.cor }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pilotos;