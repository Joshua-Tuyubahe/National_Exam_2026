/**
 * Stock Out module - issue stock with availability validation
 */
import { useEffect, useState } from 'react';
import {
  getStockOutRecords,
  createStockOut,
  updateStockOut,
  deleteStockOut,
  getItemNames,
} from '../services/stockOutService';

const emptyForm = {
  item_name: '',
  quantity_out: '',
  stockout_date: new Date().toISOString().split('T')[0],
};

function StockOut() {
  const [records, setRecords] = useState([]);
  const [itemNames, setItemNames] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchRecords = async (q = '') => {
    try {
      const response = await getStockOutRecords(q);
      setRecords(response.data);
    } catch (err) {
      setError('Failed to load stock out records');
    } finally {
      setLoading(false);
    }
  };

  const fetchItems = async () => {
    try {
      const response = await getItemNames();
      setItemNames(response.data);
    } catch (err) {
      console.error('Failed to load item names');
    }
  };

  useEffect(() => {
    fetchRecords();
    fetchItems();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const resetForm = () => {
    setFormData({
      ...emptyForm,
      stockout_date: new Date().toISOString().split('T')[0],
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingId) {
        await updateStockOut(editingId, formData);
        setSuccess('Stock out record updated successfully');
      } else {
        await createStockOut(formData);
        setSuccess('Stock out record added successfully');
      }
      resetForm();
      fetchRecords(searchQuery);
      fetchItems();
    } catch (err) {
      const msg = err.response?.data?.message || 'Operation failed';
      setError(msg);
    }
  };

  const handleEdit = (record) => {
    setEditingId(record.stockout_id);
    setFormData({
      item_name: record.item_name,
      quantity_out: record.quantity_out,
      stockout_date: record.stockout_date,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this stock out record?')) return;

    try {
      await deleteStockOut(id);
      setSuccess('Record deleted successfully');
      fetchRecords(searchQuery);
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchRecords(searchQuery);
  };

  return (
    <div className="page-container">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="mb-1">Stock Out</h2>
          <p className="text-muted mb-0">Issue construction materials from store</p>
        </div>
        <button
          className="btn btn-warning"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add Stock Out
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="row g-2 mb-4" onSubmit={handleSearch}>
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search by item name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <button type="submit" className="btn btn-outline-primary w-100">
            <i className="bi bi-search me-1"></i>
            Search
          </button>
        </div>
      </form>

      {showForm && (
        <div className="card table-card mb-4">
          <div className="card-body">
            <h5 className="card-title">{editingId ? 'Edit Stock Out' : 'Add Stock Out'}</h5>
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Item Name *</label>
                <select
                  className="form-select"
                  name="item_name"
                  value={formData.item_name}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select item...</option>
                  {itemNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Quantity Out *</label>
                <input
                  type="number"
                  className="form-control"
                  name="quantity_out"
                  value={formData.quantity_out}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="stockout_date"
                  value={formData.stockout_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-warning me-2">
                  {editingId ? 'Update' : 'Save'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card table-card">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary"></div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Item Name</th>
                    <th>Qty Out</th>
                    <th>Date</th>
                    <th>Recorded By</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">
                        No records found
                      </td>
                    </tr>
                  ) : (
                    records.map((r, index) => (
                      <tr key={r.stockout_id}>
                        <td>{index + 1}</td>
                        <td>{r.item_name}</td>
                        <td>{r.quantity_out}</td>
                        <td>{r.stockout_date}</td>
                        <td>{r.user?.username || '-'}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-primary me-1"
                            onClick={() => handleEdit(r)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(r.stockout_id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StockOut;
