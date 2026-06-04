Vue.component("do-tracking", {
  props: ["trackingData", "paketList", "pengirimanList", "upbjjList"],
  template: "",
  data() {
    return {
      searchQuery: "",
      searchResult: null,
      newDO: {
        nim: "",
        nama: "",
        ekspedisi: "REG",
        paketKode: "",
        tanggalKirim: new Date().toISOString().slice(0, 10),
      },
      selectedPaketDetail: null,
      newProgress: { keterangan: "" },
      showAddForm: false,
    };
  },
  computed: {
    filteredTracking() {
      if (!this.searchQuery || !Array.isArray(this.trackingData)) return null;
      const q = this.searchQuery.toLowerCase();
      return this.trackingData.find(
        (t) =>
          t.noDO.toLowerCase().includes(q) || t.nim.toLowerCase().includes(q),
      );
    },
    nextDO() {
      const trackingList = Array.isArray(this.trackingData)
        ? this.trackingData
        : [];
      const tahun = new Date().getFullYear();
      const lastDO =
        trackingList.length > 0
          ? Math.max(
              ...trackingList.map((t) => parseInt(t.noDO.split("-")[1], 10)),
            )
          : 0;
      const seq = String(lastDO + 1).padStart(3, "0");
      return `DO${tahun}-${seq}`;
    },
    totalHarga() {
      const p = this.paketList.find((pak) => pak.kode === this.newDO.paketKode);
      return p ? p.harga : 0;
    },
  },
  watch: {
    "newDO.paketKode"(newKode) {
      this.selectedPaketDetail = newKode
        ? this.paketList.find((p) => p.kode === newKode)
        : null;
    },
    searchQuery(newVal) {
      if (newVal === "") this.searchResult = null;
    },
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return "-";
      const d = new Date(dateStr);
      return d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    },
    formatRupiah(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(value);
    },
    searchDO() {
      if (this.searchQuery.trim() === "") {
        this.searchResult = null;
        return;
      }
      this.searchResult = this.filteredTracking;
      if (!this.searchResult) alert("Data tidak ditemukan");
    },
    clearSearch() {
      this.searchQuery = "";
      this.searchResult = null;
    },
    viewDetail(doItem) {
      this.searchQuery = doItem.noDO;
      this.searchResult = doItem;
    },
    addDeliveryOrder() {
      if (!this.newDO.nim || !this.newDO.nama || !this.newDO.paketKode) {
        alert("NIM, Nama, dan Paket harus diisi!");
        return;
      }
      const newEntry = {
        noDO: this.nextDO,
        nim: this.newDO.nim,
        nama: this.newDO.nama,
        status: "Dalam Proses",
        ekspedisi:
          this.newDO.ekspedisi === "REG" ? "JNE Regular" : "JNE Express",
        tanggalKirim: this.newDO.tanggalKirim,
        paket: this.newDO.paketKode,
        total: this.totalHarga,
        perjalanan: [],
      };
      this.$emit("add-tracking", newEntry);
      this.newDO = {
        nim: "",
        nama: "",
        ekspedisi: "REG",
        paketKode: "",
        tanggalKirim: new Date().toISOString().slice(0, 10),
      };
      this.selectedPaketDetail = null;
      this.showAddForm = false;
      alert(`Delivery Order ${newEntry.noDO} berhasil ditambahkan!`);
    },
    addProgress() {
      if (!this.searchResult) return;
      if (!this.newProgress.keterangan) {
        alert("Keterangan harus diisi");
        return;
      }
      const now = new Date();
      const waktuStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
      const progress = {
        waktu: waktuStr,
        keterangan: this.newProgress.keterangan,
      };
      this.$emit("add-progress", { noDO: this.searchResult.noDO, progress });
      this.newProgress.keterangan = "";
      alert("Progress berhasil ditambahkan");
    },
    handleKeydown(e) {
      if (e.key === "Enter") this.searchDO();
      if (e.key === "Escape") this.clearSearch();
    },
  },
});
