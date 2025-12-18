import { Button } from "react-bootstrap";

export function TableProducts({
  products = [],
  categorias = [],
  onDelete,
  onEdit,
}) {
  const getCategoriaNombre = (id) => {
    const cat = categorias.find((c) => c.id === id);
    return cat ? cat.nombre : "Sin categoría";
  };

  return (
    <table className="table table-bordered table-hover mt-3">
      <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Categoría</th>
          <th>Imagen</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="6" className="text-center">
              No hay productos
            </td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>S/ {Number(p.precio).toFixed(2)}</td>
              <td>{getCategoriaNombre(p.categoriaId)}</td>
              <td>
                {p.imagen ? (
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    width={40}
                    height={40}
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  "—"
                )}
              </td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => onEdit(p)}
                >
                  Editar
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(p.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
