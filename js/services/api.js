const APIService = {
  async getData() {
    try {
      const response = await fetch('./data/dataBahanAjar.json');
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const data = await response.json();
      
      // Transform data tracking dari format { "DO2025-xxx": {...} } menjadi array of objects
      if (data.tracking && Array.isArray(data.tracking)) {
        const transformed = [];
        data.tracking.forEach(item => {
          for (const [noDO, detail] of Object.entries(item)) {
            transformed.push({ noDO, ...detail });
          }
        });
        data.tracking = transformed;
      } else {
        data.tracking = [];
      }
      
      return data;
    } catch (error) {
      console.error('Gagal memuat data:', error);
      alert('Gagal memuat data. Pastikan file JSON tersedia dan Anda menggunakan Live Server.');
      return null;
    }
  }
};