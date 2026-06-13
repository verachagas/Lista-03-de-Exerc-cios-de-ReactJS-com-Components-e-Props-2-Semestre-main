function ListaFiltrada({
  lista,
  criterio
}) {
  const filtrados = lista.filter(
    (item) =>
      item.includes(criterio)
  );

  return (
    <ul>
      {filtrados.map(
        (item, index) => (
          <li key={index}>
            {item}
          </li>
        )
      )}
    </ul>
  );
}

export default ListaFiltrada;