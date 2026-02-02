import { Link } from "react-router-dom";

const CardPizza = ({ pizza }) => {
  
  const { id, name, price, ingredients, img } = pizza;

  return (
    <div className="card h-100 shadow-sm" style={{ width: "100%" }}>
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title fw-bold mb-3 text-capitalize text-center">
          Pizza {name}
        </h5>
        <hr />
        
        <p className="card-text text-center fw-light mb-1">Ingredientes:</p>
        <ul className="text-center list-unstyled mb-4">
          {ingredients?.map((ingredient, index) => (
            <li key={index} className="fw-light small text-muted">
              🍕 {ingredient}
            </li>
          ))}
        </ul>
        
        <hr />
        <h4 className="text-center fw-bold mb-3">
          Precio: ${price?.toLocaleString('es-CL')}
        </h4>

        <div className="d-flex justify-content-around mt-3">
          
          <Link 
            to={`/pizza/${id}`} 
            className="btn btn-outline-dark border-secondary px-3"
          >
            Ver más 👀
          </Link>

          
          <button className="btn btn-dark px-3">
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;