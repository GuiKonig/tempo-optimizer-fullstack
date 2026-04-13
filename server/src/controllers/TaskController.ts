export {}; // Força o TS a tratar o arquivo como módulo
import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class TaskController {
  // Função para criar uma tarefa no banco
  async create(req: Request, res: Response) {
    const { title, description, priority } = req.body;

    try {
      const task = await prisma.task.create({
        data: {
          title,
          description,
          priority: Number(priority) || 1,
        },
      });
      return res.status(201).json(task);
    } catch (error) {
      return res.status(400).json({ error: "Erro ao criar tarefa no banco" });
    }
  }

  // Função para listar todas as tarefas
  async list(req: Request, res: Response) {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return res.json(tasks);
  }
  // MÉTODO PARA ATUALIZAR (Marcar como concluída)
async update(req: Request, res: Response) {
  try {
    const { id } = req.params; // O id vem da URL
    const { completed } = req.body;

    const task = await prisma.task.update({
      where: { id: String(id) }, // Forçamos o ID a ser uma String
      data: { completed: Boolean(completed) } // Forçamos o valor para Booleano
    });

    return res.json(task);
  } catch (error) {
    return res.status(404).json({ error: "Erro ao atualizar tarefa. Verifique o ID." });
  }
}

// MÉTODO PARA DELETAR
async delete(req: Request, res: Response) {
  try {
    const { id } = req.params;

    await prisma.task.delete({
      where: { id: String(id) } // Forçamos o ID a ser uma String
    });

    return res.status(204).send(); 
  } catch (error) {
    return res.status(404).json({ error: "Tarefa não encontrada ou ID inválido." });
  }
}

}
