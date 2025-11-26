import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import TodoAdd from "./components/TodoAdd";
function App() {
  return (
    <>
      <Header />
      <TodoList />
      <TodoAdd />
    </>
  );
}

export default App;
