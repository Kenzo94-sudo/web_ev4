import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export function EditProduct({ product, onClose, onUpdated }) {
  const [nombre, setNombre] = useState(product.nombre);
  const [precio, setPrecio] = useState(product.precio);
  const [categoria, setCategoria] = useState(product.categoria);
  const [imagen, setImagen] = useState(product.imagen);
  const [categorias, setCategorias] = useState([]);

  // Cargar categorías
  useEffect(() => {
    fetch("http://localhost:3001/categorias")
      .then(res => res.json())
      .then(data => setCategorias(data));
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:3001/productos/${product._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre,
        precio,
        categoria,
        imagen,
      }),
    });

    onUpdated();
    onClose();
  };

  return (
    <Modal show onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>Editar Producto</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleUpdate}>
        <Modal.Body>

          <Form.Group className="mb-2">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Precio</Form.Label>
            <Form.Control
              type="number"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Categoría</Form.Label>
            <Form.Select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="">Seleccione categoría</option>
              {categorias.map(cat => (
                <option key={cat._id} value={cat.nombre}>
                  {cat.nombre}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Imagen (URL)</Form.Label>
            <Form.Control
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
            />
          </Form.Group>

        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="success">
            Guardar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
