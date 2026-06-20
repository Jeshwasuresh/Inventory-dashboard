import React, { useState } from 'react';
import { updateAmazonQuantity } from '../utils/api';

const FileViewer = ({ filepath }) => {
  if (!filepath) return <span style={{ color: 'var(--text-muted)' }}>-</span>;
  const fullUrl = `http://localhost:3000${filepath}`;
  const ext = filepath.split('.').pop().toLowerCase();
  const isImage = ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext);
  return (
    <a href={fullUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', color: 'var(--accent-color)' }}>
      {isImage ? (
        <img src={fullUrl} alt="upload" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
      ) : (
        <span style={{ textDecoration: 'underline' }}>View PDF</span>
      )}
    </a>
  );
};

const QuantityCell = ({ item, onQuantityUpdated }) => {
  const [qty, setQty] = useState(item.current_quantity ?? 0);
  const [saving, setSaving] = useState(false);
  const total = item.total_quantity ?? 0;

  const save = async (newVal) => {
    const clamped = Math.max(0, Math.min(newVal, total || 9999));
    setQty(clamped);
    setSaving(true);
    try {
      await updateAmazonQuantity(item.id, clamped);
      if (onQuantityUpdated) onQuantityUpdated(item.id, clamped);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '110px' }}>
      <button
        onClick={() => save(qty - 1)}
        disabled={saving || qty <= 0}
        style={{ width: '22px', height: '22px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.07)', color: 'var(--text-main)', cursor: 'pointer', fontSize: '1rem', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >−</button>
      <input
        type="number"
        value={qty}
        min={0}
        max={total || 9999}
        onChange={e => setQty(Number(e.target.value))}
        onBlur={e => save(Number(e.target.value))}
        style={{ width: '46px', textAlign: 'center', background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '4px', color: 'var(--text-main)', padding: '2px 4px', fontSize: '0.85rem' }}
      />
      <button
        onClick={() => save(qty + 1)}
        disabled={saving || (total > 0 && qty >= total)}
        style={{ width: '22px', height: '22px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.07)', color: 'var(--text-main)', cursor: 'pointer', fontSize: '1rem', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >+</button>
    </div>
  );
};

const AmazonTable = ({ items, onDeleteItem, onEditItem, openingBalance, onQuantityUpdated }) => {
  let currentBalance = parseFloat(openingBalance) || 0;

  return (
    <div className="table-container">
      <table className="inventory-table" style={{ whiteSpace: 'nowrap' }}>
        <thead>
          <tr>
            <th>S.NO</th>
            <th>INVOICE NO</th>
            <th>INVOICE IMAGE</th>
            <th>DATE OF RECEIPT</th>
            <th>IMAGE</th>
            <th>SERVICE CONNECT APPROVAL NO</th>
            <th>IMAGE</th>
            <th>ITEM DESCRIPTION</th>
            <th>AVAILABLE QUANTITY</th>
            <th>TOTAL QUANTITY</th>
            <th>PROJECT NAME</th>
            <th>IMAGE</th>
            <th>DEPT</th>
            <th>VALUE</th>
            <th>GST</th>
            <th>TOTAL VALUE</th>
            <th>RECEIVED BY</th>
            <th>SECURITY CHECK</th>
            <th>REMARKS</th>
            <th>BALANCE AFTER PURCHASE</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const rowValue = parseFloat(item.value) || 0;
            currentBalance -= rowValue;
            return (
              <tr key={item.id}>
                <td style={{ color: 'var(--text-main)', fontWeight: 500 }}>{index + 1}</td>
                <td>{item.invoice_no}</td>
                <td><FileViewer filepath={item.image_1} /></td>
                <td>{item.date_of_receipt}</td>
                <td><FileViewer filepath={item.image_2} /></td>
                <td>{item.service_connect_approval_no}</td>
                <td><FileViewer filepath={item.image_3} /></td>
                <td>{item.item_description}</td>
                <td><QuantityCell item={item} onQuantityUpdated={onQuantityUpdated} /></td>
                <td style={{ fontWeight: 600 }}>{item.total_quantity ?? 0}</td>
                <td>{item.project_name}</td>
                <td><FileViewer filepath={item.image_4} /></td>
                <td>{item.dept}</td>
                <td>{item.value}</td>
                <td>{item.gst}</td>
                <td style={{ fontWeight: 600 }}>{item.total_value}</td>
                <td>{item.received_by}</td>
                <td>{item.security_check}</td>
                <td>{item.remarks}</td>
                <td style={{ fontWeight: 600, color: 'var(--success)' }}>{currentBalance.toFixed(2)}</td>
                <td>
                  <div className="action-btn-group">
                    <button className="action-btn" onClick={() => onEditItem(item)} style={{ color: '#818cf8' }} title="Edit Purchase">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button className="action-btn" onClick={() => onDeleteItem(item.id)} style={{ color: '#ef4444' }} title="Delete Purchase">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          No Amazon purchases found. Add one to see the material list.
        </div>
      )}
    </div>
  );
};

export default AmazonTable;
