import React, { useState, useEffect } from 'react';

const EditAmazonModal = ({ item, onClose, onEdit }) => {
  const [formData, setFormData] = useState({
    invoice_no: item?.invoice_no || '',
    date_of_receipt: item?.date_of_receipt || '',
    service_connect_approval_no: item?.service_connect_approval_no || '',
    item_description: item?.item_description || '',
    current_quantity: item?.current_quantity ?? 0,
    total_quantity: item?.total_quantity ?? 0,
    project_name: item?.project_name || '',
    dept: item?.dept || '',
    value: item?.value || '',
    gst: item?.gst || '',
    total_value: item?.total_value || '',
    received_by: item?.received_by || '',
    security_check: item?.security_check || '',
    remarks: item?.remarks || '',
    balance: item?.balance || ''
  });
  
  const [files, setFiles] = useState({
    image_1: null,
    image_2: null,
    image_3: null,
    image_4: null
  });

  const [removedFiles, setRemovedFiles] = useState({
    image_1: false,
    image_2: false,
    image_3: false,
    image_4: false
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
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key] !== null ? formData[key] : '');
      });
      Object.keys(files).forEach(key => {
        if (files[key]) {
          submitData.append(key, files[key]);
        }
      });
      Object.keys(removedFiles).forEach(key => {
        if (removedFiles[key]) {
          submitData.append(`remove_${key}`, 'true');
        }
      });
      
      await onEdit(submitData);
    } catch (err) {
      console.error(err);
      alert('Failed to edit Amazon entry');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="glass-panel modal-content animate-fade-in" style={{ maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Edit Amazon Purchase</h2>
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
              <label>Replace Invoice Image/PDF</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input style={{ flex: 1 }} type="file" name="image_1" accept="image/*,application/pdf" onChange={handleFileChange} />
                {item?.image_1 && !removedFiles.image_1 && (
                  <button type="button" onClick={() => setRemovedFiles(prev => ({...prev, image_1: true}))} style={{ padding: '0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete File</button>
                )}
                {removedFiles.image_1 && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>Removed</span>}
              </div>
            </div>
            <div className="form-group">
              <label>Service Connect Approval No</label>
              <input type="text" name="service_connect_approval_no" value={formData.service_connect_approval_no} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Replace Approval File</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input style={{ flex: 1 }} type="file" name="image_2" accept="image/*,application/pdf" onChange={handleFileChange} />
                {item?.image_2 && !removedFiles.image_2 && (
                  <button type="button" onClick={() => setRemovedFiles(prev => ({...prev, image_2: true}))} style={{ padding: '0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete File</button>
                )}
                {removedFiles.image_2 && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>Removed</span>}
              </div>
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
              <label>Replace Item Photo</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input style={{ flex: 1 }} type="file" name="image_3" accept="image/*,application/pdf" onChange={handleFileChange} />
                {item?.image_3 && !removedFiles.image_3 && (
                  <button type="button" onClick={() => setRemovedFiles(prev => ({...prev, image_3: true}))} style={{ padding: '0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete File</button>
                )}
                {removedFiles.image_3 && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>Removed</span>}
              </div>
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
              <label>Replace Final Image/PDF</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input style={{ flex: 1 }} type="file" name="image_4" accept="image/*,application/pdf" onChange={handleFileChange} />
                {item?.image_4 && !removedFiles.image_4 && (
                  <button type="button" onClick={() => setRemovedFiles(prev => ({...prev, image_4: true}))} style={{ padding: '0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete File</button>
                )}
                {removedFiles.image_4 && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>Removed</span>}
              </div>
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
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAmazonModal;
