export type Tarefa = {
  id: string;
  texto: string;
  concluida: boolean;
};

export type Filtro = "todas" | "pendentes" | "concluidas";