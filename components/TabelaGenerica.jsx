function TabelaGenerica({
  colunas,
  dados
}) {
  return (
    <table border="1">
      <thead>
        <tr>
          {colunas.map((coluna, index) => (
            <th key={index}>{coluna}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {dados.map((linha, index) => (
          <tr key={index}>
            {colunas.map((coluna, i) => (
              <td key={i}>
                {linha[coluna]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TabelaGenerica;