function Modal({
  titulo,
  conteudo,
  rodape
}) {
  return (
    <div className="modal">
      <h2>{titulo}</h2>

      <div>
        {conteudo}
      </div>

      <hr />

      <div>
        {rodape}
      </div>
    </div>
  );
}

export default Modal;