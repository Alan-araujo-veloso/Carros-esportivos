import  React, { useState } from 'react'
import './App.css'
import foto1preto from './assets/images/ft1.webp'
import Z from './assets/images/Z.png'
import foto2amarelo from './assets/images/foto2amarelo.webp'
import yellocar from './assets/images/yellocar.webp'


const fotosdaterceirasecao =[
  Z,
  foto1preto,
  foto2amarelo,
  yellocar
];

export default function app() {

const [fotoAtiva, setFotoAtiva] = useState(0);

  return (
    <>
    <li>
    <img src={Z}  alt="logoz"style={{width: '100%', maxHeigth: '300px' }}  />
          <h3 className="legenda-figurada">    </h3>
          <p> Modelos exclusivos projetados para quem exige o extraordinário.</p>
          </li>

        <div>
          <h1> SUPERESPORTIVOS </h1> 
          <p>
            Explore uma seleção de máquinas que desafiam os limites do design e da potência.
          </p>
        </div>
  <li>
    <img src={foto1preto} alt="Foto do carro" style={{width: '100%', maxWidth:'300px' }} />
          <h2 className="legenda-figura">    </h2>
          <p>       </p>
          </li>

          <li>
    <img src={ foto2amarelo} alt="Foto3" style={{width: '100%', maxWidth:'300px' }} />
          <h3 className="foto-carro-amarelo">    </h3>
          <p>         </p>
          </li>

<li key="galeria-interativa">
          <div className= "galeria-container">
            <p className="galeria-subtitulo"> Galeria Interativa - Zephyr</p>
            
            <div className="foto-principal-wrapper">
              <img
              src={fotosdaterceirasecao[fotoAtiva]}
              alt="carro Selecionado"
              className="foto-principal"
              />
              <span className="galeria-contador">
{fotoAtiva + 1} / {fotosdaterceirasecao.length}
              </span>
            </div>

            <div className="miniaturas-container">
              {fotosdaterceirasecao.map((foto, index) => (
                <button
                  key={index}
                  onClick={() => setFotoAtiva(index)}
                  type="button"
                  className={`miniatura-botao ${ fotoAtiva === index ? 'ativo' : ''}`}
                  >

                  <img src={foto} alt={`Miniatura ${index + 1}`} className="miniatura-imagem" />
                </button>
              ))}
            </div>
          </div>

          </li>
          </>
  )
}
