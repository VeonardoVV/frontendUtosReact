
import './App.css';
import { useState } from 'react';

import { CategoriaFormulario } from './components/CompCategoria';
import { ProductoFormulario } from './components/CompProducto';
import { ClienteFormulario } from './components/CompCliente';
import { ProveedorFormulario } from './components/ComProveedor';

function App() {

  const [vista, setVista] = useState("producto");

  const renderFormulario = () => {
    switch (vista) {
      case "producto":
        return <ProductoFormulario />;

      case "categoria":
        return <CategoriaFormulario />;

      case "cliente":
        return <ClienteFormulario />;

      case "proveedor":
        return <ProveedorFormulario />;

      default:
        return <ProductoFormulario />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">

        

        <h1>Mini Sistema de Gestión</h1>

        <p>Bienvenidos a React 🚀</p>

        <h3>Formularios:</h3>

        {/* MENÚ DINÁMICO */}
        <div className="menu">
          <button onClick={() => setVista("producto")}>Producto</button>
          <button onClick={() => setVista("categoria")}>Categoría</button>
          <button onClick={() => setVista("cliente")}>Cliente</button>
          <button onClick={() => setVista("proveedor")}>Proveedor</button>
        </div>

        {/* FORMULARIO DINÁMICO */}
        {renderFormulario()}

      </header>
    </div>
  );
}

export default App;