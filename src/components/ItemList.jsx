export default function ItemList({ items, onSelectItem }) {
  return (
    <section>
      <h2>All Items</h2>

      {items.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectItem(item)}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
