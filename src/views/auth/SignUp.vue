<template>
  <div class="d-flex justify-center align-center fill-height">
    <v-card variant="text" max-width="500px">
      <div class="text-center">
        <h1 class="mb-2">Register</h1>
      </div>
      <a href="https://www.spengergasse.at/" name="Spengergasse" title="Spengergasse" target="_blank">
        <v-img src="/spengerlogo.webp" contain height="200"></v-img>
      </a>
      <v-card-text>
        <v-form>
          <v-text-field label="Enter your name" name="name" prepend-inner-icon="mdi-account" type="text"
                        class="rounded-0" variant="outlined"></v-text-field>
          <v-text-field label="Enter your email" name="email" prepend-inner-icon="mdi-email" type="email"
                        class="rounded-0" variant="outlined"></v-text-field>
          <v-text-field label="Enter your password" name="password" prepend-inner-icon="mdi-lock" type="password"
                        class="rounded-0" variant="outlined"></v-text-field>
          <v-text-field label="Re-enter password" name="password" prepend-inner-icon="mdi-lock-outline"
                        type="password" class="rounded-0" variant="outlined"></v-text-field>
          <v-btn color="primary" block variant="flat" @click="$router.push({ name: Routes.SIGNIN })">Register</v-btn>
          <v-card-actions class="text--secondary">
            <v-spacer></v-spacer>
            Already have an account?
            <router-link :style="getPrimaryColorCSS($vuetify)" class="pl-1" :to="{ name: Routes.SIGNIN }">Sign In</router-link>
          </v-card-actions>
        </v-form>
      </v-card-text>
      <v-card-actions class="ml-6 mr-6 text-center">
        <p>By continuing, you agree to<a href="https://www.spengergasse.at/?page_id=2029" class="pl-1"
                                         :style="getPrimaryColorCSS($vuetify)" target="_blank">Policy</a> and <a
          href="#"
          class="pl-1"
          :style="getPrimaryColorCSS($vuetify)"
          target="_blank">Terms
          of Use</a> of HTBLVA Wien 5 Spengergasse</p>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
import {Routes} from "@/router";
import getPrimaryColorCSS from "@/helpers/util";

export default {
  name: "app-register",
  computed: {
    Routes() {
      return Routes
    }
  },
  methods: {getPrimaryColorCSS}
}
</script>
