import Container from '../components/Container.jsx'
 import Hero from '../components/Hero.jsx'
 import SecaoTexto from '../components/SecaoTexto.jsx'
 import Galeria from '../components/Galeria.jsx'

 function Home() {
 return (
 <Container>
 <Hero />
 <SecaoTexto
 titulo="Por que investir em uma rotina de skincare?"
 texto="Uma rotina de cuidados adequada ajuda a manter a pele saudável, hidratada e protegida contra os danos do dia a dia. Com os produtos certos, é possível prevenir imperfeições e realçar a beleza natural da sua pele."
 />
 <Galeria />
 </Container>
 )
 }

 export default Home