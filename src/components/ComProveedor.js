import React, { useEffect, useState } from "react";

const API = "https://backendutosreact.onrender.com";

export const ProveedorFormulario = () => {

  const [form, setForm] = useState({
    razonsocial: "",
    direccion: "",
    telefono: ""
  });

  const [proveedores, setProveedores] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
     LISTAR
  ========================= */
  const fetchProveedores = async () => {
    try {
      const res = await fetch(`${API}/proveedores`);
      const data = await res.json();
      setProveedores(data);
    } catch (error) {
      console.log("Error al listar proveedores:", error);
    }
  };

  useEffect(() => {
    fetchProveedores();
  }, []);

  /* =========================
     INPUTS
  ========================= */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  /* =========================
     VALIDACIÓN
  ========================= */
  const validar = () => {
    if (!form.razonsocial) {
      alert("La razón social es obligatoria");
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
        await fetch(`${API}/proveedores/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Proveedor actualizado ✔");
      } else {
        await fetch(`${API}/proveedores`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Proveedor creado ✔");
      }

      setForm({
        razonsocial: "",
        direccion: "",
        telefono: ""
      });

      setEditId(null);
      fetchProveedores();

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
  const handleEdit = (p) => {
    setForm({
      razonsocial: p.razonsocial,
      direccion: p.direccion,
      telefono: p.telefono
    });
    setEditId(p.id);
  };

  /* =========================
     DELETE
  ========================= */
  const handleDelete = async (id) => {
    const ok = window.confirm("¿Eliminar proveedor?");
    if (!ok) return;

    try {
      await fetch(`${API}/proveedores/${id}`, {
        method: "DELETE"
      });

      alert("Proveedor eliminado ✔");
      fetchProveedores();

    } catch (error) {
      console.log(error);
      alert("Error al eliminar");
    }
  };

  return (
    <div className="App-header">

      <h1>Gestión de Proveedores</h1>

      <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
        Administración de proveedores registrados
      </p>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <h3>{editId ? "Editar Proveedor" : "Nuevo Proveedor"}</h3>

        <div>
          <label>Razón Social</label>
          <input
            name="razonsocial"
            value={form.razonsocial}
            onChange={handleChange}
            placeholder="Razón Social"
          />
        </div>

        <div>
          <label>Dirección</label>
          <input
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            placeholder="Dirección"
          />
        </div>

        <div>
          <label>Teléfono</label>
          <input
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            placeholder="Teléfono"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Procesando..." : editId ? "Actualizar" : "Guardar"}
        </button>
      </form>

      {/* LISTA EN TABLA (MISMO ESTILO QUE PRODUCTOS Y CLIENTES) */}
      <h2>Proveedores Registrados</h2>

      {proveedores.length === 0 ? (
        <p style={{ textAlign: "center" }}>No hay proveedores registrados</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="tabla-productos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Razón Social</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {proveedores.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.razonsocial}</td>
                  <td>{p.direccion}</td>
                  <td>{p.telefono}</td>

                  <td>
                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => handleEdit(p)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDelete(p.id)}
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