import React, { useState } from 'react';
import logoUrl from '../assets/renault-logo.png';

const Header = ({ stats, onOpenAddModal, SearchBarComponent, selectedTable, onSelectTable }) => {
  const [showTables, setShowTables] = useState(false);

  const handleTotalItemsClick = () => {
    onSelectTable(null);
    setShowTables(!showTables);
  };
  return (
    <>
      <header className="top-nav" style={{ maxWidth: '100%', alignItems: 'center', padding: '1.5rem 3rem' }}>
        {/* Left Side: Logo */}
        <div className="brand-logo" style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
          <img 
            src={logoUrl} 
            alt="Renault Logo" 
            style={{ 
              height: '90px', 
              objectFit: 'contain'
            }} 
          />
        </div>
        
        {/* Center: Title */}
        <div className="brand-title" style={{ flex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '2.8rem', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '2px', textShadow: '0 0 20px rgba(255,255,255,0.1)' }}>
            INNOVATION CENTRE
          </h1>
          <p style={{ margin: '0.2rem 0 0 0', fontSize: '1.3rem', color: '#818cf8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '3px' }}>
            Inventory Management
          </p>
        </div>

        {/* Right Side: Actions */}
        <div className="actions-section" style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
          {SearchBarComponent}
          <button className="btn btn-primary" onClick={onOpenAddModal}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Add Item
          </button>
        </div>
      </header>

      <div className="container">
        <div className="stats-grid">
          <div 
            className={`glass-panel stat-card clickable ${!selectedTable ? 'active' : ''}`}
            onClick={handleTotalItemsClick}
          >
            <div className="icon" style={{ marginBottom: '0.5rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
            </div>
            <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>INHOUSE material stock</div>
            <div className="value">{stats?.totalItems || 0}</div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {showTables ? '▲ Close Tables' : '▼ View Tables'}
            </div>
          </div>

          {showTables && (
            <>
              <div 
                className={`glass-panel stat-card clickable sub-table-card ${selectedTable === 'Table-01' ? 'active' : ''}`}
                onClick={() => onSelectTable(selectedTable === 'Table-01' ? null : 'Table-01')}
              >
                <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>TABLE-01</div>
                <div className="value">{stats?.table1 || 0}</div>
              </div>
              <div 
                className={`glass-panel stat-card clickable sub-table-card ${selectedTable === 'Table-02' ? 'active' : ''}`}
                onClick={() => onSelectTable(selectedTable === 'Table-02' ? null : 'Table-02')}
              >
                <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>TABLE-02</div>
                <div className="value">{stats?.table2 || 0}</div>
              </div>
              <div 
                className={`glass-panel stat-card clickable sub-table-card ${selectedTable === 'Table-03' ? 'active' : ''}`}
                onClick={() => onSelectTable(selectedTable === 'Table-03' ? null : 'Table-03')}
              >
                <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>TABLE-03</div>
                <div className="value">{stats?.table3 || 0}</div>
              </div>
              <div 
                className={`glass-panel stat-card clickable sub-table-card ${selectedTable === 'Table-04' ? 'active' : ''}`}
                onClick={() => onSelectTable(selectedTable === 'Table-04' ? null : 'Table-04')}
              >
                <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>TABLE-04</div>
                <div className="value">{stats?.table4 || 0}</div>
              </div>
              <div 
                className={`glass-panel stat-card clickable sub-table-card ${selectedTable === 'Table-05' ? 'active' : ''}`}
                onClick={() => onSelectTable(selectedTable === 'Table-05' ? null : 'Table-05')}
              >
                <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.5rem' }}>TABLE-05</div>
                <div className="value">{stats?.table5 || 0}</div>
              </div>
            </>
          )}

          {/* AMAZON CARD */}
          <div 
            className={`glass-panel stat-card clickable ${selectedTable === 'Amazon' ? 'active' : ''}`}
            onClick={() => {
              onSelectTable(selectedTable === 'Amazon' ? null : 'Amazon');
              setShowTables(false);
            }}
          >
            <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.3rem' }}>AMAZON</div>
            <div className="value" style={{ marginBottom: '0.75rem' }}>{stats?.amazon || 0}</div>
            <div style={{ display: 'flex', gap: '0.4rem', width: '100%' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)', borderRadius: '6px', padding: '5px 2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#22c55e', lineHeight: 1 }}>{stats?.amazonInStock || 0}</span>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#22c55e', textTransform: 'uppercase' }}>In Stock</span>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '6px', padding: '5px 2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>{stats?.amazonOutOfStock || 0}</span>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#ef4444', textTransform: 'uppercase' }}>given to line</span>
              </div>
            </div>
          </div>

          {/* PO CARD */}
          <div 
            className={`glass-panel stat-card clickable ${selectedTable === 'PO' ? 'active' : ''}`}
            onClick={() => {
              onSelectTable(selectedTable === 'PO' ? null : 'PO');
              setShowTables(false);
            }}
          >
            <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.3rem' }}>PO ITEM</div>
            <div className="value" style={{ marginBottom: '0.75rem' }}>{stats?.po || 0}</div>
            <div style={{ display: 'flex', gap: '0.4rem', width: '100%' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)', borderRadius: '6px', padding: '5px 2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#22c55e', lineHeight: 1 }}>{stats?.poInStock || 0}</span>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#22c55e', textTransform: 'uppercase' }}>In Stock</span>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '6px', padding: '5px 2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>{stats?.poOutOfStock || 0}</span>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#ef4444', textTransform: 'uppercase' }}>given to line</span>
              </div>
            </div>
          </div>

          {/* CASH CARD */}
          <div 
            className={`glass-panel stat-card clickable ${selectedTable === 'Cash' ? 'active' : ''}`}
            onClick={() => {
              onSelectTable(selectedTable === 'Cash' ? null : 'Cash');
              setShowTables(false);
            }}
          >
            <div className="label" style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.3rem' }}>CASH PURCHASE</div>
            <div className="value" style={{ marginBottom: '0.75rem' }}>{stats?.cash || 0}</div>
            <div style={{ display: 'flex', gap: '0.4rem', width: '100%' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)', borderRadius: '6px', padding: '5px 2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#22c55e', lineHeight: 1 }}>{stats?.cashInStock || 0}</span>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#22c55e', textTransform: 'uppercase' }}>In Stock</span>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '6px', padding: '5px 2px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>{stats?.cashOutOfStock || 0}</span>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#ef4444', textTransform: 'uppercase' }}>given to line</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
