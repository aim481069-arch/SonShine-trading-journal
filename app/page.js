export default function Home() {
  return (
    <main style={{ background: '#000', color: '#fff', minHeight: '100vh', padding: '40px' }}>
      <h1>Trading Journal</h1>
      <p>Private journal for Forex, Gold, Indices & Crypto</p>

      <div style={{ marginTop: '40px' }}>
        <button style={{ padding: '12px 20px', marginRight: '10px' }}>
          + New Trade
        </button>
        <button style={{ padding: '12px 20px' }}>
          Dashboard
        </button>
      </div>
    </main>
  );
}
