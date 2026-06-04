Vue.component("order-form", {
  props: ["paketList", "pengirimanList", "upbjjList"],
  template: "",
  data() {
    return {
      order: {
        nim: "",
        nama: "",
        paketKode: "",
        ekspedisi: "REG",
        upbjj: "",
        tanggalKirim: new Date().toISOString().slice(0, 10),
        jumlah: 1,
        alamat: "",
      },
      selectedPaketDetail: null,
      confirmationMessage: "",
    };
  },
  computed: {
    totalHarga() {
      if (!this.selectedPaketDetail) return 0;
      return this.selectedPaketDetail.harga * Math.max(1, this.order.jumlah);
    },
    isValid() {
      return (
        this.order.nim &&
        this.order.nama &&
        this.order.paketKode &&
        this.order.ekspedisi &&
        this.order.upbjj &&
        this.order.alamat &&
        this.order.jumlah > 0
      );
    },
  },
  watch: {
    "order.paketKode": function (newKode) {
      this.selectedPaketDetail = this.paketList.find(
        (paket) => paket.kode === newKode,
      );
    },
  },
  methods: {
    formatRupiah(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(value);
    },
    generateOrderNumber() {
      const year = new Date().getFullYear();
      const sequence = String(Math.floor(Math.random() * 900) + 100);
      return `ORD${year}-${sequence}`;
    },
    submitOrder() {
      if (!this.isValid) {
        alert("Mohon lengkapi semua bidang pesanan terlebih dahulu.");
        return;
      }

      const orderData = {
        noOrder: this.generateOrderNumber(),
        ...this.order,
        paketDetail: this.selectedPaketDetail,
        total: this.totalHarga,
      };

      this.$emit("create-order", orderData);
      this.confirmationMessage = `Pesanan ${orderData.noOrder} berhasil dibuat.`;
      this.resetForm();
    },
    resetForm() {
      this.order = {
        nim: "",
        nama: "",
        paketKode: "",
        ekspedisi: "REG",
        upbjj: "",
        tanggalKirim: new Date().toISOString().slice(0, 10),
        jumlah: 1,
        alamat: "",
      };
      this.selectedPaketDetail = null;
    },
  },
});
