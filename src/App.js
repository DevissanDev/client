import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [titulo, setTitulo] = useState("");
  const [areaAcademica, setAreaAcademica] = useState("");
  const [dedicacion, setDedicacion] = useState("");
  const [aniosExperiencia, setAniosExperiencia] = useState(0);
  const [registros, setRegistros] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    cargarDocentes();
  });

  const cargarDocentes = async () => {
  try {
    const response = await fetch('http://localhost:3001/docentes');
    const data = await response.json();
    setRegistros(data);
  }
  catch (error) {
    alert('error al cargar lo docentes');
  }
};

const limpiarFormula = () => {
  setNombre("");
  setCorreo("");
  setTelefono("");
  setTitulo("");
  setAreaAcademica("");
  setDedicacion("");
  setAniosExperiencia(0);
}

const registarDatos = async (e) => {
  e.preventDefault();
  const payload = {
    nombre,
    correo,
    telefono,
    titulo,
    area_Academica:areaAcademica,
    dedicacion,
    anios_experiencia:aniosExperiencia
  }
}
if (editIndex !== null) {
  try {
    const doncente= registros[editIndex];
    const response = await fetch(`http://localhost:3001/docentes/${docente.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if(response.ok) {
      const nuevosRegistros = [...registros];
      nuevosRegistros[editIndex] = {
         ...docente,
          nombre,
          correo,
          telefono,
          titulo,
          area_Academica:areaAcademica,
          dedicacion,
          anios_experiencia:aniosExperiencia
      };
      setRegistros(nuevosRegistros);
      setEditIndex(null);
      alert('Docente actualizado correctamente');

    }else {
      const err = await response.json().catch(() => ({}));
      alert(err.error || 'Error al actualizar el docente');
    }
  } catch (error) {
    alert('Error conexion al actualizar el docente');
  }
}else{
  try {
}

  return (
    <div className="App">
      <header className="App-header">
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
