import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = ({ setActiveView }) => (
  <div className={styles.sidebar}>
    <div className={styles.section}>
      <h3>🛒 Transaction Management</h3>
      <button onClick={() => setActiveView('customer')} className={`${styles.button} ${styles.red}`}>💵 Payments</button>
      <button onClick={() => setActiveView('transaction')} className={styles.button}>📋 Transaction Details</button>
      <button onClick={() => setActiveView('customer')} className={styles.button}> 👤 Customer Details</button>
    </div>
    <div className={styles.section}>
      <h3>📦 Settings</h3>
      <button className={styles.button}>📦Theme</button>
      <button className={styles.button}>ℹ️ logout</button>
    </div>
  </div>
);

export default Sidebar;
