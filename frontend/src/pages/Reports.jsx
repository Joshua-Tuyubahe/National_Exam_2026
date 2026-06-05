/**
 * Reports module - daily stock status with print and PDF export
 */
import { useEffect, useState, useRef } from 'react';
import { getDailyStockStatus } from '../services/reportService';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function Reports() {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const reportRef = useRef(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await getDailyStockStatus();
        setReport(response.data);
      } catch (error) {
        console.error('Failed to load report:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const today = new Date().toLocaleDateString();

    doc.setFontSize(16);
    doc.text('DAB Enterprise LTD', 14, 20);
    doc.setFontSize(12);
    doc.text('Daily Stock Status Report', 14, 28);
    doc.text(`Date: ${today}`, 14, 35);
    doc.text('Location: Kigali, Rwanda', 14, 42);

    autoTable(doc, {
      startY: 50,
      head: [['Item Name', 'Total Received', 'Total Issued', 'Remaining Stock']],
      body: report.map((row) => [
        row.item_name,
        row.total_received,
        row.total_issued,
        row.remaining_stock,
      ]),
      theme: 'striped',
      headStyles: { fillColor: [26, 82, 118] },
    });

    doc.save(`daily-stock-report-${today.replace(/\//g, '-')}.pdf`);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="page-container" ref={reportRef}>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2 no-print">
        <div>
          <h2 className="mb-1">Daily Stock Status Report</h2>
          <p className="text-muted mb-0">
            Remaining Stock = Total Received - Total Issued
          </p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary" onClick={handlePrint}>
            <i className="bi bi-printer me-1"></i>
            Print Report
          </button>
          <button className="btn btn-danger" onClick={handleExportPDF}>
            <i className="bi bi-file-earmark-pdf me-1"></i>
            Export to PDF
          </button>
        </div>
      </div>

      <div className="card table-card">
        <div className="card-body">
          <div className="text-center mb-4 d-none d-print-block">
            <h3>DAB Enterprise LTD</h3>
            <p className="mb-0">Daily Stock Status Report</p>
            <small>{new Date().toLocaleDateString()} | Kigali, Rwanda</small>
          </div>

          <div className="table-responsive">
            <table className="table table-bordered table-striped align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Item Name</th>
                  <th>Total Quantity Received</th>
                  <th>Total Quantity Issued</th>
                  <th>Remaining Quantity</th>
                </tr>
              </thead>
              <tbody>
                {report.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No stock data available
                    </td>
                  </tr>
                ) : (
                  report.map((row, index) => (
                    <tr key={row.item_name}>
                      <td>{index + 1}</td>
                      <td>{row.item_name}</td>
                      <td>{row.total_received}</td>
                      <td>{row.total_issued}</td>
                      <td>
                        <span
                          className={`badge ${
                            row.remaining_stock <= 0
                              ? 'bg-danger'
                              : row.remaining_stock < 50
                                ? 'bg-warning text-dark'
                                : 'bg-success'
                          }`}
                        >
                          {row.remaining_stock}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
