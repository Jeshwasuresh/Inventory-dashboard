import React, { useState } from 'react';

const EditPOModal = ({ item, onClose, onEdit }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    
    try {
      await onEdit(formData);
    } catch (err) {
      console.error(err);
      alert('Failed to edit PO purchase');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="glass-panel modal-content animate-fade-in" style={{ maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Edit PO Item</h2>
          <button type="button" className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>PO NO & Date</label>
              <input type="text" name="po_no_date" defaultValue={item.po_no_date} />
            </div>
            <div className="form-group file-group">
              <label>Upload PO Image</label>
              <input type="file" name="image_1" accept="image/*" />
              {item.image_1 && (
                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>Current: Attached</span>
                  <label style={{ fontSize: '0.85rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
                    <input type="checkbox" name="remove_image_1" value="true" /> Remove
                  </label>
                </div>
              )}
            </div>
            <div className="form-group">
              <label>Date of Receipt</label>
              <input type="text" name="date_of_receipt" defaultValue={item.date_of_receipt} />
            </div>
            <div className="form-group file-group">
              <label>Upload Receipt Image</label>
              <input type="file" name="image_2" accept="image/*" />
              {item.image_2 && (
                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>Current: Attached</span>
                  <label style={{ fontSize: '0.85rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
                    <input type="checkbox" name="remove_image_2" value="true" /> Remove
                  </label>
                </div>
              )}
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Item Description</label>
              <input type="text" name="item_description" defaultValue={item.item_description} />
            </div>
            <div className="form-group">
              <label>Quantity (current)</label>
              <input type="number" min="0" name="current_quantity" defaultValue={item.current_quantity ?? 0} />
            </div>
            <div className="form-group">
              <label>Total Quantity (stable)</label>
              <input type="number" min="0" name="total_quantity" defaultValue={item.total_quantity ?? 0} />
            </div>
            <div className="form-group">
              <label>Project Name</label>
              <input type="text" name="project_name" defaultValue={item.project_name} />
            </div>
            <div className="form-group file-group">
              <label>Upload Project Image</label>
              <input type="file" name="image_3" accept="image/*" />
              {item.image_3 && (
                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>Current: Attached</span>
                  <label style={{ fontSize: '0.85rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
                    <input type="checkbox" name="remove_image_3" value="true" /> Remove
                  </label>
                </div>
              )}
            </div>
            <div className="form-group">
              <label>Dept</label>
              <input type="text" name="dept" defaultValue={item.dept} />
            </div>
            <div className="form-group">
              <label>Value</label>
              <input type="number" step="0.01" name="value" defaultValue={item.value} />
            </div>
            <div className="form-group">
              <label>GST</label>
              <input type="text" name="gst" defaultValue={item.gst} />
            </div>
            <div className="form-group">
              <label>Total Value</label>
              <input type="number" step="0.01" name="total_value" defaultValue={item.total_value} />
            </div>
            <div className="form-group file-group">
              <label>Upload Invoice Image</label>
              <input type="file" name="image_4" accept="image/*" />
              {item.image_4 && (
                <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>Current: Attached</span>
                  <label style={{ fontSize: '0.85rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
                    <input type="checkbox" name="remove_image_4" value="true" /> Remove
                  </label>
                </div>
              )}
            </div>
            <div className="form-group">
              <label>Received By</label>
              <input type="text" name="received_by" defaultValue={item.received_by} />
            </div>
            <div className="form-group">
              <label>Security Check</label>
              <input type="text" name="security_check" defaultValue={item.security_check} />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Remarks</label>
              <input type="text" name="remarks" defaultValue={item.remarks} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPOModal;
