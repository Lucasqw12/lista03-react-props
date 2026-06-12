import Titulo from  './components/Titulo/Titulo'
import Paragrafo from './components/Paragrafo/Paragrafo.jsx'
import Imagem from './components/Imagem/Imagem.jsx'
import Botao from './components/Botao/Botao.jsx'
import Usuario from './components/Usuario/Usuario.jsx'
import Produto from './components/Produto/Produto.jsx'
import Saudacao from './components/Saudacao/Saudacao.jsx'
import Card from './components/Card/Card.jsx'
import Rodape from './components/Rodape/Rodape.jsx'
import Status from './components/Status/Status.jsx'
import './App.css'
import FotoJailson from './assets/Jailson.jpeg'

function App() {

  return (
    <>
       <h1 className="titulo">
      Exercício lista 03
    </h1>
    
    <ol>
    

      <li><Titulo texto = "Jailson Moreirando"/></li>
      <li><Paragrafo conteudo = "Moreiraaaaaaaaaaaaaaaaaaaa"/></li>
      <li><Imagem  Foto = {FotoJailson}/></li>
      <li><Botao label = "Enviar"/></li>
      <li><Usuario nome= "Lucas" idade= {19}/></li>
      <li><Produto produto="Panela Do jaja" valor= "R$ 59,99" /></li>
      <li><Saudacao texto="Olá,meu nome é Lucas Moreira e tenho 19 anos | Futuro desenvolvedor FullStack"/></li>
      <li><Card titulo="Lucas Moreira" descricao="Estudante da faculdade Flamingo | Instituto PROA Python"/> </li>
      <li><Rodape rodape="© 2026"/></li>
      <li><Status mensagem="Melhor Aluno do Jailson é o Moreira"/></li>


     

      
    </ol>

   </>
  )
}

export default App
