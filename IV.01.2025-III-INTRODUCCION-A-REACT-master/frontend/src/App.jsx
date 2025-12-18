import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Container, Nav, Navbar } from "react-bootstrap";
import { List } from "./pages/List";
import { Create } from "./pages/Create";
import { Categorias } from "./pages/Categorias";

function App() {
  return (
    <BrowserRouter>
      {/* 🧭 Barra de Navegación Global */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Tienda Don Pepe
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                Inventario
              </Nav.Link>
              <Nav.Link as={Link} to="/create">
                Nuevo Producto
              </Nav.Link>
              <Nav.Link as={Link} to="/categorias">
                Categorías
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 📑 Definición de Rutas */}
      <Container>
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/productos" element={<List />} />
          <Route path="/create" element={<Create />} />
          <Route path="/categorias" element={<Categorias />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
