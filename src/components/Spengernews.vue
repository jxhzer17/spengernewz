<template>
  <v-card width="400" class="mb-8 mx-4 d-flex flex-column" variant="outlined">
    <v-img
      class="align-end text-white"
      height="200"
      :src="`http://localhost:8055/assets/${headerImg}`"
      cover
      style="user-select: none"
    >
      <div style="background: linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.8)); user-select: none">
        <v-card-title style="padding-bottom: 0 !important; margin-bottom: 0 !important">{{ newsTitle }}</v-card-title>
        <v-card-subtitle style="margin-top: -7px; padding-bottom: 10px;">
          {{ categoryName }}
        </v-card-subtitle>
      </div>
    </v-img>
    <v-card-text>
      <div>{{ newsText }}</div>
      <div class="mt-3">HTL Spengergasse</div>
      <div>Wien, 1050</div>
    </v-card-text>
    <v-card-actions>
      <v-btn color="red" variant="tonal" block @click="rickrollDialog = !rickrollDialog">
        Weiterlesen
      </v-btn>
    </v-card-actions>
  </v-card>

  <v-dialog fullscreen v-model="rickrollDialog"       :scrim="false"
            transition="dialog-bottom-transition">
    <v-toolbar
      dark
      color="primary"
      @click="rickrollDialog = false"
    >
      <v-btn
        icon
        dark
        @click="rickrollDialog = false"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>
      <v-toolbar-title>Press to close</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-items>
        <v-btn
          variant="text"
          @click="rickrollDialog = false"
        >
          Close
        </v-btn>
      </v-toolbar-items>
    </v-toolbar>
    <v-card>
      <iframe title="YouTube"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&loop=1&color=white=0"
              height="100%"
              width="100%"
              allow="autoplay"
              allowfullscreen="allowfullscreen" @keydown="rickrollDialog = false"/>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: ['id', 'newsTitle', 'newsText', 'authorImg', 'headerImg', 'url', 'postImage', 'categoryName'],
  data() {
    return {
      showSubtitle: false,
      rickrollDialog: false,
    }
  },
}
</script>
