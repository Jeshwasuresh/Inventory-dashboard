import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import InventoryTable from './components/InventoryTable';
import AddItemModal from './components/AddItemModal';
import MoveItemModal from './components/MoveItemModal';
import AmazonTable from './components/AmazonTable';
import AddAmazonModal from './components/AddAmazonModal';
import EditAmazonModal from './components/EditAmazonModal';
import POTable from './components/POTable';
import AddPOModal from './components/AddPOModal';
import EditPOModal from './components/EditPOModal';
import CashTable from './components/CashTable';
import AddCashModal from './components/AddCashModal';
import EditCashModal from './components/EditCashModal';
import { fetchItems, updateItemQuantity, updateItemLocation, addItem, deleteItem, fetchAmazonPurchases, addAmazonPurchase, updateAmazonPurchase, deleteAmazonPurchase, fetchPOPurchases, fetchCashPurchases, addPOPurchase, addCashPurchase, updatePOPurchase, updateCashPurchase, deletePOPurchase, deleteCashPurchase } from './utils/api';
import * as XLSX from 'xlsx';
import './index.css';

function App() {
  const [items, setItems] = useState([]);
  const [amazonPurchases, setAmazonPurchases] = useState([]);
  const [poPurchases, setPoPurchases] = useState([]);
  const [cashPurchases, setCashPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [highlightedItemId, setHighlightedItemId] = useState(null);
  const [movingItem, setMovingItem] = useState(null);
  const [editingAmazonItem, setEditingAmazonItem] = useState(null);
  const [openingBalance, setOpeningBalance] = useState(() => localStorage.getItem('amazon_opening_balance') || '');
  const [poOpeningBalance, setPoOpeningBalance] = useState(() => localStorage.getItem('po_opening_balance') || '');
  const [cashOpeningBalance, setCashOpeningBalance] = useState(() => localStorage.getItem('cash_opening_balance') || '');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    localStorage.setItem('amazon_opening_balance', openingBalance);
  }, [openingBalance]);

  useEffect(() => {
    localStorage.setItem('po_opening_balance', poOpeningBalance);
  }, [poOpeningBalance]);

  useEffect(() => {
    localStorage.setItem('cash_opening_balance', cashOpeningBalance);
  }, [cashOpeningBalance]);

  // Load items on mount
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const [data, amazonData, poData, cashData] = await Promise.all([
        fetchItems(),
        fetchAmazonPurchases(),
        fetchPOPurchases(),
        fetchCashPurchases()
      ]);
      setItems(data);
      setAmazonPurchases(amazonData);
      setPoPurchases(poData);
      setCashPurchases(cashData);
      setError(null);
    } catch (err) {
      console.error('Error fetching items:', err);
      setError('Failed to load inventory data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (id, currentQty, amount) => {
    const newQty = currentQty + amount;
    if (newQty < 0) return; // Prevent negative quantities

    // Optimistic UI Update
    setItems((prevItems) =>
      prevItems.map(item => item.id === id ? { ...item, quantity: newQty } : item)
    );

    try {
      await updateItemQuantity(id, newQty);
    } catch (err) {
      console.error('Failed to update quantity', err);
      // Revert if API fails
      setItems((prevItems) =>
        prevItems.map(item => item.id === id ? { ...item, quantity: currentQty } : item)
      );
      setError('Failed to update quantity');
    }
  };

  const handleAddItem = async (itemData) => {
    const newItem = await addItem(itemData);
    // Pessimistic insertion (append returned item to state)
    setItems((prevItems) => [...prevItems, newItem]);
  };

  const handleMoveItem = async (id, locationData) => {
    // Optimistic UI Update
    setItems((prevItems) =>
      prevItems.map(item => item.id === id ? { ...item, ...locationData } : item)
    );

    try {
      await updateItemLocation(id, locationData);
    } catch (err) {
      console.error('Failed to move item', err);
      // Let it refresh on error
      loadItems();
      setError('Failed to update item location');
    }
  };

  const handleAddAmazonPurchase = async (formData) => {
    await addAmazonPurchase(formData);
    // Reload items to get latest amazon data
    loadItems();
  };

  const handleEditAmazonSubmit = async (id, formData) => {
    await updateAmazonPurchase(id, formData);
    loadItems();
    setEditingAmazonItem(null);
  };

  const handleDeleteAmazonPurchase = async (id) => {
    const pwd = window.prompt("Enter password to delete Amazon purchase:");
    if (pwd !== "1234") {
      alert("Incorrect password!");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;

    try {
      await deleteAmazonPurchase(id);
      loadItems();
    } catch (err) {
      console.error(err);
      setError('Failed to delete purchase');
    }
  };

  const handleAddPOPurchase = async (formData) => {
    await addPOPurchase(formData);
    loadItems();
  };

  const handleEditPOSubmit = async (id, formData) => {
    await updatePOPurchase(id, formData);
    loadItems();
    setEditingAmazonItem(null);
  };

  const handleDeletePOPurchase = async (id) => {
    const pwd = window.prompt("Enter password to delete PO purchase:");
    if (pwd !== "1234") { alert("Incorrect password!"); return; }
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;
    try { await deletePOPurchase(id); loadItems(); }
    catch (err) { console.error(err); setError('Failed to delete purchase'); }
  };

  const handleAddCashPurchase = async (formData) => {
    await addCashPurchase(formData);
    loadItems();
  };

  const handleEditCashSubmit = async (id, formData) => {
    await updateCashPurchase(id, formData);
    loadItems();
    setEditingAmazonItem(null);
  };

  const handleDeleteCashPurchase = async (id) => {
    const pwd = window.prompt("Enter password to delete Cash purchase:");
    if (pwd !== "1234") { alert("Incorrect password!"); return; }
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;
    try { await deleteCashPurchase(id); loadItems(); }
    catch (err) { console.error(err); setError('Failed to delete purchase'); }
  };

  const handleDeleteItem = async (id) => {
    const pwd = window.prompt("Enter password to delete item:");
    if (pwd !== "1234") {
      alert("Incorrect password!");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    // Optimistic UI Update
    const originalItems = [...items];
    setItems((prevItems) => prevItems.filter(item => item.id !== id));

    try {
      await deleteItem(id);
    } catch (err) {
      console.error('Failed to delete item', err);
      // Revert if API fails
      setItems(originalItems);
      setError('Failed to delete item');
    }
  };

  // Compute Stats
  const stats = useMemo(() => {
    const s = {
      totalItems: items.length,
      outOfStock: 0,
      lowStock: 0,
      table1: 0,
      table2: 0,
      table3: 0,
      table4: 0,
      table5: 0,
      amazon: 0
    };

    items.forEach(item => {
      if (item.quantity === 0) s.outOfStock++;
      else if (item.quantity === 1) s.lowStock++;

      if (item.table_name === 'Table-01') s.table1++;
      if (item.table_name === 'Table-02') s.table2++;
      if (item.table_name === 'Table-03') s.table3++;
      if (item.table_name === 'Table-04') s.table4++;
      if (item.table_name === 'Table-05') s.table5++;
    });

    s.amazon = amazonPurchases.length;
    s.po = poPurchases.length;
    s.cash = cashPurchases.length;

    s.amazonInStock = amazonPurchases.filter(p => (p.current_quantity || 0) > 0).length;
    s.poInStock = poPurchases.filter(p => (p.current_quantity || 0) > 0).length;
    s.cashInStock = cashPurchases.filter(p => (p.current_quantity || 0) > 0).length;

    s.amazonOutOfStock = amazonPurchases.filter(p => (p.current_quantity || 0) === 0).length;
    s.poOutOfStock = poPurchases.filter(p => (p.current_quantity || 0) === 0).length;
    s.cashOutOfStock = cashPurchases.filter(p => (p.current_quantity || 0) === 0).length;

    return s;
  }, [items, amazonPurchases, poPurchases, cashPurchases]);

  const amazonRemainingBalance = useMemo(() => {
    let balance = parseFloat(openingBalance) || 0;
    amazonPurchases.forEach(item => {
      balance -= (parseFloat(item.value) || 0);
    });
    return balance;
  }, [openingBalance, amazonPurchases]);

  // Filter items based on selected table and row
  const displayedItems = useMemo(() => {
    let result = items;
    if (selectedTable) {
      result = result.filter(item => item.table_name === selectedTable);
    }
    if (selectedRow) {
      result = result.filter(item => item.row_name === selectedRow);
    }
    return result;
  }, [items, selectedTable, selectedRow]);

  const handleSearchSelect = (item) => {
    if (item.table_name && item.table_name !== selectedTable) {
      setSelectedTable(item.table_name);
    }
    if (item.row_name !== selectedRow) {
      setSelectedRow(item.row_name || null);
    }
    setHighlightedItemId(item.id);
    setTimeout(() => setHighlightedItemId(null), 2000);
  };

  const handleExportExcel = () => {
    const dataToExport = displayedItems.map(item => ({
      'Item No': item.item_no || item.id,
      'Item Name': item.item_name,
      'Category': (item.item_name.includes("Cable") || item.item_name.includes("Adapter")) ? "Accessories" : ((item.item_name.includes("Sensor") || item.item_name.includes("Module")) ? "Sensors" : "Equipment"),
      'Location (Table)': item.table_name,
      'Quantity': item.quantity,
      'Status': item.quantity === 0 ? 'Out of Stock' : (item.quantity === 1 ? 'Low Stock' : 'In Stock')
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Inventory');

    XLSX.writeFile(workbook, 'Inventory_List.xlsx');
  };

  const handleExportPurchaseExcel = async () => {
    try {
      const ExcelJS = (await import('exceljs')).default;
      const { saveAs } = await import('file-saver');

      let currentBalance = 0;
      let activeItems = [];
      let registerName = '';

      if (selectedTable === 'Amazon') {
        currentBalance = parseFloat(openingBalance) || 0;
        activeItems = amazonPurchases;
        registerName = 'Amazon Material Register';
      } else if (selectedTable === 'PO') {
        currentBalance = parseFloat(poOpeningBalance) || 0;
        activeItems = poPurchases;
        registerName = 'PO Material Register';
      } else if (selectedTable === 'Cash') {
        currentBalance = parseFloat(cashOpeningBalance) || 0;
        activeItems = cashPurchases;
        registerName = 'Cash Purchase Register';
      }

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet(registerName);

      let columns = [];
      if (selectedTable === 'Amazon') {
        columns = [
          { header: 'S.NO', key: 'sno', width: 6 },
          { header: 'INVOICE NO', key: 'invoice_no', width: 15 },
          { header: 'IMAGE', key: 'image_1', width: 15 },
          { header: 'DATE OF RECEIPT', key: 'date_of_receipt', width: 18 },
          { header: 'IMAGE', key: 'image_2', width: 15 },
          { header: 'SERVICE CONNECT APPROVAL NO', key: 'service_connect_approval_no', width: 30 },
          { header: 'IMAGE', key: 'image_3', width: 15 },
          { header: 'ITEM DESCRIPTION', key: 'item_description', width: 30 },
          { header: 'AVAILABLE QUANTITY', key: 'available_quantity', width: 20 },
          { header: 'TOTAL QUANTITY', key: 'total_quantity', width: 20 },
          { header: 'PROJECT NAME', key: 'project_name', width: 15 },
          { header: 'IMAGE', key: 'image_4', width: 15 },
          { header: 'DEPT', key: 'dept', width: 15 },
          { header: 'VALUE', key: 'value', width: 12 },
          { header: 'GST', key: 'gst', width: 10 },
          { header: 'TOTAL VALUE', key: 'total_value', width: 15 },
          { header: 'RECEIVED BY', key: 'received_by', width: 18 },
          { header: 'SECURITY CHECK', key: 'security_check', width: 18 },
          { header: 'REMARKS', key: 'remarks', width: 25 },
          { header: 'BALANCE AFTER PURCHASE', key: 'balance', width: 25 }
        ];
      } else if (selectedTable === 'PO') {
        columns = [
          { header: 'S.NO', key: 'sno', width: 6 },
          { header: 'PO NO & date', key: 'po_no_date', width: 20 },
          { header: 'IMAGE', key: 'image_1', width: 15 },
          { header: 'DATE OF RECEIPT', key: 'date_of_receipt', width: 18 },
          { header: 'IMAGE', key: 'image_2', width: 15 },
          { header: 'ITEM DESCRIPTION', key: 'item_description', width: 30 },
          { header: 'AVAILABLE QUANTITY', key: 'available_quantity', width: 20 },
          { header: 'TOTAL QUANTITY', key: 'total_quantity', width: 20 },
          { header: 'PROJECT NAME', key: 'project_name', width: 15 },
          { header: 'IMAGE', key: 'image_3', width: 15 },
          { header: 'DEPT', key: 'dept', width: 15 },
          { header: 'VALUE', key: 'value', width: 12 },
          { header: 'GST', key: 'gst', width: 10 },
          { header: 'TOTAL VALUE', key: 'total_value', width: 15 },
          { header: 'INVOICE image', key: 'image_4', width: 15 },
          { header: 'RECEIVED BY', key: 'received_by', width: 18 },
          { header: 'SECURITY CHECK', key: 'security_check', width: 18 },
          { header: 'REMARKS', key: 'remarks', width: 25 }
        ];
      } else if (selectedTable === 'Cash') {
        columns = [
          { header: 'S.NO', key: 'sno', width: 6 },
          { header: 'DATE', key: 'date', width: 15 },
          { header: 'APPROVAL STATE', key: 'approval_state', width: 15 },
          { header: 'INVOICE NO', key: 'invoice_no', width: 15 },
          { header: 'IMAGE', key: 'image_1', width: 15 },
          { header: 'DATE OF RECEIPT', key: 'date_of_receipt', width: 18 },
          { header: 'IMAGE', key: 'image_2', width: 15 },
          { header: 'ITEM DESCRIPTION', key: 'item_description', width: 30 },
          { header: 'AVAILABLE QUANTITY', key: 'available_quantity', width: 20 },
          { header: 'TOTAL QUANTITY', key: 'total_quantity', width: 20 },
          { header: 'PROJECT NAME', key: 'project_name', width: 15 },
          { header: 'IMAGE', key: 'image_3', width: 15 },
          { header: 'DEPT', key: 'dept', width: 15 },
          { header: 'VALUE', key: 'value', width: 12 },
          { header: 'GST', key: 'gst', width: 10 },
          { header: 'TOTAL VALUE', key: 'total_value', width: 15 },
          { header: 'RECEIVED BY', key: 'received_by', width: 18 },
          { header: 'SECURITY CHECK', key: 'security_check', width: 18 },
          { header: 'REMARKS', key: 'remarks', width: 25 }
        ];
      }

      worksheet.columns = columns;
      worksheet.getRow(1).font = { bold: true };

      for (let index = 0; index < activeItems.length; index++) {
        const item = activeItems[index];
        const rowValue = parseFloat(item.value) || 0;
        currentBalance -= rowValue;

        let rowData = {};
        if (selectedTable === 'Amazon') {
          rowData = {
            sno: index + 1, invoice_no: item.invoice_no, image_1: item.image_1 ? 'Attached' : '',
            date_of_receipt: item.date_of_receipt, image_2: item.image_2 ? 'Attached' : '',
            service_connect_approval_no: item.service_connect_approval_no, image_3: item.image_3 ? 'Attached' : '',
            item_description: item.item_description, available_quantity: item.current_quantity ?? 0, total_quantity: item.total_quantity ?? 0, project_name: item.project_name, image_4: item.image_4 ? 'Attached' : '',
            dept: item.dept, value: item.value, gst: item.gst, total_value: item.total_value,
            received_by: item.received_by, security_check: item.security_check, remarks: item.remarks,
            balance: currentBalance.toFixed(2)
          };
        } else if (selectedTable === 'PO') {
          rowData = {
            sno: index + 1, po_no_date: item.po_no_date, image_1: item.image_1 ? 'Attached' : '',
            date_of_receipt: item.date_of_receipt, image_2: item.image_2 ? 'Attached' : '',
            item_description: item.item_description, available_quantity: item.current_quantity ?? 0, total_quantity: item.total_quantity ?? 0, project_name: item.project_name, image_3: item.image_3 ? 'Attached' : '',
            dept: item.dept, value: item.value, gst: item.gst, total_value: item.total_value,
            image_4: item.image_4 ? 'Attached' : '', received_by: item.received_by, security_check: item.security_check, remarks: item.remarks
          };
        } else if (selectedTable === 'Cash') {
          rowData = {
            sno: index + 1, date: item.date, approval_state: item.approval_state, invoice_no: item.invoice_no,
            image_1: item.image_1 ? 'Attached' : '', date_of_receipt: item.date_of_receipt, image_2: item.image_2 ? 'Attached' : '',
            item_description: item.item_description, available_quantity: item.current_quantity ?? 0, total_quantity: item.total_quantity ?? 0, project_name: item.project_name, image_3: item.image_3 ? 'Attached' : '',
            dept: item.dept, value: item.value, gst: item.gst, total_value: item.total_value,
            received_by: item.received_by, security_check: item.security_check, remarks: item.remarks
          };
        }

        const row = worksheet.addRow(rowData);
        row.height = 55;
        const rowIndex = index + 2;

        const loadAndAddImage = async (field, colIndex) => {
          if (item[field]) {
            const ext = item[field].split('.').pop().toLowerCase();
            if (['png', 'jpg', 'jpeg'].includes(ext)) {
              try {
                const response = await fetch(`http://localhost:3000${item[field]}`);
                if (response.ok) {
                  const buffer = await response.arrayBuffer();
                  const imageId = workbook.addImage({
                    buffer: buffer,
                    extension: ext === 'jpg' ? 'jpeg' : ext,
                  });
                  worksheet.addImage(imageId, {
                    tl: { col: colIndex, row: rowIndex - 1 },
                    ext: { width: 50, height: 50 }
                  });
                  row.getCell(colIndex + 1).value = '';
                }
              } catch (e) {
                console.error(`Failed to load ${field}:`, e);
              }
            } else {
              row.getCell(colIndex + 1).value = { text: 'View File', hyperlink: `http://localhost:3000${item[field]}` };
              row.getCell(colIndex + 1).font = { color: { argb: 'FF0000FF' }, underline: true };
            }
          }
        };

        if (selectedTable === 'Amazon') {
          await loadAndAddImage('image_1', 2);
          await loadAndAddImage('image_2', 4);
          await loadAndAddImage('image_3', 6);
          await loadAndAddImage('image_4', 9);
        } else if (selectedTable === 'PO') {
          await loadAndAddImage('image_1', 2);
          await loadAndAddImage('image_2', 4);
          await loadAndAddImage('image_3', 7);
          await loadAndAddImage('image_4', 12);
        } else if (selectedTable === 'Cash') {
          await loadAndAddImage('image_1', 4);
          await loadAndAddImage('image_2', 6);
          await loadAndAddImage('image_3', 9);
        }
      }

      worksheet.eachRow({ includeEmpty: false }, (row) => {
        row.eachCell({ includeEmpty: false }, (cell) => {
          cell.alignment = { vertical: 'middle', horizontal: 'left' };
        });
      });

      const buffer = await workbook.xlsx.writeBuffer();
      saveAs(new Blob([buffer]), `${registerName.replace(/ /g, '_')}.xlsx`);
    } catch (error) {
      console.error('Error generating Excel:', error);
      alert('Failed to generate Excel file with images.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-dark)' }}>
        <div className="glass-panel" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', color: '#818cf8', marginBottom: '0.5rem' }}>Inventory Setup</h2>
            <p style={{ color: 'var(--text-muted)' }}>Enter password to access dashboard</p>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (e.target.password.value === '1234') {
              setIsAuthenticated(true);
            } else {
              alert('Incorrect password!');
            }
          }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <input
                type="password"
                name="password"
                placeholder="Password"
                autoFocus
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-main)',
                  outline: 'none',
                  fontSize: '1rem'
                }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem', justifyContent: 'center', fontSize: '1rem' }}>
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header
        stats={stats}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        SearchBarComponent={<SearchBar onSelect={handleSearchSelect} />}
        selectedTable={selectedTable}
        onSelectTable={(table) => { setSelectedTable(table); setSelectedRow(null); }}
      />

      <div className="container">
        {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}

        <div className="glass-panel animate-fade-in" style={{ padding: '0 0 1rem 0' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              Loading inventory list...
            </div>
          ) : (
            <>
              {['Amazon', 'PO', 'Cash'].includes(selectedTable) ? (
                <>
                  <div className="table-toolbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                      <h2 style={{ fontSize: '1.2rem', margin: 0 }}>
                        {selectedTable === 'Amazon' ? 'Amazon Material List' : selectedTable === 'PO' ? 'PO Material List' : 'Cash Purchase List'}
                      </h2>
                    </div>

                    {selectedTable === 'Amazon' && (
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                          <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Opening Balance:</label>
                          <input
                            type="number"
                            value={openingBalance}
                            onChange={(e) => setOpeningBalance(e.target.value)}
                            placeholder="0.00"
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--text-main)',
                              fontWeight: 600,
                              width: '120px',
                              outline: 'none',
                              textAlign: 'right'
                            }}
                          />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.8rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                          <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Remaining Balance:</label>
                          <span style={{ color: 'var(--success)', fontWeight: 600, width: '120px', textAlign: 'right', display: 'inline-block' }}>
                            {amazonRemainingBalance.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}

                    <button className="btn btn-secondary" onClick={handleExportPurchaseExcel} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                      Export Excel
                    </button>
                  </div>
                  {selectedTable === 'Amazon' && (
                    <AmazonTable
                      items={amazonPurchases}
                      onDeleteItem={handleDeleteAmazonPurchase}
                      onEditItem={setEditingAmazonItem}
                      openingBalance={openingBalance}
                      onQuantityUpdated={(id, qty) => setAmazonPurchases(prev => prev.map(p => p.id === id ? { ...p, current_quantity: qty } : p))}
                    />
                  )}
                  {selectedTable === 'PO' && (
                    <POTable
                      items={poPurchases}
                      onDeleteItem={handleDeletePOPurchase}
                      onEditItem={setEditingAmazonItem}
                      onQuantityUpdated={(id, qty) => setPoPurchases(prev => prev.map(p => p.id === id ? { ...p, current_quantity: qty } : p))}
                    />
                  )}
                  {selectedTable === 'Cash' && (
                    <CashTable
                      items={cashPurchases}
                      onDeleteItem={handleDeleteCashPurchase}
                      onEditItem={setEditingAmazonItem}
                      onQuantityUpdated={(id, qty) => setCashPurchases(prev => prev.map(p => p.id === id ? { ...p, current_quantity: qty } : p))}
                    />
                  )}
                </>
              ) : (
                <>
                  {/* Toolbar above table */}
                  <div className="table-toolbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                      <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Inventory List</h2>
                    </div>
                    <button className="btn btn-secondary" onClick={handleExportExcel} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                      Export Excel
                    </button>
                  </div>

                  {selectedTable && !['Amazon', 'PO', 'Cash'].includes(selectedTable) && (
                    <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '1rem', background: 'rgba(255,255,255,0.01)' }}>
                      <button
                        className={`btn ${!selectedRow ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setSelectedRow(null)}
                        style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                      >
                        All Rows
                      </button>
                      <button
                        className={`btn ${selectedRow === 'Row 1' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setSelectedRow('Row 1')}
                        style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                      >
                        Row 1
                      </button>
                      <button
                        className={`btn ${selectedRow === 'Row 2' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setSelectedRow('Row 2')}
                        style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                      >
                        Row 2
                      </button>
                      <button
                        className={`btn ${selectedRow === 'Row 3' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setSelectedRow('Row 3')}
                        style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                      >
                        Row 3
                      </button>
                    </div>
                  )}

                  <InventoryTable
                    items={displayedItems}
                    onUpdateQuantity={handleUpdateQuantity}
                    onDeleteItem={handleDeleteItem}
                    onMoveItem={setMovingItem}
                    highlightedItemId={highlightedItemId}
                  />
                </>
              )}
            </>
          )}
        </div>
      </div>

      {isAddModalOpen && selectedTable === 'Amazon' ? (
        <AddAmazonModal onClose={() => setIsAddModalOpen(false)} onAdd={handleAddAmazonPurchase} />
      ) : isAddModalOpen && selectedTable === 'PO' ? (
        <AddPOModal onClose={() => setIsAddModalOpen(false)} onAdd={handleAddPOPurchase} />
      ) : isAddModalOpen && selectedTable === 'Cash' ? (
        <AddCashModal onClose={() => setIsAddModalOpen(false)} onAdd={handleAddCashPurchase} />
      ) : isAddModalOpen ? (
        <AddItemModal
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddItem}
        />
      ) : null}

      {movingItem && (
        <MoveItemModal
          item={movingItem}
          onClose={() => setMovingItem(null)}
          onMove={handleMoveItem}
        />
      )}

      {editingAmazonItem && selectedTable === 'Amazon' && (
        <EditAmazonModal item={editingAmazonItem} onClose={() => setEditingAmazonItem(null)} onEdit={(formData) => handleEditAmazonSubmit(editingAmazonItem.id, formData)} />
      )}
      {editingAmazonItem && selectedTable === 'PO' && (
        <EditPOModal item={editingAmazonItem} onClose={() => setEditingAmazonItem(null)} onEdit={(formData) => handleEditPOSubmit(editingAmazonItem.id, formData)} />
      )}
      {editingAmazonItem && selectedTable === 'Cash' && (
        <EditCashModal item={editingAmazonItem} onClose={() => setEditingAmazonItem(null)} onEdit={(formData) => handleEditCashSubmit(editingAmazonItem.id, formData)} />
      )}
    </>
  );
}

export default App;
