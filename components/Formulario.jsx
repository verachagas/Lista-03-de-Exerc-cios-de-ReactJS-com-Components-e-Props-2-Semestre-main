function Formulario({
  titulo,
  campos
}) {
  return (
    <div>
      <h2>{titulo}</h2>

      <form>
        {campos.map((campo, index) => (
          <div key={index}>
            <label>
              {campo}
            </label>

            <br />

            <input
              type="text"
              placeholder={campo}
            />

            <br />
            <br />
          </div>
        ))}
      </form>
    </div>
  );
}

export default Formulario;