// index.js
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import mongoose from 'mongoose';

// 🔗 Importação das rotas antigas
import routes from './routes/route.js';
import alunoRoutes from './routes/AlunoRoutes.js';
import cursoRoutes from './routes/CursoRoutes.js';
import youtubeRoutes from './routes/YoutubeRoutes.js';
import canalRoutes from './routes/CanalRoutes.js';

// 🧬 Importação das rotas novas (projeto genético)
import dnaRoutes from './routes/dnaRoutes.js';
import dinossauroRoutes from './routes/dinossauroRoutes.js';
import experimentoGeneticoRoutes from './routes/experimentoGeneticoRoutes.js';
import cientistaRoutes from './routes/cientista.js';


//SITE
import SiteRoutes from './routes/SiteRoutes.js';



// 🚀 Criação do app
const app = express();

// 🧩 Middleware para receber dados de formulários
app.use(express.urlencoded({ extended: true }));

// ⚙️ Configuração do EJS
app.set('view engine', 'ejs');
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.set('views', join(__dirname, '/views'));

// 📁 Servir arquivos estáticos (CSS, imagens, JS)
app.use(express.static(join(__dirname, '/public')));


// 🧩 Registro de todas as rotas
// Rotas antigas
app.use(alunoRoutes);
app.use(cursoRoutes);
app.use(youtubeRoutes);
app.use(canalRoutes);

// Rotas novas (projeto genético)
app.use(dnaRoutes);
app.use(dinossauroRoutes);
app.use(experimentoGeneticoRoutes);
app.use(cientistaRoutes);

//site
app.use(SiteRoutes)

// Rota principal (menu ou inicial)
app.use(routes);

// 🚀 Inicialização do servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

// 🌐 Exporta o handler compatível com Vercel
export default app;
