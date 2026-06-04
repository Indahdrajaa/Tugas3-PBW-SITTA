// Utility untuk mengambil file template
async function loadTemplate(url) {
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(`Gagal load template ${url}: ${response.status}`);
  return await response.text();
}

// Daftar template yang diperlukan
const templateUrls = {
  "status-badge": "./templates/status-badge.html",
  "app-modal": "./templates/app-modal.html",
  "stock-table": "./templates/stock-table.html",
  "do-tracking": "./templates/do-tracking.html",
  "order-form": "./templates/order-form.html",
};

(async () => {
  try {
    // Load semua template secara paralel
    const [statusTpl, modalTpl, stockTpl, doTpl, orderFormTpl] =
      await Promise.all([
        loadTemplate(templateUrls["status-badge"]),
        loadTemplate(templateUrls["app-modal"]),
        loadTemplate(templateUrls["stock-table"]),
        loadTemplate(templateUrls["do-tracking"]),
        loadTemplate(templateUrls["order-form"]),
      ]);

    // Set template ke masing-masing komponen
    // Karena komponen sudah diregistrasi di file terpisah, kita ambil referensi lalu update template
    // Alternatif: override dengan Vue.extend
    const StatusBadge = Vue.options.components["status-badge"];
    if (StatusBadge) StatusBadge.options.template = statusTpl;

    const AppModal = Vue.options.components["app-modal"];
    if (AppModal) AppModal.options.template = modalTpl;

    const StockTable = Vue.options.components["stock-table"];
    if (StockTable) StockTable.options.template = stockTpl;

    const DoTracking = Vue.options.components["do-tracking"];
    if (DoTracking) DoTracking.options.template = doTpl;

    const OrderForm = Vue.options.components["order-form"];
    if (OrderForm) OrderForm.options.template = orderFormTpl;

    // Mount Vue instance setelah template siap
    new Vue({
      el: "#app",
      data: {
        activeTab: "tracking",
        stok: [],
        tracking: [],
        upbjjList: [],
        kategoriList: [],
        paketList: [],
        pengirimanList: [],
        loading: true,
      },
      async mounted() {
        console.log("Memuat data...");
        const data = await APIService.getData();
        if (data && data.stok) {
          // Filter untuk menghilangkan item null/undefined di awal
          this.stok = data.stok.filter((item) => item && item.kode);
          this.tracking = data.tracking || [];
          this.upbjjList = data.upbjjList || [];
          this.kategoriList = data.kategoriList || [];
          this.paketList = data.paket || [];
          this.pengirimanList = data.pengirimanList || [];
          console.log(`Berhasil memuat ${this.stok.length} item stok`);
        } else {
          console.error("Data tidak valid atau kosong");
          this.stok = []; // fallback
        }
        this.loading = false;
      },
      methods: {
        updateStok(item) {
          if (!item || !item.kode) return;
          const idx = this.stok.findIndex((i) => i.kode === item.kode);
          if (idx !== -1) this.stok.splice(idx, 1, item);
        },
        createStok(item) {
          if (!item || !item.kode || !item.judul) {
            alert("Data tidak valid");
            return;
          }
          this.stok.push(item);
        },
        deleteStok(kode) {
          if (!kode) return;
          const idx = this.stok.findIndex((i) => i.kode === kode);
          if (idx !== -1) this.stok.splice(idx, 1);
        },
        addTracking(newDO) {
          this.tracking.push(newDO);
        },
        addProgressToDO(payload) {
          const doItem = this.tracking.find((t) => t.noDO === payload.noDO);
          if (doItem) {
            doItem.perjalanan.push(payload.progress);
          }
        },
      },
    });
  } catch (error) {
    console.error("Gagal menginisialisasi aplikasi:", error);
    document.getElementById("app").innerHTML =
      `<div style="color:red; padding:20px;">Gagal memuat template. Pastikan file template (.html) tersedia di folder /templates/ dan Anda menggunakan Live Server.<br>Detail: ${error.message}</div>`;
  }
})();
