import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { TableProducts } from "../components/TableProducts";
import { EditProduct } from "../components/EditProduct";

export function List() {
  const [products, setProducts] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  // 🔽 PRODUCTOS
  const fetchProducts = async () => {
    const res = await fetch("http://localhost:3001/productos");
    const data = await res.json();
    setProducts(data);
  };

  // 🔽 CATEGORÍAS
  const fetchCategorias = async () => {
    const res = await fetch("http://localhost:3001/categorias");
    const data = await res.json();
    setCategorias(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategorias();
  }, []);

  // ❌ DELETE
  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/productos/${id}`, {
      method: "DELETE",
    });
    fetchProducts();
  };

  // ✏️ EDIT
  const handleEdit = (product) => {
    setEditProduct(product);
  };

  return (
    <>
      <h1>Listado de Productos</h1>

      <Link to="/create">
        <Button variant="primary" className="mb-3">
          Registrar Producto
        </Button>
      </Link>

      <TableProducts
        products={products}
        categorias={categorias}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      {editProduct && (
        <EditProduct
          product={editProduct}
          categorias={categorias}
          onClose={() => setEditProduct(null)}
          onUpdated={fetchProducts}
        />
      )}
    </>
  );
}
