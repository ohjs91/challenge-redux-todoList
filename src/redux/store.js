import { createStore } from "redux";
import todoReducer, { initialState } from "./redux";

// 로컬스토리지에 값이 없으면 초기값으로 설정해놓은 initialState를 가져온다
if (!localStorage.getItem("todo_list")) {
  localStorage.setItem("todo_list", JSON.stringify(initialState));
}

// 로컬스토리지에 저장된 'todo_list'를 JSON으로 파싱해서 변수에 저장
let persistedState = JSON.parse(localStorage.getItem("todo_list"));

// todoReducer: 상태를 업데이트하는 리듀서
// persistedState: 스토어 초기값 (로컬스토리지 값)
const store = createStore(todoReducer, persistedState);

store.subscribe(() => {
  localStorage.setItem("todo_list", JSON.stringify(store.getState()));
});

export default store;
