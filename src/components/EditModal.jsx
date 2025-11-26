import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTodo } from "../redux/redux";
function EditModal({ item, closeModal }) {
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();

  const editTodoList = () => {
    dispatch(editTodo(item.id, inputValue));

    closeModal();
  };
  return (
    <div className="todo_edit_modal">
      <strong>수정하기</strong>
      <div className="input_wrap">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      <div className="btn_wrap">
        <button onClick={editTodoList}>수정</button>
        <button onClick={closeModal}>취소</button>
      </div>
    </div>
  );
}

export default EditModal;
