import { useEffect, useState } from 'react';

import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadItems() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch('/api/items');

        if (!response.ok) {
          throw new Error(
            `Failed to load items (${response.status}).`
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Invalid items response.');
        }

        if (active) {
          setItems(data);
        }

      } catch (err) {
        if (active) {
          setError(err.message || 'Something went wrong.');
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadItems();

    return () => {
      active = false;
    };
  }, []);

  async function handleAddItem(name) {
    const response = await fetch('/api/items', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({ name })
    });

    if (!response.ok) {
      throw new Error(
        `Failed to add item (${response.status}).`
      );
    }

    const newItem = await response.json();

    setItems((currentItems) => {
      const exists = currentItems.some(
        (item) => item.id === newItem.id
      );

      return exists
        ? currentItems.map((item) =>
            item.id === newItem.id ? newItem : item
          )
        : [...currentItems, newItem];
    });

    setSelectedItem(null);
  }

  if (loading) {
    return (
      <main>
        <h1>Items</h1>
        <p role="status">Loading items...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <h1>Items</h1>
        <p role="alert">Error: {error}</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Items</h1>

      <AddItemForm onAddItem={handleAddItem} />

      {selectedItem ? (
        <ItemDetail
          item={selectedItem}
          onBack={() => setSelectedItem(null)}
        />
      ) : (
        <ItemList
          items={items}
          onSelectItem={setSelectedItem}
        />
      )}
    </main>
  );
}
