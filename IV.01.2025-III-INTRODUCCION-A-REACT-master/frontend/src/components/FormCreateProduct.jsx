import { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export function FormCreateProduct() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [imagen, setImagen] = useState("");
  const [categorias, setCategorias] = useState([]);

  const navigate = useNavigate();

  // 🔽 CARGAR CATEGORÍAS
  useEffect(() => {
    fetch("http://localhost:3001/categorias")
      .then((res) => res.json())
      .then((data) => setCategorias(data));
  }, []);

  const handlerRegistrar = async (event) => {
    event.preventDefault();

    await fetch("http://localhost:3001/productos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre,
        precio: Number(precio),
        categoriaId: Number(categoriaId),
        imagen,
      }),
    });

    navigate("/");
  };

  return (
    <Form onSubmit={handlerRegistrar}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Precio</Form.Label>
        <Form.Control
          type="number"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />
      </Form.Group>

      {/* ✅ SELECT CLÁSICO */}
      <Form.Group className="mb-3">
        <Form.Label>Categoría</Form.Label>
        <Form.Select
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
          required
        >
          <option value="">-- Seleccione categoría --</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Imagen</Form.Label>
        <Form.Control
          type="text"
          value={imagen}
          onChange={(e) => setImagen(e.target.value)}
        />
      </Form.Group>

      <Button type="submit">Registrar</Button>
    </Form>
  );
}
