<template>
  <div class="d-flex justify-center align-center flex-column">
    <v-btn
      block
      color="green"
      variant="tonal"
      class="mb-2"
      @click="showCreatePostDialog = !showCreatePostDialog"
    >
      Create new Post
    </v-btn>

    <v-btn
      block
      color="orange"
      variant="tonal"
      class="mb-2"
      @click="editDialog = !editDialog"
    >
      Edit Post
    </v-btn>

    <v-btn
      block
      color="red"
      variant="tonal"
      class="mb-2"
      @click="showDeleteDialog = !showDeleteDialog"
    >
      Delete Post
    </v-btn>

    <v-dialog
      v-model="showCreatePostDialog"
      width="700px"
    >
      <Entry @cancel="showCreatePostDialog = false"/>
    </v-dialog>

    <v-dialog v-model="editDialog" max-width="700px">
      <v-card>
        <v-card-title>Edit Existing Post</v-card-title>
        <v-card-text>
          <v-select v-model="post_sel" :items="posts" item-title="posts_title" item-value="posts_id"
                    label="Select Post to Edit"
                    variant="outlined"
                    @update:menu="fetchPostAndPopulateEditEntry"
                    required/>

          <div v-if="post_sel != null">
            <v-text-field v-model="editedEntry.posts_title" label="Title" variant="outlined"/>
            <v-textarea v-model="editedEntry.posts_text" label="Body" :counter="150" required variant="outlined"/>
            <v-select v-model="editedEntry.post_author" :items="authors" item-title="author_name"
                      variant="outlined"
                      item-value="author_id" label="Author" required/>
            <v-select v-model="editedEntry.post_category" :items="categories" item-title="category_name"
                      item-value="id" label="Category" variant="outlined" required/>
            <v-file-input accept="image/*" v-model="editedEntry.image" label="Image"
                          variant="outlined"
                          prepend-icon="mdi-camera"
                          required/>
          </div>
        </v-card-text>
        <v-card-actions>
          <div class="d-flex w-100">
            <v-btn color="red" @click="cancelEdit" variant="tonal">Cancel</v-btn>
            <v-btn color="green" @click="saveEditedEntry(post_sel)" variant="tonal" class="flex-grow-1">Save</v-btn>
          </div>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="showDeleteDialog"
      width="700px"
    >
      <v-card title="Delete Post">
        <v-card-text>
          <v-select v-model="post_sel" :items="posts" item-title="posts_title" item-value="posts_id"
                    label="Select Post to Delete"
                    variant="outlined"
                    required/>
        </v-card-text>
        <v-card-actions>
          <div class="d-flex w-100">
            <v-btn color="red" @click="showDeleteDialog = false" variant="tonal">Cancel</v-btn>
            <v-btn color="green" @click="deleteEntry(post_sel)" variant="tonal" class="flex-grow-1">Delete</v-btn>
          </div>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar
      v-model="snackbar.show"
      :timeout="1800"
    >
      {{ snackbar.message }}

      <template v-slot:actions>
        <v-btn
          color="primary"
          variant="text"
          @click="snackbar.show = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script setup>
import Entry from '@/components/Entry.vue'
</script>

<script>
import axios from 'axios'
import {useTheme} from 'vuetify'

export default {
  data() {
    return {
      snackbar: {
        show: false,
        message: ''
      },
      posts: undefined,
      post_sel: null,
      editDialog: false,
      showDeleteDialog: false,
      editedEntry: {
        id: null,
        posts_title: '',
        post_author: null,
        post_category: null,
        posts_text: '',
        image: null,
      },
      showCreatePostDialog: false,
    };
  },
  setup() {
    const theme = useTheme()

    return {
      theme,
      toggleTheme: () => theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
    };
  },
  mounted() {
    axios.get('http://localhost:8055/items/Posts')
      .then(response => {
        this.posts = response.data.data
        console.log(this.posts)
      })
    axios.get('http://localhost:8055/items/Authors')
      .then(response => {
        this.authors = response.data.data
        console.log(this.authors)
      })
    axios.get('http://localhost:8055/items/Category')
      .then(response => {
        this.categories = response.data.data
        console.log(this.categories)
      })
  },
  methods: {
    deleteEntry(post_id) {
      axios.delete(`http://localhost:8055/items/Posts/${post_id}`)
        .then(() => {
          // Remove the deleted entry from the entries array
          this.posts = this.posts.filter(news => news.post_id !== post_id);
          this.snackbar.message = 'Successfully deleted entry';
          this.snackbar.show = true;
          this.showDeleteDialog = false;
          this.post_sel = null;
        })
        .catch(error => {
          console.error('Error deleting entry:', error);
        });
    },
    saveEditedEntry(post_id) {
      console.log(post_id)

      const continueUpload = (img = undefined) => {
        axios.patch(`http://localhost:8055/items/Posts/${post_id}`, {
          posts_title: this.editedEntry.posts_title,
          post_author: this.editedEntry.post_author,
          post_category: this.editedEntry.post_category,
          posts_text: this.editedEntry.posts_text,
          post_img: img,
        })
          .then(response => {
            // Update the entry in the entries array
            const index = this.posts.findIndex(entry => entry.posts_id === this.editedEntry.id);
            if (index !== -1) {
              this.posts.splice(index, 1, response.data);
            }
            this.editDialog = false;
            console.log('Entry edited:', response.data);

            this.snackbar.message = 'Successfully edited entry';
            this.snackbar.show = true;
            this.post_sel = null;
          })
          .catch(error => {
            console.error('Error editing entry:', error);
          });
      }

      if (this.editedEntry.image != null) {
        let getImage = new FormData();
        getImage.append('posts_title', this.editedEntry.image[0].name);
        getImage.append('file', this.editedEntry.image[0]);
        axios.post('http://localhost:8055/files', getImage)
          .then(response => {
            continueUpload(JSON.parse(response.request.response).data.id);
          });
      } else {
        continueUpload();
      }
    },
    cancelEdit() {
      this.editDialog = false;
      // Reset the editedEntry object
      this.editedEntry.id = null;
      this.editedEntry.posts_title = '';
      this.editedEntry.post_author = null;
      this.editedEntry.post_category = null;
      this.editedEntry.posts_text = '';
      this.editedEntry.image = null;
    },
    fetchPostAndPopulateEditEntry() {
      if (this.post_sel == null) return;
      axios.get(`http://localhost:8055/items/Posts/${this.post_sel}`).then((data) => {
        console.log(data)
        this.editedEntry.posts_title = data.data.data.posts_title;
        this.editedEntry.post_author = data.data.data.post_author;
        this.editedEntry.post_category = data.data.data.post_category;
        this.editedEntry.posts_text = data.data.data.posts_text;
      });
    }
  },
};
</script>
