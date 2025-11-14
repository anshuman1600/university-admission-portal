import React from 'react';

function FeeModal({ fees, onClose, universityName }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <h2>{universityName} - Fee Structure</h2>
        
        <table className="fee-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Duration</th>
              <th>Fee Per Year</th>
              <th>Total Fee</th>
            </tr>
          </thead>
          <tbody>
            {fees && fees.map((fee, index) => (
              <tr key={index}>
                <td>{fee.name}</td>
                <td>{fee.duration}</td>
                <td>{fee.feePerYear}</td>
                <td>{fee.totalFee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FeeModal;
