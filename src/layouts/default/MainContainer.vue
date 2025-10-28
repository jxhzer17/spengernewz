<template>
  <div style="height: 100%">
    <v-navigation-drawer
      v-model="drawer"
      temporary
      app
      style="user-select: none"
    >
      <v-list-item
        nav
      >
        <v-list-item-title class="ml-5">
          <span v-if="loggedInEmail != null">{{ loggedInEmail }}</span>
          <span v-else>Spengernews</span>
        </v-list-item-title>
        <template #append>
          <v-btn
            v-if="!permDrawer"
            icon="mdi-chevron-left"
            variant="text"
            @click.stop="drawer = !drawer"
          />
        </template>
      </v-list-item>

      <v-divider/>

      <v-list nav>
        <v-list-item
          v-for="item in menuItems.filter((it) => !it.divide)"
          :key="item.title"
          link
          @click.stop="item.to === undefined ? item?.click() : tryRouteTo(item.to)"
        >
          <template #prepend>
            <v-icon :icon="item.icon"/>
          </template>

          <v-list-item>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list-item>
      </v-list>

      <template #append>
        <v-divider/>
        <v-list nav>
          <v-list-item
            v-for="item in menuItems.filter((it) => it.divide)"
            :key="item.title"
            link
            @click.stop="item.to == null ? clickItemAsync(item) : tryRouteTo(item.to)"
          >
            <template #prepend>
              <v-icon :icon="item.icon"/>
            </template>

            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </template>
    </v-navigation-drawer>

    <v-app-bar
      color="red"
      class="pl-3"
      style="user-select: none"
    >
      <div v-if="!permDrawer">
        <v-app-bar-nav-icon class="mr-1" @click="drawer = true"/>
      </div>

      <v-toolbar-title v-if="size.width < 600"/>
      <v-toolbar-title v-else-if="$route.name == null || size.width < 1000">
        Spengernews
      </v-toolbar-title>
      <v-toolbar-title v-else>Spengernews -
        {{ $route.name.split(' ').map((n) => n.charAt(0).toUpperCase() + n.substring(1)).join(' ') }}
      </v-toolbar-title>

      <v-spacer></v-spacer>
      <div v-if="$route.name === Routes.HOME" class="d-flex mx-2 align-center">
        <v-text-field variant="outlined" density="compact" class="mr-2 search-width" label="Search"
                      prepend-inner-icon="mdi-magnify"
                      @change="searchChange"
                      v-model="search"
                      ref="searchField"
                      clearable
                      hide-details/>

        <v-menu>
          <template v-slot:activator="{ props }">
            <v-btn
              icon
              variant="text"
              v-bind="props"
            >
              <v-icon right>{{ activeCategoryFiler === -1 ? 'mdi-filter-outline' : 'mdi-filter' }}</v-icon>
            </v-btn>
          </template>
          <v-list density="compact">
            <v-list-item
              active-color="primary"
              ripple
              v-for="(category, id) in categories"
              :key="id"
              :prepend-icon="category.icon"
              :active="activeCategoryFiler === parseInt(id)"
              @click="activeCategoryFiler = parseInt(id); emitter.emit('category-filter-change', parseInt(id))"
            >
              <v-list-item-title>{{ category.name }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
      <v-btn icon="mdi-theme-light-dark" class="mr-2" @click="setTheme"/>
    </v-app-bar>

    <div class="container-size">
      <slot/>
    </div>
  </div>
</template>

<script setup>
import {useRoute, useRouter} from 'vue-router';
import {onMounted, ref} from 'vue';
import {Routes} from "@/router";
import useEmitter from "@/composables/useEmitter";
import {useTheme} from "vuetify";
import axios from "axios";

const baseMenuItems = [
  {
    title: 'Home',
    icon: 'mdi-home-city',
    to: {name: Routes.HOME}
  },
  {
    title: 'Post Manager',
    icon: 'mdi-post-outline',
    to: {name: Routes.POST_MANAGER}
  },
];

const route = useRoute();
const router = useRouter();
const emitter = useEmitter();
const theme = useTheme();
const search = ref('');
const searchField = ref(null);

const menuItems = [];
const drawer = ref(false);
const permDrawer = ref(false);
const categories = ref({
  '-1': {
    name: 'Filter Löschen',
    icon: 'mdi-delete'
  }
})
const activeCategoryFiler = ref(-1)
const size = ref({
  width: window.innerWidth,
  height: window.innerHeight,
})
const loggedInEmail = ref('')

onMounted(() => {
  loggedInEmail.value = localStorage.getItem('loggedInEmail');
  window.addEventListener('resize', (e) => {
    size.value.width = window.innerWidth;
    size.value.height = window.innerHeight;
  })

  menuItems.push(...baseMenuItems);
  menuItems.push({
    title: 'Log in',
    icon: 'mdi-login-variant',
    to: {name: Routes.SIGNIN},
    divide: true,
  });

  theme.global.name.value = localStorage.getItem("appliedTheme") ?? "light"

  axios.get('http://localhost:8055/items/Category/').then((res) => {
    res.data.data.forEach((c) => {
      categories.value[c.id] = {
        name: c.category_name,
        icon: c.icon,
      };
    })
  })
});

let lastTimeCTRLPressed = 0
window.addEventListener('keydown', (e) => {
  if (e.keyCode === 17) {
    lastTimeCTRLPressed = Date.now()
    e.preventDefault()
  } else if (e.keyCode === 75 && lastTimeCTRLPressed > Date.now() - 3 * 1000) {
    e.preventDefault()
    searchField.value?.focus()
    console.log('ctrl k')
  }
})

function tryRouteTo(loc) {
  const matchedLoc = router.resolve(loc);
  if (route.name === matchedLoc.name || route.path === matchedLoc.path) {
    drawer.value = false;
    return;
  }
  console.log(route.name);
  router.push(loc);
}

function searchChange() {
  emitter.emit('search', search)
}

async function clickItemAsync(item) {
  if (item.click) await item.click();
}

function setTheme() {
  theme.global.name.value = theme.global.name.value === 'light' ? 'dark' : 'light'
  localStorage.setItem("appliedTheme", theme.global.name.value)
}
</script>

<style scoped>
.container-size {
  margin: 6rem 3rem 0;
}

.search-width {
  width: 20rem;
  transition: all 250ms ease-in-out;
}

@media only screen and (max-width: 600px) {
  .container-size {
    margin: 6rem 0.2rem 0;
  }

  .search-width {
    width: 15rem;
  }
}

@media only screen and (max-width: 450px) {
  .container-size {
    margin: 6rem 0 0;
  }

  .search-width {
    width: 10rem;
  }
}
</style>
