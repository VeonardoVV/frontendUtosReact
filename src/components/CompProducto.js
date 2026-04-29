import React, { useEffect, useState } from "react";

const API = "https://backendutosreact.onrender.com";

export const ProductoFormulario = () => {
  const [form, setForm] = useState({
    descripcion: "",
    precio: "",
    stock: "",
    id_categoria: "",
    id_proveedor: ""
  });

  const [productos, setProductos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
      LISTAR (READ)
  ========================= */
  const fetchProductos = async () => {
    try {
      const res = await fetch(`${API}/productos`);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.log("Error al listar productos:", error);
    }
  };

  useEffect(() => {
    fetchProductos();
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
    if (!form.descripcion || !form.precio || !form.stock) {
      alert("Descripción, precio y stock son obligatorios");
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
      const payload = {
        descripcion: form.descripcion,
        precio: Number(form.precio),
        stock: Number(form.stock),
        id_categoria: form.id_categoria
          ? Number(form.id_categoria)
          : null,
        id_proveedor: form.id_proveedor
          ? Number(form.id_proveedor)
          : null
      };

      if (editId) {
        await fetch(`${API}/productos/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        alert("Producto actualizado ✔");
      } else {
        await fetch(`${API}/productos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        alert("Producto creado ✔");
      }

      setForm({
        descripcion: "",
        precio: "",
        stock: "",
        id_categoria: "",
        id_proveedor: ""
      });

      setEditId(null);
      fetchProductos();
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
      descripcion: p.descripcion,
      precio: p.precio,
      stock: p.stock,
      id_categoria: p.id_categoria || "",
      id_proveedor: p.id_proveedor || ""
    });
    setEditId(p.id);
  };

  /* =========================
      DELETE (FIX CONFIRM)
  ========================= */
  const handleDelete = async (id) => {
    const ok = window.confirm("¿Eliminar producto?");
    if (!ok) return;

    try {
      await fetch(`${API}/productos/${id}`, {
        method: "DELETE"
      });

      alert("Producto eliminado ✔");
      fetchProductos();
    } catch (error) {
      console.log(error);
      alert("Error al eliminar");
    }
  };

  return (
    <div className="App-header">
      <h1>Gestión de Productos</h1>

      <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
        Administra el inventario de la tienda
      </p>

      {/* FORMULARIO */}
      <form onSubmit={handleSubmit}>
        <h3>{editId ? "Editar Producto" : "Nuevo Producto"}</h3>

        <div>
          <label>Descripción</label>
          <input
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Ej. Taladro"
          />
        </div>

        <div>
          <label>Precio</label>
          <input
            name="precio"
            type="number"
            value={form.precio}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>

        <div>
          <label>Stock</label>
          <input
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            placeholder="Cantidad"
          />
        </div>

        <div>
          <label>ID Categoría</label>
          <input
            name="id_categoria"
            type="number"
            value={form.id_categoria}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>ID Proveedor</label>
          <input
            name="id_proveedor"
            type="number"
            value={form.id_proveedor}
            onChange={handleChange}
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

      {/* LISTA */}
      <h2>Inventario Registrado</h2>

      {productos.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No hay productos disponibles
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="tabla-productos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Categoría</th>
                <th>Proveedor</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.descripcion}</td>
                  <td>S/. {Number(p.precio).toFixed(2)}</td>
                  <td>{p.stock}</td>
                  <td>{p.categoria || p.id_categoria}</td>
                  <td>{p.proveedor || p.id_proveedor}</td>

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