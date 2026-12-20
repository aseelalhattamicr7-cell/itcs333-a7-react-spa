
export default function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>Item Details</h2>

      <p>Name: {item.name}</p>

      <p>Price: ${item.price}</p>

      <p>ID: {item.id}</p>

      <button type="button" onClick={onBack}>
        Back to list
      </button>
    </section>
  );
}
