import { useState } from "react";

const InputForm = ({ onAdd }) => {
  const [amount, setAmount] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (amount === "") return;
    onAdd(Number(amount)); // 数値に変換
    setAmount("");
  };

  return (
    <div>
      <select
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
        }}
      >
        <option value="" disabled hidden>
          ミルク量を選択
        </option>
        <option value="20">20ml</option>
        <option value="40">40ml</option>
        <option value="60">60ml</option>
        <option value="80">80ml</option>
        <option value="100">100ml</option>
        <option value="120">120ml</option>
        <option value="140">140ml</option>
      </select>

      {/* <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      /> */}
      <button onClick={handleAdd}>追加</button>
    </div>
  );
};

export default InputForm;
