// Modal dengan slot (untuk form)
Vue.component('app-modal', {
  props: ['visible', 'title'],
  template: `
    <div class="modal-mask" v-if="visible" @click.self="close">
      <div class="modal-container">
        <div class="modal-header">
          <span>{{ title }}</span>
          <button @click="close" style="background:none; color:gray;">✖</button>
        </div>
        <div class="modal-body">
          <slot></slot>
        </div>
        <div class="modal-footer">
          <button class="btn-outline" @click="close">Batal</button>
          <button @click="confirm">Simpan</button>
        </div>
      </div>
    </div>
  `,
  methods: {
    confirm() {
      this.$emit('confirm');
    },
    close() {
      this.$emit('close');
    }
  }
});

// Modal untuk konfirmasi hapus (tanpa slot)
Vue.component('delete-modal', {
  props: ['visible', 'title', 'message'],
  template: `
    <div class="modal-mask" v-if="visible" @click.self="close">
      <div class="modal-container">
        <div class="modal-header">
          <span>{{ title }}</span>
          <button @click="close" style="background:none; color:gray;">✖</button>
        </div>
        <div class="modal-body">
          <p>{{ message }}</p>
        </div>
        <div class="modal-footer">
          <button class="btn-outline" @click="close">Batal</button>
          <button @click="confirm">Ya, Hapus</button>
        </div>
      </div>
    </div>
  `,
  methods: {
    confirm() {
      this.$emit('confirm');
    },
    close() {
      this.$emit('close');
    }
  }
});