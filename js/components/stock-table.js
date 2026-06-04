Vue.component("stock-table", {
  props: ["stokData", "upbjjList", "kategoriList"],
  template: "", // akan diisi app.js
  data() {
    return {
      filterUpbjj: "",
      filterKategori: "",
      filterLowStock: false,
      sortBy: "judul",
      sortOrder: "asc",
      showEditModal: false,
      showCreateModal: false,
      showDeleteModal: false,
      currentEdit: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      },
      deleteTarget: null,
      newItem: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      },
      tooltipContent: "",
    };
  },
  computed: {
    // Data stok yang valid (filter null/undefined)
    validStokData() {
      if (!Array.isArray(this.stokData)) return [];
      return this.stokData.filter(
        (item) => item && typeof item === "object" && item.kode,
      );
    },
    filteredStok() {
      let result = [...this.validStokData]; // gunakan data yang sudah difilter

      if (this.filterUpbjj) {
        result = result.filter((item) => item.upbjj === this.filterUpbjj);
      }
      if (this.filterKategori) {
        result = result.filter((item) => item.kategori === this.filterKategori);
      }
      if (this.filterLowStock) {
        result = result.filter(
          (item) => item.qty < item.safety || item.qty === 0,
        );
      }

      result.sort((a, b) => {
        let valA = a[this.sortBy];
        let valB = b[this.sortBy];
        if (this.sortBy === "harga" || this.sortBy === "qty") {
          valA = Number(valA);
          valB = Number(valB);
        }
        if (valA < valB) return this.sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return this.sortOrder === "asc" ? 1 : -1;
        return 0;
      });
      return result;
    },
    availableKategori() {
      if (!this.filterUpbjj) return this.kategoriList;
      const items = this.validStokData.filter(
        (i) => i.upbjj === this.filterUpbjj,
      );
      return [...new Set(items.map((i) => i.kategori))];
    },
  },
  watch: {
    filterUpbjj(newVal) {
      if (newVal) this.filterKategori = "";
      console.log("Watcher: filter UPBJJ berubah");
    },
    filterLowStock(newVal) {
      console.log("Watcher: filter low stock =", newVal);
    },
  },
  methods: {
    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(value);
    },
    formatUnit(value) {
      return `${value} buah`;
    },
    resetFilters() {
      this.filterUpbjj = "";
      this.filterKategori = "";
      this.filterLowStock = false;
      this.sortBy = "judul";
      this.sortOrder = "asc";
    },
    editItem(item) {
      if (!item || !item.kode) return;
      this.currentEdit = { ...item };
      this.showEditModal = true;
    },
    saveEdit() {
      if (
        !this.currentEdit ||
        !this.currentEdit.kode ||
        !this.currentEdit.judul
      ) {
        alert("Kode dan Judul wajib diisi!");
        return;
      }
      this.$emit("update-stok", this.currentEdit);
      this.showEditModal = false;
    },
    openCreate() {
      this.newItem = {
        kode: "",
        judul: "",
        kategori: this.kategoriList[0] || "",
        upbjj: this.upbjjList[0] || "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
      this.showCreateModal = true;
    },
    saveCreate() {
      if (!this.newItem.kode || !this.newItem.judul) {
        alert("Kode dan Judul wajib diisi!");
        return;
      }
      if (this.validStokData.some((item) => item.kode === this.newItem.kode)) {
        alert("Kode sudah ada. Gunakan kode lain.");
        return;
      }
      this.$emit("create-stok", { ...this.newItem });
      this.showCreateModal = false;
    },
    confirmDelete(item) {
      if (!item || !item.kode) return;
      this.deleteTarget = item;
      this.showDeleteModal = true;
    },
    deleteItem() {
      if (this.deleteTarget && this.deleteTarget.kode) {
        this.$emit("delete-stok", this.deleteTarget.kode);
      }
      this.showDeleteModal = false;
      this.deleteTarget = null;
    },
  },
});
