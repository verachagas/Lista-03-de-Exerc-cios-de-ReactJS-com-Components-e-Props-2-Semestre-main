function PaginaDinamica({
  titulo,
  subtitulo,
  conteudo,
  rodape
}) {
  return (
    <div>
      <header>
        <h1>{titulo}</h1>
      </header>

      <main>
        <h2>{subtitulo}</h2>

        <p>{conteudo}</p>
      </main>

      <footer>
        <p>{rodape}</p>
      </footer>
    </div>
  );
}

export default PaginaDinamica;