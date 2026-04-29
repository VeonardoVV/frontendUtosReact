import React, { useEffect, useState } from "react";

const API = "https://backendutosreact.onrender.com";

export const ClienteFormulario = () => {

  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    direccion: "",
    telefono: ""
  });

  const [clientes, setClientes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
     LISTAR
  ========================= */
  const fetchClientes = async () => {
    try {
      const res = await fetch(`${API}/clientes`);
      const data = await res.json();
      setClientes(data);
    } catch (error) {
      console.log("Error al listar clientes:", error);
    }
  };

  useEffect(() => {
    fetchClientes();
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
    if (!form.nombres || !form.apellidos) {
      alert("Nombres y apellidos son obligatorios");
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
        await fetch(`${API}/clientes/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Cliente actualizado ✔");
      } else {
        await fetch(`${API}/clientes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Cliente creado ✔");
      }

      setForm({
        nombres: "",
        apellidos: "",
        direccion: "",
        telefono: ""
      });

      setEditId(null);
      fetchClientes();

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
    setForm({
      nombres: c.nombres,
      apellidos: c.apellidos,
      direccion: c.direccion,
      telefono: c.telefono
    });
    setEditId(c.id);
  };

  /* =========================
     DELETE
  ========================= */
  const handleDelete = async (id) => {
    const ok = window.confirm("¿Eliminar cliente?");
    if (!ok) return;

    try {
      await fetch(`${API}/clientes/${id}`, {
        method: "DELETE"
      });

      alert("Cliente eliminado ✔");
      fetchClientes();

    } catch (error) {
      console.log(error);
      alert("Error al eliminar");
    }
  };

  return (
    <div className="App-header">

      <h1>Gestión de Clientes</h1>

      <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
        Administración de clientes registrados
      </p>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <h3>{editId ? "Editar Cliente" : "Nuevo Cliente"}</h3>

        <div>
          <label>Nombres</label>
          <input
            name="nombres"
            value={form.nombres}
            onChange={handleChange}
            placeholder="Nombres"
          />
        </div>

        <div>
          <label>Apellidos</label>
          <input
            name="apellidos"
            value={form.apellidos}
            onChange={handleChange}
            placeholder="Apellidos"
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

      {/* LISTA EN TABLA (MISMO ESTILO QUE PRODUCTOS) */}
      <h2>Clientes Registrados</h2>

      {clientes.length === 0 ? (
        <p style={{ textAlign: "center" }}>No hay clientes registrados</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="tabla-productos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {clientes.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.nombres}</td>
                  <td>{c.apellidos}</td>
                  <td>{c.direccion}</td>
                  <td>{c.telefono}</td>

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