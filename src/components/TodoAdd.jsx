import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../redux/redux";
function TodoAdd() {
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();

  const addTodoList = () => {
    const newTodo = {
      id: Date.now(),
      content: inputValue,
      isComplete: false,
    };

    dispatch(addTodo(newTodo));
    setInputValue("");
  };
  return (
    <div className="todo_add">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <button type="button" onClick={addTodoList}>
        추가하기
      </button>
    </div>
  );
}

export default TodoAdd;
