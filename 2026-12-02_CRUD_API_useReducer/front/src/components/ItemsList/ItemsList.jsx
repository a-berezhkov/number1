import ItemCard from "../ItemCard/ItemCard";

function ItemsList({ items, dispatch }) {
  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          <ItemCard item={item} dispatch={dispatch} />
        </div>
      ))}
    </div>
  );
}

export default ItemsList;
