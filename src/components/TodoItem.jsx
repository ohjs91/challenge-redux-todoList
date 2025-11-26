import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, completeTodo } from "../redux/redux";
import EditModal from "./EditModal";
function TodoItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const todoDelete = () => {
    dispatch(deleteTodo(item.id));
  };

  const todoToggle = () => {
    dispatch(completeTodo(item.id));
  };

  const closeModal = () => {
    setIsOpen(false);
  };
  return (
    <>
      <li className={`todo_list_item ${item.isComplete ? "complete" : ""}`}>
        <span>
          <input
            type="checkbox"
            checked={item.isComplete}
            onChange={todoToggle}
          />
          <span className="my_todo">{item.content}</span>
        </span>
        <div className="btn_wrap">
          <button
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            수정
          </button>
          <button onClick={todoDelete}>삭제</button>
        </div>
      </li>
      {isOpen && <EditModal item={item} closeModal={closeModal} />}
    </>
  );
}

export default TodoItem;
