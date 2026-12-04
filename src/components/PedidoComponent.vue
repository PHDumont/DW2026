<template>
  <div class="mx-auto" style="max-width: 700px">
    <div class="card">
      <img
        :src="car ? car.foto : '/img/banner.jpeg'"
        class="card-img-top"
        style="height: 200px; object-fit: cover"
      />
      <div class="card-body">
        <h2 class="card-title h4">
          {{ car ? car.nome : "---" }}
        </h2>
        <form>
          <div class="mb-3">
            <label class="form-label fw-bold">Nome Cliente</label>
            <input
              v-model="nomeCliente"
              type="text"
              class="form-control"
              placeholder="Seu Nome"
            />
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Tipo de Motor</label>
            <select v-model="tipoMotorSelecionado" class="form-select">
              <option value="" selected>Selecione</option>
              <option
                v-for="motor in tiposmotor"
                :key="motor.id"
                :value="motor"
              >
                {{ motor.descricao }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Tipo de Câmbio</label>
            <select v-model="tipoCambioSelecionado" class="form-select">
              <option value="" selected>Selecione</option>
              <option
                v-for="cambio in tiposcambio"
                :key="cambio.id"
                :value="cambio"
              >
                {{ cambio.descricao }}
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label fw-bold">Opcionais</label>
            <input
              v-model="opcionais"
              type="text"
              class="form-control"
              placeholder="Ex: bodykit, rodas esportivas, escape esportivo"
            />
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PedidoComponent",
  props: {
    car: { type: Object, default: null },
  },
  data() {
    return {
      tiposmotor: [],
      tiposcambio: [],
      tipoMotorSelecionado: "",
      tipoCambioSelecionado: "",
      nomeCliente: "",
      opcionais: "",
    };
  },
  methods: {
    async getTiposMotor() {
      const response = await fetch("http://localhost:3000/tipos_motor");
      this.tiposmotor = await response.json();
    },
    async getTiposCambio() {
      const response = await fetch("http://localhost:3000/tipos_cambio");
      this.tiposcambio = await response.json();
    },
  },
  mounted() {
    this.getTiposMotor();
    this.getTiposCambio();
  },
};
</script>
