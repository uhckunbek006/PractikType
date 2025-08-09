import { useState, type FC } from "react";
import "./Todo.scss";
import type { INewTask, IResponse } from "../../App";

interface IAddTodo {
  product: IResponse | null;
  addTask: (newTask: INewTask) => void;
}

const AddTodo: FC<IAddTodo> = ({ addTask, product }) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputUrl, setInputUrl] = useState<string>("");
  const [inputPrice, setInputPrise] = useState<string>("");
  const [inputPhone, setInputPhone] = useState<string>("");

  function AddProduct() {
    if (product?.data.some((el) => el.title === inputValue)) {
      alert("error name");
    } else if (
      inputPhone.trim() === "" ||
      inputValue.trim() === "" ||
      inputUrl.trim() === "" ||
      inputPrice.trim() === ""
    ) {
      alert(404);
    } else {
      addTask({
        title: inputValue,
        prise: inputPrice,
        phone: inputPhone,
        url: inputUrl,
      });
    }
  }

  return (
    <div>
      <div className="container">
        <div className="add">
          <input
            type="text"
            placeholder="text"
            onChange={(e) => setInputValue(e.target.value)}
          />
          <input
            type="text"
            placeholder="prise"
            onChange={(e) => setInputPrise(e.target.value)}
          />{" "}
          <input
            type="text"
            placeholder="url"
            onChange={(e) => setInputUrl(e.target.value)}
          />{" "}
          <input
            type="text"
            placeholder="phone"
            onChange={(e) => setInputPhone(e.target.value)}
          />
          <button onClick={() => AddProduct()}>Add</button>
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
