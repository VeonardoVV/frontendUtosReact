import React, { useEffect, useState } from "react";

const API = "https://backendutosreact.onrender.com";

export const CategoriaFormulario = () => {
  const [form, setForm] = useState({
    descripcion: ""
  });

  const [categorias, setCategorias] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
     LISTAR
  ========================= */
  const fetchCategorias = async () => {
    try {
      const res = await fetch(`${API}/categorias`);
      const data = await res.json();
      setCategorias(data);
    } catch (error) {
      console.log("Error al listar categorías:", error);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  /* =========================
     INPUT
  ========================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* =========================
     VALIDACIÓN
  ========================= */
  const validar = () => {
    if (!form.descripcion) {
      alert("La descripción es obligatoria");
      return false;
    }
    return true;
  };

  /* =========================
     CREATE / UPDATE
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;

    setLoading(true);

    try {
      if (editId) {
        await fetch(`${API}/categorias/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Categoría actualizada ✔");
      } else {
        await fetch(`${API}/categorias`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Categoría creada ✔");
      }

      setForm({ descripcion: "" });
      setEditId(null);
      fetchCategorias();
    } catch (error) {
      console.log(error);
      alert("Error en la operación");
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     EDITAR
  ========================= */
  const handleEdit = (c) => {
    setForm({ descripcion: c.descripcion });
    setEditId(c.id);
  };

  /* =========================
     DELETE
  ========================= */
  const handleDelete = async (id) => {
    const ok = window.confirm("¿Eliminar categoría?");
    if (!ok) return;

    try {
      await fetch(`${API}/categorias/${id}`, {
        method: "DELETE"
      });

      alert("Categoría eliminada ✔");
      fetchCategorias();
    } catch (error) {
      console.log(error);
      alert("Error al eliminar");
    }
  };

  return (
    <div className="App-header">

      <h1>Gestión de Categorías</h1>

      <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
        Administra las categorías del sistema
      </p>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <h3>{editId ? "Editar Categoría" : "Nueva Categoría"}</h3>

        <div>
          <label>Descripción</label>
          <input
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Ej. Herramientas"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading
            ? "Procesando..."
            : editId
            ? "Actualizar"
            : "Guardar"}
        </button>
      </form>

      {/* TABLA */}
      <h2>Categorías Registradas</h2>

      {categorias.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No hay categorías registradas
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="tabla-productos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {categorias.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.descripcion}</td>

                  <td>
                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => handleEdit(c)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDelete(c.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};