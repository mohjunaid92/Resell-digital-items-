import React, { useState } from 'react';

// Initial Mock Data for Digital Items
const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Cyberpunk Vector Art Pack',
    category: 'Graphics',
    price: 15.00,
    seller: 'Alex_Design',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60',
    downloads: 12
  },
  {
    id: 2,
    title: 'Premium React SaaS Template',
    category: 'Source Code',
    price: 49.99,
    seller: 'CodeDev99',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60',
    downloads: 5
  },
  {
    id: 3,
    title: 'Lo-Fi Chill Beats Sound Kit',
    category: 'Audio',
    price: 9.50,
    seller: 'SoundWave',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=60',
    downloads: 28
  }
];

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [filter, setFilter] = useState('All');
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Graphics',
    price: '',
    imageURL: ''
  });

  // Calculate quick reseller metrics
  const totalListings = items.length;
  const totalSales = items.reduce((acc, item) => acc + (item.downloads || 0), 0);
  const totalEarnings = items.reduce((acc, item) => acc + ((item.downloads || 0) * item.price), 0);

  // Handle form inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Submit new item for resale
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) return alert('Please fill out all required fields.');

    const newItem = {
      id: Date.now(),
      title: formData.title,
      category: formData.category,
      price: parseFloat(formData.price),
      seller: 'Current_User',
      image: formData.imageURL || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60',
      downloads: 0
    };

    setItems([newItem, ...items]);
    setFormData({ title: '', category: 'Graphics', price: '', imageURL: '' });
  };

  // Simulate a quick buy/download action
  const handleBuyItem = (id) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, downloads: (item.downloads || 0) + 1 };
      }
      return item;
    }));
  };

  const filteredItems = filter === 'All' ? items : items.filter(item => item.category === filter);

  return (
    <div style={styles.container}>
      {/* Navbar Header */}
      <header style={styles.header}>
        <h1 style={styles.logo}>Digi<span style={styles.logoAccent}>Flip</span></h1>
        <p style={styles.subtitle}>Peer-to-Peer Digital Asset Resale</p>
      </header>

      {/* Stats Dashboard Row */}
      <section style={styles.statsRow}>
        <div style={styles.statCard}>
          <h3>Active Listings</h3>
          <p style={styles.statNumber}>{totalListings}</p>
        </div>
        <div style={styles.statCard}>
          <h3>Total Copies Resold</h3>
          <p style={styles.statNumber}>{totalSales}</p>
        </div>
        <div style={styles.statCard}>
          <h3>Gross Marketplace Vol.</h3>
          <p style={{...styles.statNumber, color: '#10B981'}}>${totalEarnings.toFixed(2)}</p>
        </div>
      </section>

      {/* Main Two-Column Content Layout */}
      <div style={styles.mainContent}>
        
        {/* Left Side: Create New Listing Form */}
        <aside style={styles.formSection}>
          <h2 style={styles.sectionTitle}>Resell an Item</h2>
          <form onSubmit={handleFormSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Item Title *</label>
              <input 
                type="text" 
                name="title" 
                value={formData.title} 
                onChange={handleInputChange} 
                placeholder="e.g., Photoshop Cyberpunk Brush Set" 
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Category</label>
              <select name="category" value={formData.category} onChange={handleInputChange} style={styles.select}>
                <option value="Graphics">Graphics & Design</option>
                <option value="Source Code">Source Code & Scripts</option>
                <option value="Audio">Audio & Music</option>
                <option value="E-Books">E-Books & Docs</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Resale Price (USD) *</label>
              <input 
                type="number" 
                step="0.01" 
                name="price" 
                value={formData.price} 
                onChange={handleInputChange} 
                placeholder="0.00" 
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Cover Image URL (Optional)</label>
              <input 
                type="url" 
                name="imageURL" 
                value={formData.imageURL} 
                onChange={handleInputChange} 
                placeholder="https://example.com/image.jpg" 
                style={styles.input}
              />
            </div>

            <button type="submit" style={styles.submitButton}>Launch Listing</button>
          </form>
        </aside>

        {/* Right Side: Marketplace Display & Filter */}
        <main style={styles.marketplaceSection}>
          <div style={styles.marketplaceHeader}>
            <h2 style={styles.sectionTitle}>Live Marketplace</h2>
            <div style={styles.filterBar}>
              {['All', 'Graphics', 'Source Code', 'Audio'].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setFilter(cat)} 
                  style={{
                    ...styles.filterTab, 
                    backgroundColor: filter === cat ? '#4F46E5' : '#E5E7EB',
                    color: filter === cat ? '#FFFFFF' : '#374151'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout of Digital Items */}
          <div style={styles.grid}>
            {filteredItems.map(item => (
              <div key={item.id} style={styles.card}>
                <img src={item.image} alt={item.title} style={styles.cardImage} />
                <div style={styles.cardBody}>
                  <span style={styles.cardBadge}>{item.category}</span>
                  <h3 style={styles.cardTitle}>{item.title}</h3>
                  <p style={styles.cardSeller}>Seller: <strong>{item.seller}</strong></p>
                  
                  <div style={styles.cardFooter}>
                    <span style={styles.cardPrice}>${item.price.toFixed(2)}</span>
                    <button onClick={() => handleBuyItem(item.id)} style={styles.buyButton}>
                      Buy License ({item.downloads})
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

      </div>
    </div>
  );
}

// Simple layout CSS styling module
const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#F9FAFB',
    minHeight: '100vh',
    padding: '20px',
    color: '#1F2937'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  logo: {
    fontSize: '2.5rem',
    fontWeight: '800',
    margin: '0',
    color: '#111827'
  },
  logoAccent: {
    color: '#4F46E5'
  },
  subtitle: {
    margin: '5px 0 0',
    color: '#6B7280'
  },
  statsRow: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: '30px'
  },
  statCard: {
    flex: '1 1 200px',
    backgroundColor: '#FFFFFF',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '1.8rem',
    fontWeight: '700',
    margin: '10px 0 0'
  },
  mainContent: {
    display: 'grid',
    gridTemplateColumns: 'minmax(300px, 1fr) 3fr',
    gap: '30px',
    alignItems: 'start'
  },
  formSection: {
    backgroundColor: '#FFFFFF',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  sectionTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    marginBottom: '20px',
    marginTop: '0'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#4B5563'
  },
  input: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #D1D5DB',
    fontSize: '0.95rem'
  },
  select: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #D1D5DB',
    fontSize: '0.95rem',
    backgroundColor: '#FFFFFF'
  },
  submitButton: {
    backgroundColor: '#4F46E5',
    color: '#FFFFFF',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background-color 0.2s'
  },
  marketplaceSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  marketplaceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px'
  },
  filterBar: {
    display: 'flex',
    gap: '8px'
  },
  filterTab: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '20px',
    fontWeight: '500',
    cursor: 'pointer',
    fontSize: '0.875rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column'
  },
  cardImage: {
    width: '100%',
    height: '160px',
    objectFit: 'cover'
  },
  cardBody: {
    padding: '15px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1
  },
  cardBadge: {
    fontSize: '0.75rem',
    backgroundColor: '#EEF2FF',
    color: '#4F46E5',
    padding: '4px 8px',
    borderRadius: '4px',
    width: 'max-content',
    fontWeight: '600',
    marginBottom: '10px'
  },
  cardTitle: {
    fontSize: '1.05rem',
    margin: '0 0 5px 0',
    fontWeight: '600'
  },
  cardSeller: {
    fontSize: '0.85rem',
    color: '#6B7280',
    margin: '0 0 15px 0'
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto'
  },
  cardPrice: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#111827'
  },
  buyButton: {
    backgroundColor: '#111827',
    color: '#FFFFFF',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    cursor: 'pointer',
    fontWeight: '500'
  }
};
