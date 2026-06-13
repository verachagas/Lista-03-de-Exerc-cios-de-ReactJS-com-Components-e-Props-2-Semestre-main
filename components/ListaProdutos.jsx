import CardProduto from "./CardProduto";

function ListaProdutos({ produtos }) {
  return (
    <div>
      {produtos.map((produto, index) => (
        <CardProduto
          key={index}
          nome={produto.nome}
          preco={produto.preco}
          descricao={produto.descricao}
        />
      ))}
    </div>
  );
}

export default ListaProdutos;