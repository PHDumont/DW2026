<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h3 mb-0">Personalize seu pedido</h1>
    </div>
    <pedido-component :car="carSelecionado" />
  </div>
</template>

<script>
import PedidoComponent from "@/components/PedidoComponent.vue";

export default {
  name: "ConfiguracaoPedidoView",
  components: {
    PedidoComponent,
  },
  data() {
    return {
      carSelecionado: null,
    };
  },
  mounted() {
    const query = this.$route.query;
    if (query.car) {
      const decodeJson = decodeURIComponent(query.car);
      this.carSelecionado = JSON.parse(decodeJson);
    }
  },
};
</script>
