import Botao from './Botao.jsx'

 function Hero() {
 // Hero é a primeira área visual da Home e apresenta a ideia do projeto.
 return (
 <section className="hero">
 <div className="hero-conteudo">
 <span className="etiqueta"></span>
 <h1>Descubra o melhor para sua pele</h1>
 <p>
 Encontre produtos de limpeza, hidratação, proteção solar e tratamento para manter sua pele saudável, radiante e bem cuidada todos os dias.
 </p>
 <Botao texto="Começar agora" />
 </div>

 <div className="painel-projeto" aria-label="Resumo do projeto">
 <strong>Produtos mais procurados</strong>
 <span>Gel de limpeza</span>
 <span>Hidratante facial</span>
 <span>Vitamina C</span>
 <span>Protetor solar</span>
 </div>
 </section>
 )
}

export default Hero