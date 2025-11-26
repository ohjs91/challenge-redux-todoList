import { useState } from "react";
import TodoItem from "./TodoItem";
import { useSelector } from "react-redux";

function TodoList() {
  const todoList = useSelector((state) => state.list);
  const [searchValue, setSearchValue] = useState("");
  const [filter, setFilter] = useState("all");
  const filteredList = todoList
    .filter((item) =>
      item.content.toLowerCase().includes(searchValue.toLowerCase())
    )
    .filter((item) => {
      if (filter === "checked") return item.isComplete;
      if (filter === "unchecked") return !item.isComplete;
      return true;
    });
  return (
    <>
      <div className="search_area">
        <input
          type="text"
          placeholder="search"
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
          }}
        />
      </div>
      <div className="filter_area">
        <div className="btn_wrap">
          <button onClick={() => setFilter("checked")}>Checked</button>
          <button onClick={() => setFilter("unchecked")}>UnChecked</button>
          <button onClick={() => setFilter("all")}>All</button>
        </div>
      </div>
      <ul className="todo_list">
        {filteredList.map((item) => (
          <TodoItem key={item.id} item={item} />
        ))}
      </ul>
    </>
  );
}

export default TodoList;
