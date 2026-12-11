import ItemColores from "./ItemColores";
const ListaColores = ({colores, borrarColores}) => {
    return (
        <ul className="list-group mx-5" >
           {colores.map((color) => <ItemColores borrarColores={borrarColores} key={color.nombre} color={color} />)}
        </ul>
    );
};

export default ListaColores;
