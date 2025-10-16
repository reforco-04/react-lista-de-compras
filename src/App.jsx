import { useRef, useState } from "react";
import { BiMinus, BiPlus } from "react-icons/bi";
import Produto from "./components/Produto";

const App = () => {

  const [lista, setLista] = useState([]);
  const inputRef = useRef();

  function adicionar() {
    setLista([...lista, inputRef.current.value]);
    inputRef.current.value = "";
  }

  function remover(produto){
    setLista([...lista.filter(item => item != produto)]);
  }

  return (
    <div className="h-screen flex justify-center bg-indigo-50 p-4">
      <div className="w-[300px] bg-white p-3 rounded">
        <h1 className="text-indigo-500 text-2xl text-center font-semibold">Lista de Compras</h1>
        <div className="flex gap-3 mt-4 mb-4">
          <input
            ref={inputRef}
            type="text"
            placeholder="Nome do produto"
            className="flex-1 bg-indigo-50 rounded pl-3 focus:outline-indigo-500"
          />
          <button onClick={adicionar} className="bg-indigo-500 leading-[30px] px-4 rounded text-white text-sm font-bold cursor-pointer hover:bg-indigo-700 duration-150">Add</button>
        </div>
        <ul>
          {
            lista.map((produto, index) => (
              <Produto
                key={index}
                nome={produto}
                funcRemover={() =>remover(produto)}
              />
            ))
          }

        </ul>
        <div></div>
      </div>
    </div>
  );
}

export default App;