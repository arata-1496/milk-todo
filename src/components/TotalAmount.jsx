import { useState } from "react";
import MilkList from "./MilkList";

const TotalAmount = ({ milks }) => {
  // 合計値を state で持つ（計算ボタン押したときだけ更新）
  const [total, setTotal] = useState(0);
  const calcTotal = () => {
    // {milkList} を元に合計を計算し state 更新
    let sum = 0;
    for (const item of milks) {
      if (item.checked) {
        sum += item.amount;
      }
    }
    setTotal(sum);
  };

  return <button onClick={calcTotal}>合計を表示 : {total}</button>;
};

export default TotalAmount;
