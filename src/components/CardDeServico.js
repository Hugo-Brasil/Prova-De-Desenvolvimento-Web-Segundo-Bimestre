import stylecss from "./CardDeServico.module.css";

function CardDeServico({titulo, descricao, imagem}) {
  return (
    <section className={stylecss.card}>
        <img src={imagem} alt="imagem genérica de ícones em cima de uma mão aberta." className={stylecss.imagem} />
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </section>
  );
}

export default CardDeServico;