import { useState } from "react";
import { BiMinus, BiPlus, BiXCircle } from "react-icons/bi";

const Produto = ({ nome, funcRemover }) => {
    const [quantidade, setQuantidade] = useState(1);

    function decrementar() {
        if (quantidade > 1) {
            setQuantidade(quantidade - 1)
        }
    }

    function incrementar() {
        setQuantidade(quantidade + 1)
    }

    return (
        <li
            className="p-3 rounded border border-indigo-300 text-indigo-500 mb-2 flex justify-between"
        >
            {nome}
            <div className="flex items-center gap-3">
                <BiMinus
                    className="cursor-pointer"
                    onClick={decrementar}
                />
                <span className="text-black">{quantidade}</span>
                <BiPlus
                    className="cursor-pointer"
                    onClick={incrementar}
                />
                <BiXCircle
                    onClick={funcRemover}
                    className="cursor-pointer text-red-500"
                />
            </div>
        </li>
    );
}

export default Produto;