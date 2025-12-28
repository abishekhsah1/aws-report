import { useState, useEffect } from 'react';

type Item = {
    id: number;
    name: string;
    description: string;
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Crud() {
    const [items, setItems] = useState<Item[]>([]);
    const [formData, setFormData] = useState({ name: '', description: '' });
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await fetch(`${API_URL}/items`);
            const data = await res.json();
            setItems(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) return;

        try {
            if (editingId) {
                await fetch(`${API_URL}/items/${editingId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
            } else {
                await fetch(`${API_URL}/items`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
            }
            setEditingId(null);
            setFormData({ name: '', description: '' });
            fetchItems();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (item: Item) => {
        setEditingId(item.id);
        setFormData({ name: item.name, description: item.description });
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        try {
            await fetch(`${API_URL}/items/${id}`, { method: 'DELETE' });
            fetchItems();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Manage Pollution Data</h2>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Total Records: {items.length}
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 2fr', alignItems: 'start' }}>
                {/* Form Section */}
                <div className="card">
                    <h3 style={{ marginTop: 0 }}>{editingId ? 'Update Record' : 'Add New Record'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '.5rem', fontSize: '0.9rem' }}>Name</label>
                            <input
                                placeholder="e.g. CO2 Level"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '.5rem', fontSize: '0.9rem' }}>Description</label>
                            <textarea
                                placeholder="Details about the measurement..."
                                rows={4}
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                                {editingId ? 'Update' : 'Add Record'}
                            </button>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={() => { setEditingId(null); setFormData({ name: '', description: '' }); }}
                                    style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* List Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {items.map(item => (
                        <div key={item.id} className="card glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h3>
                                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{item.description}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => handleEdit(item)}
                                    style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--accent)' }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn-danger"
                                    onClick={() => handleDelete(item.id)}
                                    style={{ padding: '0.5em 1em' }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                    {items.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', border: '2px dashed var(--border)', borderRadius: '16px', color: 'var(--text-secondary)' }}>
                            No records found. Start adding some!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
