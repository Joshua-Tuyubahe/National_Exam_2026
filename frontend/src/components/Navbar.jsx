/**
 * Top navigation bar with global search and user menu
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import { searchItems } from '../services/reportService';

function Navbar({ user, onToggleSidebar, sidebarOpen }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      const response = await searchItems(searchQuery.trim());
      setSearchResults(response.data);
      setShowResults(true);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const closeSearch = () => {
    setShowResults(false);
    setSearchResults(null);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top no-print">
      <div className="container-fluid">
        <button
          className="btn btn-dark border-0 me-2 d-lg-none"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <i className={`bi bi-${sidebarOpen ? 'x' : 'list'}`}></i>
        </button>

        <span className="navbar-brand mb-0 h1 d-none d-sm-inline">
          <i className="bi bi-building me-2"></i>
          DAB Enterprise LTD
        </span>

        <form className="d-flex flex-grow-1 mx-3" onSubmit={handleSearch}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search by item, supplier, or date..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn btn-outline-light" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </form>

        <div className="d-flex align-items-center">
          <span className="text-light me-3 d-none d-md-inline">
            <i className="bi bi-person-circle me-1"></i>
            {user?.username}
          </span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-1"></i>
            Logout
          </button>
        </div>
      </div>

      {showResults && searchResults && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
          onClick={closeSearch}
        >
          <div
            className="bg-white m-3 mt-5 p-4 rounded shadow"
            style={{ maxHeight: '80vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Search Results for &quot;{searchQuery}&quot;</h5>
              <button className="btn-close" onClick={closeSearch}></button>
            </div>

            <h6 className="text-primary">Stock In Records</h6>
            {searchResults.stockin?.length > 0 ? (
              <div className="table-responsive mb-4">
                <table className="table table-sm table-striped">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty In</th>
                      <th>Supplier</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.stockin.map((r) => (
                      <tr key={`in-${r.stockin_id}`}>
                        <td>{r.item_name}</td>
                        <td>{r.quantity_in}</td>
                        <td>{r.supplier_name}</td>
                        <td>{r.stockin_date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted">No stock in records found.</p>
            )}

            <h6 className="text-danger">Stock Out Records</h6>
            {searchResults.stockout?.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-sm table-striped">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty Out</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.stockout.map((r) => (
                      <tr key={`out-${r.stockout_id}`}>
                        <td>{r.item_name}</td>
                        <td>{r.quantity_out}</td>
                        <td>{r.stockout_date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted">No stock out records found.</p>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
