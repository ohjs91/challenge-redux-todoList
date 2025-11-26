// redux/redux.js

export const addTodo = (todo) => ({
  type: "addTodo",
  payload: todo,
});

export const deleteTodo = (id) => ({
  type: "delTodo",
  payload: id,
});

export const editTodo = (id, content) => ({
  type: "editTodo",
  payload: { id, content },
});

export const completeTodo = (id) => ({
  type: "completeTodo",
  payload: id,
});

// 초기 상태
export const initialState = {
  list: [
    {
      id: 1,
      content: "나의 할일",
      isComplete: false,
    },
  ],
};

export default function todoReducer(state = initialState, action) {
  switch (action.type) {
    case "addTodo":
      return { list: [...state.list, action.payload] };

    case "delTodo":
      return { list: state.list.filter((todo) => todo.id !== action.payload) };

    case "editTodo":
      return {
        list: state.list.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, content: action.payload.content }
            : todo
        ),
      };

    case "completeTodo":
      return {
        list: state.list.map((todo) =>
          todo.id === action.payload
            ? { ...todo, isComplete: !todo.isComplete }
            : todo
        ),
      };

    default:
      return state;
  }
}
