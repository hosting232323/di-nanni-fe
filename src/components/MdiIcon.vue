<template>
  <span class="mdi"><span class="mdi-box"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="path" /></svg></span></span>
</template>

<script setup>
defineProps({
  path: { type: String, required: true }
});
</script>

<style>
/* Stesso ingombro del glifo del font icone: un quadrato di 1em sulla linea di base. */
.mdi-box {
  display: inline-block;
  width: 1em;
}

.mdi-box svg {
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
  fill: currentColor;
}
</style>
