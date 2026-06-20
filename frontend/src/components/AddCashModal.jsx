import React, { useState } from 'react';

const AddCashModal = ({ onClose, onAdd }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    
    try {
      await onAdd(formData);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to add Cash purchase');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="glass-panel modal-content animate-fade-in" style={{ maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Add New Cash Purchase</h2>
          <button type="button" className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Date</label>
              <input type="text" name="date" />
            </div>
            <div className="form-group">
              <label>Approval State</label>
              <input type="text" name="approval_state" />
            </div>
            <div className="form-group">
              <label>Invoice No</label>
              <input type="text" name="invoice_no" />
            </div>
            <div className="form-group file-group">
              <label>Upload Invoice Image</label>
              <input type="file" name="image_1" accept="image/*" />
            </div>
            <div className="form-group">
              <label>Date of Receipt</label>
              <input type="text" name="date_of_receipt" />
            </div>
            <div className="form-group file-group">
              <label>Upload Receipt Image</label>
              <input type="file" name="image_2" accept="image/*" />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Item Description</label>
              <input type="text" name="item_description" />
            </div>
            <div className="form-group">
              <label>Quantity (current)</label>
              <input type="number" min="0" name="current_quantity" />
            </div>
            <div className="form-group">
              <label>Total Quantity (stable)</label>
              <input type="number" min="0" name="total_quantity" />
            </div>
            <div className="form-group">
              <label>Project Name</label>
              <input type="text" name="project_name" />
            </div>
            <div className="form-group file-group">
              <label>Upload Project Image</label>
              <input type="file" name="image_3" accept="image/*" />
            </div>
            <div className="form-group">
              <label>Dept</label>
              <input type="text" name="dept" />
            </div>
            <div className="form-group">
              <label>Value</label>
              <input type="number" step="0.01" name="value" />
            </div>
            <div className="form-group">
              <label>GST</label>
              <input type="text" name="gst" />
            </div>
            <div className="form-group">
              <label>Total Value</label>
              <input type="number" step="0.01" name="total_value" />
            </div>
            <div className="form-group">
              <label>Received By</label>
              <input type="text" name="received_by" />
            </div>
            <div className="form-group">
              <label>Security Check</label>
              <input type="text" name="security_check" />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Remarks</label>
              <input type="text" name="remarks" />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Purchase'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCashModal;
