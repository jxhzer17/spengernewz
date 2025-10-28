<template>
  <v-app>
    <MainContainer>
      <router-view style="max-width: 120rem; margin: auto; padding: 0"/>
    </MainContainer>
  </v-app>
</template>

<script setup>
import MainContainer from "./layouts/default/MainContainer.vue";
</script>
