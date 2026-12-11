import { LuTrash2 } from "react-icons/lu";
const ItemColores = ({ color, borrarColores }) => {
  return (
    <li className="list-group-item d-flex  justify-content-between ">
    <span className="d-flex align-items-center gap-3">
        <span
        className="rounded"
        style={{
          width: 42,
          height: 38,
          backgroundColor: color.codigo,
        }}
       
      />
      {color.nombre} 
      </span>
      
      <button
        onClick={() => {
          borrarColores(color);
        }}
        className="btn btn-danger"
        type="button"
      >
        <LuTrash2 />
      </button>
    </li>
  );
};

export default ItemColores;
