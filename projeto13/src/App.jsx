import { useState } from "react";
import "./App.css";

function App() {
  const [dogImage, setDogImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDog = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");

      if (!response.ok) {
        throw new Error("Erro na requisição!");
      }

      const data = await response.json();
      console.log(data);

      setDogImage(data.message);
    } catch (err) {
      setError("Não foi possível carregar a imagem 😢");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🐶 Galeria de Cachorros</h1>

      <p className="descricao">
        Esta aplicação demonstra o modelo <strong>Cliente-Servidor</strong>,
        onde o React (cliente) faz uma requisição HTTP para uma API externa
        (servidor) e exibe os dados recebidos na interface.
      </p>

      <button onClick={fetchDog} disabled={loading}>
        {loading ? "Carregando..." : "Buscar Cachorro"}
      </button>

      {loading && <p>Carregando imagem...</p>}

      {error && <p className="erro">{error}</p>}

      {!dogImage && !loading && !error && (
        <p>Clique no botão para ver um cachorro 🐾</p>
      )}

      {dogImage && (
        <div className="card">
          <img src={dogImage} alt="Cachorro aleatório" />
        </div>
      )}
    </div>
  );
}

export default App;