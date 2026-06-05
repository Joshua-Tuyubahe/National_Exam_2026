/**
 * Stock In module - add, view, edit, delete, search incoming stock
 */
import { useEffect, useState } from 'react';
import {
  getStockInRecords,
  createStockIn,
  updateStockIn,
  deleteStockIn,
} from '../services/stockInService';

const emptyForm = {
  item_name: '',
  description: '',
  quantity_in: '',
  supplier_name: '',
  stockin_date: new Date().toISOString().split('T')[0],
};

function StockIn() {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchRecords = async (q = '') => {
    try {
      const response = await getStockInRecords(q);
      setRecords(response.data);
    } catch (err) {
      setError('Failed to load stock in records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      ...emptyForm,
      stockin_date: new Date().toISOString().split('T')[0],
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
        await updateStockIn(editingId, formData);
        setSuccess('Stock in record updated successfully');
      } else {
        await createStockIn(formData);
        setSuccess('Stock in record added successfully');
      }
      resetForm();
      fetchRecords(searchQuery);
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (record) => {
    setEditingId(record.stockin_id);
    setFormData({
      item_name: record.item_name,
      description: record.description || '',
      quantity_in: record.quantity_in,
      supplier_name: record.supplier_name || '',
      stockin_date: record.stockin_date,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this stock in record?')) return;

    try {
      await deleteStockIn(id);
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
          <h2 className="mb-1">Stock In</h2>
          <p className="text-muted mb-0">Record incoming construction materials</p>
        </div>
        <button
          className="btn btn-success"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add Stock In
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="row g-2 mb-4" onSubmit={handleSearch}>
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Search by item name, supplier, or description..."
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
            <h5 className="card-title">{editingId ? 'Edit Stock In' : 'Add Stock In'}</h5>
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Item Name *</label>
                <input
                  type="text"
                  className="form-control"
                  name="item_name"
                  value={formData.item_name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Quantity In *</label>
                <input
                  type="number"
                  className="form-control"
                  name="quantity_in"
                  value={formData.quantity_in}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="2"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Supplier Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="supplier_name"
                  value={formData.supplier_name}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="stockin_date"
                  value={formData.stockin_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-success me-2">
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
                    <th>Description</th>
                    <th>Qty In</th>
                    <th>Supplier</th>
                    <th>Date</th>
                    <th>Recorded By</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center text-muted">
                        No records found
                      </td>
                    </tr>
                  ) : (
                    records.map((r, index) => (
                      <tr key={r.stockin_id}>
                        <td>{index + 1}</td>
                        <td>{r.item_name}</td>
                        <td>{r.description}</td>
                        <td>{r.quantity_in}</td>
                        <td>{r.supplier_name}</td>
                        <td>{r.stockin_date}</td>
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
                            onClick={() => handleDelete(r.stockin_id)}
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

export default StockIn;
