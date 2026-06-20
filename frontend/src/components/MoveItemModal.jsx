import React, { useState } from 'react';

const MoveItemModal = ({ item, onClose, onMove }) => {
  const [formData, setFormData] = useState({
    table_name: item.table_name || '',
    row_name: item.row_name || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.table_name) return;
    
    setIsSubmitting(true);
    try {
      await onMove(item.id, formData);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to move item');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="glass-panel modal-content animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Move Item: {item.item_name}</h2>
          <button type="button" className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>New Location (Table)</label>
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
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Moving...' : 'Move Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MoveItemModal;
