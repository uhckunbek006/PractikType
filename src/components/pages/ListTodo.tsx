import { useEffect, type FC } from "react";
import "./Todo.scss";
import type { IResponse } from "../../App";

interface IListTodo {
  getTask: () => void;
  deleteTask: (id: number) => void;
}

const ListTodo: FC<IListTodo> = ({ product, getTask, deleteTask }) => {
  useEffect(() => {
    getTask();
  }, []);

  return (
    <div>
      <div className="container">
        <div className="list">
          {product?.data.map((el) => (
            <div className="list--block" key={el._id}>
              <img src={el.url} alt={el.title} />
              <h1>{el.title}</h1>
              <div className="list--block__nav">
                <h3>{el.phone}</h3>
                <h3>{el.prise}</h3>
              </div>
              <button onClick={() => deleteTask(el._id!)}>X</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListTodo;
