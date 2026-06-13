import Alerta from "./Alerta";
import CardProduto from "./CardProduto";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Alerta
        tipo="sucesso"
        mensagem="Sistema funcionando."
      />

      <CardProduto
        nome="Notebook"
        preco={3500}
        descricao="Notebook para trabalho."
      />
    </div>
  );
}

export default Dashboard;