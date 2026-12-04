# 📝 Todolist Mobile

Aplicativo de lista de tarefas para celular, feito com React Native e Expo.
Projeto de estudo para aprender desenvolvimento mobile.

## ✨ Funcionalidades

- Adicionar tarefas
- Marcar tarefas como concluídas
- Excluir tarefas
- Filtrar por todas, pendentes e concluídas
- Contador de tarefas pendentes
- Os dados ficam salvos no aparelho, mesmo fechando o app

## 🛠️ Tecnologias

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) (com Expo Router)
- TypeScript
- AsyncStorage para persistência local

## 📸 Screenshots

<!-- Coloque aqui prints ou um GIF do app funcionando -->

## 🚀 Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- App **Expo Go** instalado no celular (Android ou iOS)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/todolist.git

# 2. Entre na pasta
cd todolist

# 3. Instale as dependências
npm install

# 4. Inicie o projeto
npx expo start
```

Escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS).
O celular e o computador precisam estar na mesma rede Wi-Fi.

## 📁 Estrutura do projeto

```
todolist/
├── app/
│   └── index.tsx          # Tela principal
├── components/
│   ├── FormularioTarefa.tsx
│   ├── Filtros.tsx
│   └── ItemTarefa.tsx
└── types.ts               # Tipos do TypeScript
```

## 📚 O que estou aprendendo com este projeto

- Componentes, props e estado (`useState`)
- Efeitos (`useEffect`) e persistência com AsyncStorage
- Organização de código em componentes
- TypeScript aplicado ao React Native

## 🗺️ Próximos passos

- [ ] Editar tarefas
- [ ] Modo escuro
- [ ] Notificações de lembrete
- [ ] Prioridade e data limite

## 👤 Autor

William Mattson — [GitHub](https://github.com/william-araujo456) · [LinkedIn](https://www.linkedin.com/in/williammattson/)