<template>
  <span class="mdi"><span class="mdi-box">&#8203;<svg viewBox="0 0 24 24" aria-hidden="true"><path :d="path" /></svg></span></span>
</template>

<script setup>
defineProps({
  path: { type: String, required: true }
});
</script>

<style>
/* Stesso ingombro del glifo del font icone: un quadrato di 1em sulla linea di
   base, con le metriche verticali di Material Design Icons. */
@font-face {
  font-family: 'mdi-metrics';
  src: local('Arial'), local('Roboto');
  ascent-override: 87.5%;
  descent-override: 12.5%;
  line-gap-override: 0%;
}

.mdi-box {
  display: inline-block;
  width: 1em;
  font-family: 'mdi-metrics';
  font-style: normal;
  font-weight: 400;
  white-space: nowrap;
}

.mdi-box svg {
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
  fill: currentColor;
}
</style>
