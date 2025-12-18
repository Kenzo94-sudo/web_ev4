import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { TableCategorias } from "../components/TableCategorias";
import { FormCategorias } from "../components/FormCategorias";

export function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [categoriaEdit, setCategoriaEdit] = useState(null);

  const fetchCategorias = async () => {
    const res = await fetch("http://localhost:3001/categorias");
    const data = await res.json();
    setCategorias(data);
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const saveCategoria = async (categoria) => {
    const method = categoriaEdit ? "PUT" : "POST";
    const url = categoriaEdit
      ? `http://localhost:3001/categorias/${categoriaEdit.id}`
      : "http://localhost:3001/categorias";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoria),
    });

    setCategoriaEdit(null);
    fetchCategorias();
  };

  const deleteCategoria = async (id) => {
    await fetch(`http://localhost:3001/categorias/${id}`, {
      method: "DELETE",
    });
    fetchCategorias();
  };

  return (
    <>
      <h1>Categorías</h1>

      <Button onClick={() => setCategoriaEdit({})}>Nueva Categoría</Button>

      <TableCategorias
        categorias={categorias}
        onEdit={setCategoriaEdit}
        onDelete={deleteCategoria}
      />

      {categoriaEdit !== null && (
        <FormCategorias
          categoria={categoriaEdit.id ? categoriaEdit : null}
          onSave={saveCategoria}
          onClose={() => setCategoriaEdit(null)}
        />
      )}
    </>
  );
}
