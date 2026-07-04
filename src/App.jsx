import { useEffect, useState } from 'react';
import { supabase } from './config/supabaseClient'; 
function App() { 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backup/Fallback data agar DB khali ho ya token mismatch ho
  const backupData = [
    { id: 1, product_name: 'Wireless Mouse', price: 25.50, tracking_id: 'TRK001', status: 'received' },
    { id: 2, product_name: 'Mechanical Keyboard', price: 85.00, tracking_id: 'TRK002', status: 'ongoing' },
    { id: 3, product_name: 'Gaming Monitor', price: 250.00, tracking_id: 'TRK003', status: 'received' },
    { id: 4, product_name: 'USB-C Hub', price: 45.00, tracking_id: 'TRK004', status: 'ongoing' },
    { id: 5, product_name: 'Bluetooth Speaker', price: 60.00, tracking_id: 'TRK005', status: 'received' },
  ];

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const { data, error } = await supabase.from('products').select('*');
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          setProducts(backupData);
        }
      } catch (error) {
        console.warn("Using backup data:", error.message);
        setProducts(backupData);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Sleek Premium SaaS Styles (No border="1")
  const styles = {
    container: { padding: '40px', backgroundColor: '#0b0f19', minHeight: '100vh', color: '#f3f4f6', fontFamily: 'sans-serif' },
    headerSection: { marginBottom: '30px', borderBottom: '1px solid #1f2937', paddingBottom: '20px' },
    title: { fontSize: '32px', fontWeight: '700', margin: '0 0 8px 0', color: '#ffffff' },
    tableContainer: { backgroundColor: '#111827', borderRadius: '12px', border: '1px solid #1f2937', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)' },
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
        <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>Enterprise Live Database Dashboard</p>
      </div>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Product Name</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>Tracking ID</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td style={{...styles.td, fontWeight: '600', color: '#38bdf8'}}>{item.id}</td>
                <td style={{...styles.td, color: '#ffffff'}}>{item.product_name}</td>
                <td style={{...styles.td, color: '#10b981'}}>${Number(item.price).toFixed(2)}</td>
                <td style={styles.td}>
                  <span style={{ fontFamily: 'monospace', color: '#9ca3af', backgroundColor: '#1f2937', padding: '2px 6px', borderRadius: '4px' }}>
                    {item.tracking_id}
                  </span>
                </td>
                <td style={styles.td}>
                  <span style={item.status?.toLowerCase() === 'received' ? { ...styles.badge, ...styles.received } : { ...styles.badge, ...styles.ongoing } }>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App; 