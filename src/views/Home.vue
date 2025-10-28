<template>
  <v-container fluid>
    <v-row justify="space-evenly">
      <Spengernews v-for="n in filteredNews" :key="n.posts_id" :id="n.posts_id" :newsTitle="n.posts_title"
                   :newsText="n.posts_text" :headerImg="n.post_img" :category-name="categories[n.post_category]"
                   url="post_url"/>
    </v-row>
  </v-container>
</template>

<script setup>
import Spengernews from '@/components/Spengernews.vue'
</script>

<script>
import axios from 'axios'

//Options API
export default {
  data() {
    return {
      categoryFilter: null,
      categories: {},
      news: [],
      search: '',
    }
  },
  mounted() {
    axios.get('http://localhost:8055/items/Posts')
      .then(response => {
        this.news = response.data.data
        console.log(response.data.data)
      })

    axios.get('http://localhost:8055/items/Category/').then((res) => {
      res.data.data.forEach((c) => {
        this.categories[c.id] = c.category_name;
      })
    })

    this.emitter.on('search', (search) => {
      console.log(search)
      this.search = search;
    })

    this.emitter.on('category-filter-change', (categoryId) => {
      if (categoryId === -1) this.categoryFilter = null;
      else this.categoryFilter = categoryId
    })
  },
  computed: {
    filteredNews() {
      let posts = this.news
      console.log(this.categoryFilter)
      if (this.categoryFilter) posts = posts.filter((n) => n.post_category === this.categoryFilter)

      if (this.search) {
        const input = this.search.toLowerCase().trim();
        return posts.filter(post => {
          return post.posts_title.trim().toLowerCase().includes(input) || post.posts_text.trim().toLowerCase().includes(input);
        })
      }
      return posts;
    }
  },
}
</script>
