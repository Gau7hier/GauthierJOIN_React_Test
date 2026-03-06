import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";

const App = () => {
  const [produits, setProduits] = useState([]); 
  const [panier, setPanier] = useState([]); 

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=20")
      .then((res) => res.json())
      .then((data) => setProduits(data));
  }, []);

  const ajouterAuPanier = (p) => {
    setPanier([...panier, p]);
  };

  const total = panier.reduce((acc, p) => acc + p.price, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", display: "flex", gap: "20px" }}>
      
      <div style={{ flex: 2 }}>
        <h2>Boutique</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {produits.map((p) => (
            <div key={p.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "8px" }}>
              <img src={p.image} alt={p.title} style={{ height: "50px" }} />
              <h4 style={{ fontSize: "0.9em" }}>{p.title.substring(0, 20)}...</h4>
              <p>{p.price} €</p>
              <button onClick={() => ajouterAuPanier(p)}>Ajouter</button>
            </div>
          ))}
        </div>
      </div>



      <div style={{ flex: 1, borderLeft: "2px solid black", paddingLeft: "20px" }}>
        <h2>Mon Panier</h2>
        <p>Nombre d'articles : {panier.length}</p>
        <ul>
          {panier.map((item, index) => (
            <li key={index}>{item.title.substring(0, 15)}... - {item.price}€</li>
          ))}
        </ul>
        <hr />
        <h3>Total : {total.toFixed(2)} €</h3>
        {panier.length > 0 && <button onClick={() => setPanier([])}>Vider le panier</button>}
      </div>

    </div>
  );
};

export default App;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);