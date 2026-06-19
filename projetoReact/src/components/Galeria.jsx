import CardFoto from './CardFoto.jsx'

function Galeria() {
 // Cada objeto do array representa um card que aparecerá na tela.
 const fotos = [
 {
 imagem: 'https://farmaciaindiana.vtexassets.com/arquivos/ids/302294/gel-de-limpeza-facial-principia-gl-01-anti-oleosidade-350ml-2.jpg?v=638939036022700000',
 titulo: 'Limpeza Facial',
 descricao: 'Remova impurezas e o excesso de oleosidade para uma pele limpa e renovada.',
 },
 {
 imagem: 'https://images.ctfassets.net/yyofp6qm4inx/1SBponv8J9AfNK9othSgHP/8d0b3bdce78cb246ee9d675988508da4/hb_water_gel_menor-pt-br?fm=webp&w=3840',
 titulo: 'Hidratação Profunda',
 descricao: 'Mantenha sua pele macia e equilibrada com hidratação diária.',
 },
 {
 imagem: 'https://www.drogasil.com.br/_next/image?url=https%3A%2F%2Fproduct-data.raiadrogasil.io%2Fimages%2F12580212.webp&w=3840&q=40',
 titulo: 'Proteção Solar',
 descricao: 'Proteja sua pele dos raios UV e previna o envelhecimento precoce.',
 },
 ]

 return (
 <section className="galeria">
 <div className="titulo-secao">
   <span>Nossos Produtos</span>
   <h2>Cuidados para todos os tipos de pele</h2>
 </div>
 <div className="grade-fotos">
{fotos.map((foto) => (
 <CardFoto
 key={foto.titulo}
 imagem={foto.imagem}
 titulo={foto.titulo}
 descricao={foto.descricao}
 />
 ))}
 </div>
 </section>
 )
 }

 export default Galeria
