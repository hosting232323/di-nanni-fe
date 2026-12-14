<template>
  <v-app class="app-background">
    <AppBar />
    <v-main>
      <router-view  />
    </v-main>
    <Footer />
  </v-app>
  <MiodottoreFab />
</template>

<script setup>
import AppBar from './AppBar.vue';
import Footer from './Footer.vue';
import MiodottoreFab from '@/components/MiodottoreFab.vue';
</script>

<style>
.app-background {
	background: #f8d4d9 !important;
}
</style>
