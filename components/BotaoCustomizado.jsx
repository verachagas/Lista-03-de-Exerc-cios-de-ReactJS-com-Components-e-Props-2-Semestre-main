function BotaoCustomizado({
  texto,
  cor,
  tamanho
}) {
  return (
    <button
      style={{
        backgroundColor: cor,
        padding: tamanho,
        color: "white",
        border: "none",
        borderRadius: "5px"
      }}
    >
      {texto}
    </button>
  );
}

export default BotaoCustomizado;