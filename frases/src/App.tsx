import { useState } from 'react'
import LogoImg from './assets/logo.png'
import './App.css'

function App() {
  const [textFrase, setTextFrase] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(0);

  const allFrases = [
    {
      id: 1,
      categoria: "motivação",
      frases: [
        "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
        "Acredite em si mesmo e todo o resto virá naturalmente.",
        "A única maneira de fazer um excelente trabalho é amar o que você faz.",
        "Não espere por oportunidades, crie-as.",
        "O fracasso é apenas a oportunidade de começar de novo, desta vez de forma mais inteligente."
      ]
    },
    {
      id: 2,
      categoria: "bem-estar",
      frases: [
        "Cuide do seu corpo, é o único lugar que você tem para viver.",
        "A felicidade não é algo pronto. Ela vem de suas próprias ações.",
        "Respire fundo, relaxe e deixe ir o que você não pode controlar.",
        "A gratidão transforma o que temos em suficiente.",
        "O equilíbrio é a chave para uma vida saudável e feliz."
      ]
    }
  ]

  function handleSwitchCategory(index: number) {
    setCategoriaSelecionada(index)
  }

  function gerarFrases() {
    let numeroAleatorio = Math.floor(Math.random() * allFrases[categoriaSelecionada].frases.length); // math gera um numero inteiro aleatorio entre 0 e o tamanho do array de frases da categoria selecionada

    setTextFrase(`"${allFrases[categoriaSelecionada].frases[numeroAleatorio]}"`);
  }
  

  return (
    <>
      <div className='container'>
        <img src={LogoImg} alt="Logo frases" />

        <h2 className='title'>Categorias</h2>

        <section className='category-area'>
          {allFrases.map((item, index) => (
            <button key={item.id} 
            className='category-button'
            style={ {borderWidth : item.categoria === allFrases[categoriaSelecionada].categoria ? 2 : 0, 
              borderColor: "#187ab3ff"}}
            onClick={ () => handleSwitchCategory(index)}
            >{item.categoria}</button> 
          ) )}
          
        </section>

        <button className='button-frase' onClick={ () => gerarFrases()}>Gerar Frase</button>


        {textFrase !== "" && <p className='textFrase'>{textFrase}</p>}
        
      </div>
      
    </>
  )
}

export default App
