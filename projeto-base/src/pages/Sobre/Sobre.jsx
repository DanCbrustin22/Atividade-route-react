import { useState } from 'react';
import styles from './Sobre.module.css';

function Sobre() {
  const [aba, setAba] = useState('historia');

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Fórmula 1</h1>

      {/* NAV */}
      <div className={styles.tabBar}>
        <button onClick={() => setAba('historia')}>HISTÓRIA</button>
        <button onClick={() => setAba('regras')}>REGRAS</button>
        <button onClick={() => setAba('circuitos')}>CIRCUITOS</button>
        <button onClick={() => setAba('temporadas')}>TEMPORADAS</button>
      </div>

      <div className={styles.content} key={aba}>

        {/* HISTÓRIA COMPLETA */}
        {aba === 'historia' && (
          <>
            <h2>História Completa da Fórmula 1</h2>

            <p>
              A Fórmula 1 foi criada em 1950, sendo o campeonato mais importante do automobilismo mundial.
            </p>

            <h3>Décadas:</h3>
            <ul>
              <li><b>1950–1970:</b> início da categoria, carros perigosos e pouca segurança.</li>
              <li><b>1980:</b> surgimento da aerodinâmica moderna e turbo.</li>
              <li><b>1990:</b> domínio de Schumacher e avanço tecnológico.</li>
              <li><b>2000–2010:</b> Ferrari domina com Schumacher.</li>
              <li><b>2014–2020:</b> era híbrida e domínio Mercedes.</li>
              <li><b>2021–2025:</b> domínio de Verstappen.</li>
            </ul>

            <p>
              A F1 evoluiu em segurança, tecnologia e espetáculo, se tornando um esporte global.
            </p>
          </>
        )}

        {/* REGRAS COMPLETAS */}
        {aba === 'regras' && (
          <>
            <h2>Regras da Fórmula 1</h2>

            <h3>Pontuação:</h3>
            <ul>
              <li>1º: 25 pontos</li>
              <li>2º: 18 pontos</li>
              <li>3º: 15 pontos</li>
              <li>4º ao 10º pontuam</li>
              <li>Volta mais rápida: +1 ponto</li>
            </ul>

            <h3>Bandeiras:</h3>
            <ul>
              <li>🟢 Verde: pista livre</li>
              <li>🟡 Amarela: perigo</li>
              <li>🔴 Vermelha: corrida parada</li>
              <li>🔵 Azul: dar passagem</li>
              <li>⚫ Preta: desclassificação</li>
            </ul>

            <h3>Penalidades:</h3>
            <ul>
              <li>+5 ou +10 segundos</li>
              <li>Drive-through</li>
              <li>Stop and Go</li>
              <li>Desclassificação</li>
            </ul>
          </>
        )}

        {/* CIRCUITOS COMPLETOS */}
        {aba === 'circuitos' && (
          <>
            <h2>Circuitos da Fórmula 1</h2>

            <h3>Principais pistas:</h3>

            <ul>
              <li>
                <b>Interlagos (Brasil)</b>  
                📍 São Paulo  
                📏 4.309 km  
                🏎️ Traçado técnico com subidas e descidas
              </li>

              <li>
                <b>Monaco</b>  
                📍 Monte Carlo  
                📏 3.337 km  
                🏎️ Circuito urbano mais difícil
              </li>

              <li>
                <b>Silverstone</b>  
                📍 Reino Unido  
                📏 5.891 km  
                🏎️ Alta velocidade
              </li>

              <li>
                <b>Spa-Francorchamps</b>  
                📍 Bélgica  
                📏 7.004 km  
                🏎️ Curva Eau Rouge famosa
              </li>
            </ul>

            <p>
              A F1 possui mais de 20 circuitos ao redor do mundo, incluindo urbanos e permanentes.
            </p>
          </>
        )}

        {/* TEMPORADAS COMPLETAS */}
        {aba === 'temporadas' && (
          <>
            <h2>Temporadas da Fórmula 1</h2>

            <p>Campeões recentes:</p>

            <ul>
              <li>2025 - Lewis Hamilton</li>
              <li>2024 - Max Verstappen</li>
              <li>2023 - Max Verstappen</li>
              <li>2022 - Max Verstappen</li>
              <li>2021 - Max Verstappen</li>
              <li>2020 - Lewis Hamilton</li>
              <li>2019 - Lewis Hamilton</li>
              <li>2018 - Lewis Hamilton</li>
              <li>2017 - Lewis Hamilton</li>
              <li>2016 - Nico Rosberg</li>
            </ul>

            <p>
              Desde 1950, a Fórmula 1 já teve dezenas de campeões históricos.
            </p>
          </>
        )}

      </div>
    </div>
  );
}

export default Sobre;