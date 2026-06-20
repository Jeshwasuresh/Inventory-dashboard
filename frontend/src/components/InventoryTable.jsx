import React, { useEffect, useRef } from 'react';

const InventoryTable = ({ items, onUpdateQuantity, onDeleteItem, onMoveItem, highlightedItemId }) => {
  const rowRefs = useRef({});

  useEffect(() => {
    if (highlightedItemId && rowRefs.current[highlightedItemId]) {
      rowRefs.current[highlightedItemId].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightedItemId, items]);
  return (
    <div className="table-container">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>ITEM NAME</th>
            <th>CATEGORY</th>
            <th>QUANTITY</th>
            <th>STATUS</th>
            <th>LOCATION</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isOutStock = item.quantity === 0;
            const isLowStock = item.quantity === 1;
            
            let statusBadge = "In Stock";
            let badgeClass = "badge";
            
            if (isOutStock) {
              statusBadge = "Out of Stock";
              badgeClass += " out-stock";
            } else if (isLowStock) {
              statusBadge = "Low Stock";
              badgeClass += " low-stock";
            }

            // Assign a dummy category just like the mockup image
            let category = "Equipment";
            if (item.item_name.includes("Cable") || item.item_name.includes("Adapter")) category = "Accessories";
            if (item.item_name.includes("Sensor") || item.item_name.includes("Module")) category = "Sensors";

            return (
              <tr 
                key={item.id}
                ref={el => rowRefs.current[item.id] = el}
                className={highlightedItemId === item.id ? 'highlighted-row' : ''}
              >
                <td style={{ color: 'var(--text-main)', fontWeight: 500 }}>
                  {item.item_name}
                </td>
                <td style={{ color: 'var(--text-muted)' }}>
                  {category}
                </td>
                <td>
                  <div className="qty-val">{item.quantity}</div>
                </td>
                <td>
                  <span className={badgeClass}>{statusBadge}</span>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>
                  {item.table_name}
                  {item.row_name && <div style={{ fontSize: '0.75rem', marginTop: '0.2rem', color: '#818cf8', fontWeight: 600 }}>{item.row_name}</div>}
                </td>
                <td>
                  <div className="action-btn-group">
                    {/* Decrement icon (using edit style icon context) */}
                    <button 
                      className="action-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity, -1)}
                      disabled={isOutStock}
                      style={{ opacity: isOutStock ? 0.5 : 1, cursor: isOutStock ? 'not-allowed' : 'pointer' }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    </button>
                    {/* Increment icon (using add style icon) */}
                    <button 
                      className="action-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity, 1)}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    </button>
                    {/* Move icon */}
                    <button 
                      className="action-btn"
                      onClick={() => onMoveItem(item)}
                      title="Move Location"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                    {/* Delete icon */}
                    <button 
                      className="action-btn"
                      onClick={() => onDeleteItem(item.id)}
                      style={{ color: '#ef4444' }}
                      title="Delete Item"
                    >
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
          No inventory items found.
        </div>
      )}
    </div>
  );
};

export default InventoryTable;
