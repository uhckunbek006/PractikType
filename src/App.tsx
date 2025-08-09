import { useState } from "react";
import AddTodo from "./components/pages/AddTodo";
import ListTodo from "./components/pages/ListTodo";
import axios from "axios";

export interface INewTask {
  title: string;
  phone: string;
  prise: string;
  url: string;
  _id?: number;
}

export interface IResponse {
  success: boolean;
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  data: INewTask[];
}

const App = () => {
  let api_key = import.meta.env.VITE_KEY;

  const [product, setProduct] = useState<IResponse | null>(null);

  const getTask = async () => {
    let { data } = await axios.get<IResponse>(api_key);
    setProduct(data);
  };

  const addTask = async (newTask: INewTask) => {
    await axios.post(api_key, newTask);
    await getTask();  
  };

  const deleteTask = async (id: number) => {
    await axios.delete(`${api_key}/${id}`);
    await getTask();
  };
  return (
    <>
      <AddTodo product={product} addTask={addTask} />
      <ListTodo product={product} getTask={getTask} deleteTask={deleteTask} />
    </>
  );
};

export default App;
