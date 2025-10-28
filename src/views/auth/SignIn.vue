<template>
  <div class="d-flex justify-center align-center fill-height">
    <v-card variant="text" max-width="500px">
      <div class="text-center">
        <h1 class="mb-2">Login</h1>
      </div>
      <a href="https://www.spengergasse.at/" name="Spengergasse" title="Spengergasse" target="_blank">
        <v-img src="/spengerlogo.webp" contain height="200"/>
      </a>
      <v-card-text>
        <v-form>
          <v-text-field label="Enter your email" v-model="email" name="email" prepend-inner-icon="mdi-email" type="email"
                        class="rounded-0" variant="outlined"/>
          <v-text-field label="Enter your password" name="password" prepend-inner-icon="mdi-lock"
                        :type="showPassword ? 'text' : 'password'"
                        :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                        @click:append-inner="showPassword = !showPassword" class="rounded-0" variant="outlined"/>
          <v-btn color="red" x-large block variant="flat" @click="continueToHome">Login</v-btn>
          <v-card-actions class="text--secondary">
            <v-spacer/>
            No account?
            <router-link :to="{ name: Routes.SIGNUP }" class="pl-1" :style="getPrimaryColorCSS($vuetify)">Sign Up
            </router-link>
          </v-card-actions>
        </v-form>
      </v-card-text>
      <v-card-actions class="ml-6 mr-6 text-center">
        <p>By continuing, you agree to the <a href="https://www.spengergasse.at/?page_id=2029" class="pl-1"
                                              :style="getPrimaryColorCSS($vuetify)">Policy</a> and <a href="#"
                                                                                                      class="pl-1"
                                                                                                      :style="getPrimaryColorCSS($vuetify)">Terms
          of
          Use</a> of HTBLVA Wien 5 Spengergasse</p>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
import {Routes} from "@/router";
import getPrimaryColorCSS from "@/helpers/util";

export default {
  name: 'app-login',
  methods: {
    getPrimaryColorCSS,
    continueToHome() {
      localStorage.setItem("loggedInEmail", this.email)
      window.location.replace('/')
    }
  },
  data() {
    return {
      email: '',
      showPassword: false,
    }
  },
  computed: {
    Routes() {
      return Routes
    }
  },
}
</script>
