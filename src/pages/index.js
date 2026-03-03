import { useState } from "react";

export default function Perfil() {
  const [usuario, setUsuario] = useState({
    nome: "Lais Oliveira",
    idade: 25,
    cargo: "Desenvolvedora"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mostra que você pensou na integridade do dado
    const valorFormatado = name === "idade" ? parseInt(value) || 0 : value;

    // Uso de arrow function no set para garantir o estado anterior (Boa prática!)
    setUsuario((estadoAnterior) => ({
      ...estadoAnterior,
      [name]: valorFormatado
    }));
  };

  return (
    <div style={styles.container}>
      <h1>Editar Perfil de Cliente</h1>
      
      <div style={styles.displayCard}>
        <p><strong>Nome:</strong> {usuario.nome}</p>
        <p><strong>Idade:</strong> {usuario.idade} anos</p>
        <p><strong>Cargo:</strong> {usuario.cargo}</p>
      </div>

      <div style={styles.form}>
        <label>Idade:</label>
        <input 
          name="idade" 
          type="number" 
          value={usuario.idade} 
          onChange={handleChange}
          min="0"
        />

        <label>Cargo:</label>
        <input 
          name="cargo" 
          type="text" 
          placeholder="Digite o novo cargo"
          value={usuario.cargo} 
          onChange={handleChange} 
        />
      </div>
    </div>
  );
}

// Organizar os estilos fora do JSX deixa o código muito mais legível
const styles = {
  container: { padding: "40px", fontFamily: "sans-serif", maxWidth: "400px" },
  displayCard: { marginBottom: "20px", background: "#f9f9f9", padding: "15px", borderLeft: "4px solid #0070f3" },
  form: { display: "flex", flexDirection: "column", gap: "12px" }
};