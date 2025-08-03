import React,{ useState } from 'react';
import styles from './CashierDashboard.module.css';
import Header from './Header';
import Sidebar from './Sidebar';

// Import views
import CustomerForm from './views/CustomerForm';
import TransactionDetails from './views/TransactionDetails';
import PaymentForm from './views/PaymentForm';




const CashierDashboard = () => {
  const [activeView, setActiveView] = useState('customer'); // default view
    // Function to change view
  const renderContent = () => {
    switch (activeView) {
      case 'customer':
        return <CustomerForm />;
      case 'transaction':
        return <TransactionDetails />;
      case 'payment':
        return <PaymentForm />;
      default:
        return <div>Select an option</div>;
    }
  };

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.main}>
        <Sidebar setActiveView={setActiveView}/>
        <div className={styles.viewArea}> {renderContent()}</div>
       
      </div>
    </div>
  );
};

export default CashierDashboard;
