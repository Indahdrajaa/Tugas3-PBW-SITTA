// Komponen status badge (template akan diisi dari fetch)
Vue.component('status-badge', {
  props: ['qty', 'safety'],
  template: '', // akan diisi di app.js
  computed: {
    statusType() {
      if (this.qty <= 0) return 'empty';
      if (this.qty < this.safety) return 'low';
      return 'safe';
    },
    statusText() {
      if (this.qty <= 0) return 'Kosong';
      if (this.qty < this.safety) return 'Menipis';
      return 'Aman';
    },
    icon() {
      if (this.qty <= 0) return '⚠️';
      if (this.qty < this.safety) return '⚠️';
      return '✓';
    }
  }
});