import { useState } from "react";
import InputForm from "./InputForm";
import MilkList from "./MilkList";
import TotalAmount from "./TotalAmount";

const TodoApp = () => {
  // 状態（list配列）を管理
  const [milkList, setMilkList] = useState([]);

  // 追加ボタンで呼ぶ関数
  const handleAddList = (amount) => {
    // データを作って list に追加
    const now = new Date();
    const newList = {
      id: Date.now(),
      amount: amount,
      time: now,
      checked: false,
    };
    setMilkList([...milkList, newList]);
  };

  // 削除ボタンで呼ぶ関数
  const deleteList = (id) => {
    // id の行を削除する処理
    setMilkList(milkList.filter((list) => list.id !== id));
  };

  const toggleCheck = (id) => {
    setMilkList(
      milkList.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <div>
      {/* 入力フォーム。追加機能を渡す */}
      <InputForm onAdd={handleAddList} />

      {/* リスト。データと削除機能を渡す */}
      <MilkList
        milkList={milkList}
        onDelete={deleteList}
        onToggle={toggleCheck}
      />

      {/* 合計計算 */}
      <TotalAmount milks={milkList} />
    </div>
  );
};

export default TodoApp;
