import styles from './Equipes.module.css';

const equipes = [
  { nome: "Red Bull Racing", cor: "#0600EF", motor: "Ford" },
  { nome: "Ferrari", cor: "#DC0000", motor: "Ferrari" },
  { nome: "McLaren", cor: "#FF8700", motor: "Mercedes" },
  { nome: "Mercedes", cor: "#00D2BE", motor: "Mercedes" },
  { nome: "Aston Martin", cor: "#006F62", motor: "Honda" },
  { nome: "Alpine", cor: "#0090FF", motor: "Renault" },
  { nome: "Williams", cor: "#005AFF", motor: "Mercedes" },
  { nome: "Haas", cor: "#FFFFFF", motor: "Ferrari" },
  { nome: "Racing Bulls", cor: "#1E41FF", motor: "Red Bull" },
  { nome: "Audi", cor: "#E6002B", motor: "Audi" },
  { nome: "Cadillac", cor: "#464611", motor: "Cadillac" },
];

function Equipes() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Teams</h1>

      <div className={styles.grid}>
        {equipes.map((e, index) => (
          <div
            key={index}
            className={styles.card}
            style={{ borderTop: `4px solid ${e.cor}` }}
          >
            <h2>{e.nome}</h2>
            <p>Motor: {e.motor}</p>

            <div
              className={styles.bar}
              style={{ background: e.cor }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Equipes;