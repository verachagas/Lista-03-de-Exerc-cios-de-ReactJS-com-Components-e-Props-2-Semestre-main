function Alerta({ tipo, mensagem }) {
  const estilos = {
    sucesso: {
      backgroundColor: "lightgreen"
    },
    erro: {
      backgroundColor: "lightcoral"
    },
    aviso: {
      backgroundColor: "khaki"
    }
  };

  return (
    <div
      style={{
        padding: "10px",
        margin: "10px 0",
        ...estilos[tipo]
      }}
    >
      {mensagem}
    </div>
  );
}

export default Alerta;