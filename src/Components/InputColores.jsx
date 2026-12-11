import { useState } from "react";
import ListaColores from "./ListaColores";

const InputColores = () => {
  const [color, setColor] = useState({
    nombre: "",
    codigo: "#8002bb",
  });
  const [colores, setColores] = useState([]);
  const borrarColores = (nombreColor) => {
    const coloresFiltrados = colores.filter((item) => item !== nombreColor);
    setColores(coloresFiltrados);
  };
  const esRepetido = colores.some(
    (guardado) =>
      guardado.nombre.trim().toLocaleLowerCase() === color.nombre.trim().toLocaleLowerCase(),
  );
  const esCodRepetido = colores.some(
    (guardado) =>
      guardado.codigo.trim().toLocaleLowerCase() === color.codigo.trim().toLocaleLowerCase(),
  );
  const regExp = /^[a-zA-Z0-9ÑñäëïöüáéíóúÁÉÍÓÚÄËÏÖÜ# ]+$/;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (color.nombre.trim().length < 3 || color.nombre.trim().length > 25) {
      alert("ingresa un texto entre 3 y 25 caracteres");
      return;
    }

    if (!regExp.test(color.nombre.trim())) {
      alert("No puedes agregar caracteres especiales");
      return false;
    }
    if (esRepetido||esCodRepetido) {
      alert("No se puede ingresar colores iguales o con el mismo nombre");
      return;
    }
    setColores([...colores, { ...color, nombre: color.nombre.trim() }]);
    setColor({ nombre: "", codigo: "#8002bb" });
  };
  return (
    <section>
      <form className="mx-5 text-start" onSubmit={handleSubmit}>
        <label htmlFor="inputColores" className="form-label">
          Agregar color
        </label>
        <div className="input-group mb-3">
          <input
            type="color"
            className="form-control form-control-color"
            id="exampleColorInput"
            value={color.codigo}
            title="Choose your color"
            onChange={(e) => {
              const codigo = e.target.value;
              setColor((color) => ({ ...color, codigo }));
            }}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Ej:nuevo color"
            aria-label="Recipient’s username"
            id="inputColores"
            aria-describedby="button-addon2"
            onChange={(e) => {
                const nombre = e.target.value
              setColor((color)=>({...color,nombre}));
            }}
            value={color.nombre}
          ></input>
          <button className="btn btn-success" type="submit" id="button-addon2">
            Enviar
          </button>
        </div>
      </form>
      <ListaColores
        colores={colores}
        borrarColores={borrarColores}
      ></ListaColores>
    </section>
  );
};

export default InputColores;
