import express from 'express';
import cors from 'cors';
import { TaskController } from './controllers/TaskController';

const app = express();
const taskController = new TaskController();

app.use(cors());
app.use(express.json());

// Rotas
app.post('/tasks', taskController.create);
app.get('/tasks', taskController.list);
app.patch('/tasks/:id', taskController.update);  // Para marcar como concluída
app.delete('/tasks/:id', taskController.delete); // Para deletar

app.get('/', (req, res) => {
  return res.json({ message: "API TimeOptimizer pronta para salvar tarefas! 🚀" });
});

app.listen(3333, () => console.log("✅ Servidor rodando na porta 3333"));
import cors from 'cors';

// ... logo abaixo do const app = express();
app.use(cors()); // Isso libera o acesso para o seu React