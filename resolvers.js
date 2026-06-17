import { Todos, Users } from "./_db.js";

const resolvers = {
  Query: {
    users: () => {
      return Users;
    },
    todos: () => {
      return Todos;
    },
    user: (_, { id }) => {
      return Users.find((u) => u.id == id);
    },
    todo: (_, { id }) => {
      return Todos.find((t) => t.id == id);
    },
  },
  Mutation: {
    addTodo: (_, { todo, userId }) => {
      let newTodo = {
        ...todo,
        userId: userId,
        id: Todos[Todos.length - 1].id + 1,
      };
      Todos.push(newTodo);
      return newTodo;
    },
    deleteTodo: (_, { id }) => {
      let index = Todos.findIndex((t) => t.id == id);
      if (index != -1) {
        Todos.splice(index, 1);
        return "deleted successfully!";
      } else {
        return "No Todo with this id";
      }
    },
    updateTodo: (_, { id, todo }) => {
      let old = Todos.find((t) => t.id == id);
      let updatedTodo = { ...old, ...todo };
      Object.assign(old, updatedTodo);
      return updatedTodo;
    },
  },
  User: {
    todos: (parent) => {
      return Todos.filter((t) => t.userId == parent.id);
    },
  },
  Todo: {
    user: (parent) => {
      return Users.find((U) => U.id == parent.userId);
    },
  },
};

export default resolvers;
