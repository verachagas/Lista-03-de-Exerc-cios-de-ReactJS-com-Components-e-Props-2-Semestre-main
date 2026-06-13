import Card from "./components/Card";
import ListaProdutos from "./components/ListaProdutos";
import BotaoCustomizado from "./components/BotaoCustomizado";
import Alerta from "./components/Alerta";
import TabelaGenerica from "./components/TabelaGenerica";
import Modal from "./components/Modal";
import Dashboard from "./components/Dashboard";
import Formulario from "./components/Formulario";
import ListaFiltrada from "./components/ListaFiltrada";
import PaginaDinamica from "./components/PaginaDinamica";

function App() {
  const produtos = [
    {
      nome: "Notebook",
      preco: 3500,
      descricao: "Notebook Dell"
    },
    {
      nome: "Mouse",
      preco: 100,
      descricao: "Mouse Gamer"
    }
  ];

  const colunas = [
    "nome",
    "idade"
  ];

  const dados = [
    {
      nome: "Vera",
      idade: 47
    },
    {
      nome: "Felipe",
      idade: 30
    }
  ];

  const campos = [
    "Nome",
    "Email",
    "Telefone"
  ];

  const lista = [
    "React",
    "JavaScript",
    "Java",
    "Python"
  ];

  return (
    <div>
      <Card>
        <h2>Conteúdo Interno</h2>
        <p>Usando children.</p>
      </Card>

      <hr />

      <ListaProdutos
        produtos={produtos}
      />

      <hr />

      <BotaoCustomizado
        texto="Salvar"
        cor="green"
        tamanho="15px"
      />

      <hr />

      <Alerta
        tipo="erro"
        mensagem="Ocorreu um erro."
      />

      <hr />

      <TabelaGenerica
        colunas={colunas}
        dados={dados}
      />

      <hr />

      <Modal
        titulo="Modal de Exemplo"
        conteudo="Conteúdo do modal"
        rodape="Fechar"
      />

      <hr />

      <Dashboard />

      <hr />

      <Formulario
        titulo="Cadastro"
        campos={campos}
      />

      <hr />

      <ListaFiltrada
        lista={lista}
        criterio="Java"
      />

      <hr />

      <PaginaDinamica
        titulo="Meu Site"
        subtitulo="Página criada por props"
        conteudo="Todo o conteúdo vem de props."
        rodape="© 2026"
      />
    </div>
  );
}

export default App;