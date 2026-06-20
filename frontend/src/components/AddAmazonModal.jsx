import React, { useState } from 'react';

const AddAmazonModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    invoice_no: '',
    date_of_receipt: '',
    service_connect_approval_no: '',
    item_description: '',
    current_quantity: 0,
    total_quantity: 0,
    project_name: '',
    dept: '',
    value: '',
    gst: '',
    total_value: '',
    received_by: '',
    security_check: '',
    remarks: '',
    balance: ''
  });
  
  const [files, setFiles] = useState({
    image_1: null,
    image_2: null,
    image_3: null,
    image_4: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles.length > 0) {
      setFiles(prev => ({
        ...prev,
        [name]: selectedFiles[0]
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const submitData = new FormData();
      // append text fields
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });
      // append files
      Object.keys(files).forEach(key => {
        if (files[key]) {
          submitData.append(key, files[key]);
        }
      });
      
      await onAdd(submitData);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to add Amazon entry');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="glass-panel modal-content animate-fade-in" style={{ maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>New Amazon Purchase</h2>
          <button type="button" className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Invoice NO</label>
              <input type="text" name="invoice_no" value={formData.invoice_no} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Date of Receipt</label>
              <input type="text" name="date_of_receipt" placeholder="e.g. 31.03.2026" value={formData.date_of_receipt} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Invoice Image/PDF (Upload 1)</label>
              <input type="file" name="image_1" accept="image/*,application/pdf" onChange={handleFileChange} />
            </div>
            <div className="form-group">
              <label>Service Connect Approval No</label>
              <input type="text" name="service_connect_approval_no" value={formData.service_connect_approval_no} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Approval File (Upload 2)</label>
              <input type="file" name="image_2" accept="image/*,application/pdf" onChange={handleFileChange} />
            </div>
            <div className="form-group">
              <label>Item Description</label>
              <input type="text" name="item_description" value={formData.item_description} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Quantity (current)</label>
              <input type="number" min="0" name="current_quantity" value={formData.current_quantity} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Total Quantity (stable)</label>
              <input type="number" min="0" name="total_quantity" value={formData.total_quantity} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Project Name</label>
              <input type="text" name="project_name" value={formData.project_name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Item Photo (Upload 3)</label>
              <input type="file" name="image_3" accept="image/*,application/pdf" onChange={handleFileChange} />
            </div>
            <div className="form-group">
              <label>Dept</label>
              <input type="text" name="dept" value={formData.dept} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Value</label>
              <input type="number" step="0.01" name="value" value={formData.value} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>GST</label>
              <input type="text" name="gst" placeholder="e.g. 18%" value={formData.gst} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Total Value</label>
              <input type="number" step="0.01" name="total_value" value={formData.total_value} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Final Image/PDF (Upload 4)</label>
              <input type="file" name="image_4" accept="image/*,application/pdf" onChange={handleFileChange} />
            </div>
            <div className="form-group">
              <label>Received By</label>
              <input type="text" name="received_by" value={formData.received_by} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Security Check</label>
              <input type="text" name="security_check" placeholder="e.g. Yes" value={formData.security_check} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Remarks</label>
              <input type="text" name="remarks" value={formData.remarks} onChange={handleChange} />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label>Balance After Purchase</label>
              <input type="number" step="0.01" name="balance" value={formData.balance} onChange={handleChange} required />
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add Purchase'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAmazonModal;
