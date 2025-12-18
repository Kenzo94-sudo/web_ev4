import { Table, Button } from "react-bootstrap";

export function TableCategorias({ categorias, onEdit, onDelete }) {
  return (
    <Table striped bordered>
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {categorias.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.nombre}</td>
            <td>
              <Button variant="warning" size="sm" onClick={() => onEdit(c)}>
                Editar
              </Button>{" "}
              <Button variant="danger" size="sm" onClick={() => onDelete(c.id)}>
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
