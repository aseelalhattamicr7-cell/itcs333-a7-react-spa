import { useState } from 'react';

export default function AddItemForm({ onAddItem }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Please enter a name.');
      return;
    }

    setError('');
    setSaving(true);

    try {
      await onAddItem(trimmedName);
      setName('');
    } catch (err) {
      setError(err.message || 'Failed to add item.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add an Item</h2>

      <label htmlFor="item-name">Name</label>

      <input
        id="item-name"
        name="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter item name"
      />

      {error && (
        <p role="alert">{error}</p>
      )}

      <button type="submit" disabled={saving}>
        {saving ? 'Adding...' : 'Add Item'}
      </button>
    </form>
  );
}
