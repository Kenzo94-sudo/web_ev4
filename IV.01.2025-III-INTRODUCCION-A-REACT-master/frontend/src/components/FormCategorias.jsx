import { useState, useEffect } from "react";
import { Form, Button, Modal } from "react-bootstrap";

export function FormCategoria({ categoria, onSave, onClose }) {
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    if (categoria) setNombre(categoria.nombre);
  }, [categoria]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ nombre });
  };

  return (
    <Modal show onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {categoria ? "Editar Categoría" : "Nueva Categoría"}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Control
            placeholder="Nombre categoría"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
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
