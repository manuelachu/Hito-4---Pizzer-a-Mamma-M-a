import { useState, useEffect } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
  
    fetch("http://localhost:5000/api/pizzas/p001")
      .then((res) => res.json())
      .then((data) => setPizza(data))
      .catch((error) => console.error("Error cargando la pizza:", error));
  }, []);

  if (!pizza) return <div className="text-center mt-5">Cargando deliciosa pizza...</div>;

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="card shadow-lg" style={{ maxWidth: "900px" }}>
        <div className="row g-0">
          <div className="col-md-6">
            <img 
              src={pizza.img} 
              className="img-fluid rounded-start h-100" 
              alt={pizza.name} 
              style={{ objectFit: "cover" }} 
            />
          </div>
          <div className="col-md-6">
            <div className="card-body p-4">
              <h2 className="card-title text-capitalize fw-bold mb-3">{pizza.name}</h2>
              <p className="card-text text-muted mb-4" style={{ fontSize: "1.1rem" }}>
                {pizza.desc}
              </p>
              <h6 className="fw-bold">Ingredientes:</h6>
              <ul className="mb-4">
                {pizza.ingredients.map((ing) => (
                  <li key={ing} className="text-capitalize">🍕 {ing}</li>
                ))}
              </ul>
              <hr />
              <div className="d-flex justify-content-between align-items-center mt-4">
                <h3 className="fw-bold text-dark">
                  ${pizza.price.toLocaleString("es-CL")}
                </h3>
                <button className="btn btn-dark btn-lg px-4">Añadir 🛒</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;