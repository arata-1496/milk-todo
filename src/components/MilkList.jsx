import MilkItem from "./MilkItem";

const MilkList = ({ milkList, onDelete, onToggle }) => {
  return (
    <ul>
      {milkList.map((item) => (
        <MilkItem
          key={item.id}
          item={item}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
};

export default MilkList;
