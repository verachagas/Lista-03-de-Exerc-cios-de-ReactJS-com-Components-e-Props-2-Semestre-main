function CardProduto({ nome, preco, descricao }) {
  return (
    <div className="card">
      <h2>{nome}</h2>
      <p>{descricao}</p>
      <h3>R$ {preco}</h3>
    </div>
  );
}

export default CardProduto;