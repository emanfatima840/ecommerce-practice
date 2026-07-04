import React, { useEffect, useState } from 'react';
import { supabase } from '../config/supabaseClient';

const PracticeTable = () => {
  // WhatsApp Image wala dummy data fallback ke liye
  const backupData = [
    { id: 1, product_name: 'Mouse', price: 25.50, tracking_id: 'TRK001', status: 'received' },
    { id: 2, product_name: 'Keyboard', price: 85.00, tracking_id: 'TRK002', status: 'ongoing' },
    { id: 3, product_name: 'Monitor', price: 250.00, tracking_id: 'TRK003', status: 'received' },
    { id: 4, product_name: 'USB-C Hub', price: 45.00, tracking_id: 'TRK004', status: 'ongoing' },
    { id: 5, product_name: 'Bluetooth Speaker', price: 60.00, tracking_id: 'TRK005', status: 'received' },
  ];

  const [products, setProducts] = useState(backupData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase.from('products').select('*');
        if (error) throw error;
        if (data && data.length > 0) {
          setProducts(data);
        }
      } catch (error) {
        console.log("Supabase empty or not configured. Using image backup data.");
        setProducts(backupData); // DB na chalne par backup data load ho jaye ga
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const styles = {
    container: { padding: '40px', backgroundColor: '#0b0f19', minHeight: '100vh', color: '#f3f4f6', fontFamily: 'sans-serif' },
    headerSection: { marginBottom: '30px', borderBottom: '1px solid #1f2937', paddingBottom: '20px' },
    title: { fontSize: '32px', fontWeight: '700', margin: '0 0 8px 0', color: '#ffffff' },
    tableContainer: { backgroundColor: '#111827', borderRadius: '12px', border: '1px solid #1f2937', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
    th: { backgroundColor: '#1f2937', color: '#9ca3af', padding: '16px 24px', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' },
    td: { padding: '16px 24px', borderBottom: '1px solid #1f2937', fontSize: '14px', color: '#e5e7eb' },
    badge: { padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: '600', display: 'inline-block', textTransform: 'capitalize' },
    received: { color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.15)' },
    ongoing: { color: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.15)' }
  };

  if (loading) return <div style={styles.container}><div style={{color: '#fff'}}>Loading Dashboard...</div></div>;

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <h1 style={styles.title}>Practice</h1>
        <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>E-commerce Management Dashboard</p>
      </div>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>id</th>
              <th style={styles.th}>product_name</th>
              <th style={styles.th}>price</th>
              <th style={styles.th}>tracking_id</th>
              <th style={styles.th}>status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td style={{...styles.td, fontWeight: '600', color: '#38bdf8'}}>{product.id}</td>
                <td style={{...styles.td, color: '#ffffff'}}>{product.product_name}</td>
                <td style={{...styles.td, color: '#10b981'}}>${Number(product.price).toFixed(2)}</td>
                <td style={styles.td}>
                  <span style={{ fontFamily: 'monospace', color: '#9ca3af', backgroundColor: '#1f2937', padding: '2px 6px', borderRadius: '4px' }}>
                    {product.tracking_id}
                  </span>
                </td>
                <td style={styles.td}>
                  <span style={product.status === 'received' ? styles.received : styles.ongoing}>
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PracticeTable;