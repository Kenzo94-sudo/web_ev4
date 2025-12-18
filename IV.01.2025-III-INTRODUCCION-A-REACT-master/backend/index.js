import express from 'express';
import cors from 'cors';

import productosRoutes from './routes/productos.routes.js';
import categoriasRoutes from './routes/categorias.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/productos', productosRoutes);
app.use('/categorias', categoriasRoutes);

app.listen(3001, () => {
  console.log('✅ Backend corriendo en http://localhost:3001');
});
