import React from 'react';
import styles from './DetailPanel.module.css';

const DetailPanel = ({ person, onClose }) => {
  if (!person) return null;

  return (
    <div className={styles.detailPanel} role="dialog" aria-labelledby="detail-panel-title">
      <div className={styles.panelHeader}>
        <h2 id="detail-panel-title">{person.name}</h2>
        <button
          onClick={onClose}
          className={styles.closeButton}
          aria-label="Close details panel"
        >
          ×
        </button>
      </div>
      
      <div className={styles.panelContent}>
        <div className={styles.detailRow}>
          <strong>Role:</strong>
          <span>{person.role}</span>
        </div>
        
        <div className={styles.detailRow}>
          <strong>Location:</strong>
          <span>{person.location}</span>
        </div>
        
        <div className={styles.detailRow}>
          <strong>Rate:</strong>
          <span className={styles.rate}>${person.rate}/hr</span>
        </div>
        
        <div className={styles.detailRow}>
          <strong>ID:</strong>
          <span>{person.id}</span>
        </div>
      </div>
    </div>
  );
};

export default DetailPanel;