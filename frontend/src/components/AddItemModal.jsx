import React, { useState } from 'react';

const AddItemModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    item_name: '',
    table_name: '',
    row_name: '',
    quantity: 1
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.item_name || !formData.table_name) return;
    
    setIsSubmitting(true);
    try {
      await onAdd(formData);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to add item');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="glass-panel modal-content animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Add New Item</h2>
          <button type="button" className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Name</label>
            <input 
              type="text" 
              name="item_name" 
              value={formData.item_name} 
              onChange={handleChange}
              placeholder="e.g. Soldering Iron"
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Location (Table)</label>
            <input 
              type="text" 
              name="table_name" 
              value={formData.table_name} 
              onChange={handleChange}
              placeholder="e.g. Table-01"
              list="table-options"
              required 
            />
            <datalist id="table-options">
              <option value="Table-01" />
              <option value="Table-02" />
              <option value="Table-03" />
              <option value="Table-04" />
              <option value="Table-05" />
              <option value="Amazon" />
            </datalist>
          </div>
          
          {formData.table_name && formData.table_name !== 'Amazon' && (
            <div className="form-group">
              <label>Row Configuration (Optional)</label>
              <select 
                name="row_name" 
                value={formData.row_name} 
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'var(--bg-dark)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              >
                <option value="">No specific row</option>
                <option value="Row 1">Row 1</option>
                <option value="Row 2">Row 2</option>
                <option value="Row 3">Row 3</option>
              </select>
            </div>
          )}
          
          <div className="form-group">
            <label>Initial Quantity</label>
            <input 
              type="number" 
              name="quantity" 
              min="0"
              value={formData.quantity} 
              onChange={handleChange}
              required 
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
