const MilkItem = ({ item, onDelete, onToggle }) => {
  const time = new Date(item.time).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <li className="milk-list">
      <span className="time">{time}</span>
      <span>
        {item.amount}ml
        <button className="delete-button" onClick={() => onDelete(item.id)}>
          削除
        </button>
        <input
          type="checkbox"
          checked={item.checked}
          onChange={() => onToggle(item.id)}
        />
        完飲
      </span>
    </li>
  );
};

export default MilkItem;
