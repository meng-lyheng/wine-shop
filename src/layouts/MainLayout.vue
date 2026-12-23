<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';
import {
  Menu,
  X,
  Search,
  UserCircle,
  Wine,
  LogOut,
  LogIn,
  Crown,
} from 'lucide-vue-next';
import { readStore, readUserProfile } from '../utils/storage';

const menuOpen = ref(false);
const logoutConfirmOpen = ref(false);
const searchText = ref('');
const router = useRouter();
const currentUser = ref(readStore('ws_current_user', null));
const profilePhoto = ref(readUserProfile(currentUser.value)?.photo || '');
const profilePhotoPosition = ref(
  readUserProfile(currentUser.value)?.photoPosition || { x: 50, y: 50 },
);
function syncProfilePhoto() {
  currentUser.value = readStore('ws_current_user', null);
  const profile = readUserProfile(currentUser.value);
  profilePhoto.value = profile?.photo || '';
  profilePhotoPosition.value = profile?.photoPosition || { x: 50, y: 50 };
}
onMounted(() =>
  window.addEventListener('ws-profile-updated', syncProfilePhoto),
);
onBeforeUnmount(() =>
  window.removeEventListener('ws-profile-updated', syncProfilePhoto),
);

function logout() {
  logoutConfirmOpen.value = true;
  menuOpen.value = false;
}

function confirmLogout() {
  localStorage.removeItem('ws_current_user');
  currentUser.value = null;
  logoutConfirmOpen.value = false;
  router.replace({ name: 'login' });
}

function submitSearch() {
  router.push({ name: 'search', query: { q: searchText.value.trim() } });
  menuOpen.value = false;
}
const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Categories', to: '/categories' },
  { label: 'Featured', to: '/featured' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Contact', to: '/contact' },
  { label: 'Feedback', to: '/feedback' },
];
</script>

<template>
  <div class="min-h-screen bg-[#faf7f4] text-[#291b1d]">
    <header
      class="sticky top-0 z-50 border-b border-white/10 bg-[#4b101d] text-white shadow-lg"
    >
      <div
        class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8"
      >
        <RouterLink
          to="/"
          class="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight"
        >
          <Wine :size="25" class="text-[#e8c27a]" />
          <span>Wine<span class="text-[#e8c27a]">Shop</span></span>
        </RouterLink>

        <nav class="hidden items-center gap-5 lg:flex">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="nav-link"
            exact-active-class="nav-active"
            ><span class="text-[16px]">{{ link.label }}</span></RouterLink
          >
        </nav>

        <div class="hidden items-center gap-3 md:flex">
          <form
            @submit.prevent="submitSearch"
            class="flex items-center overflow-hidden rounded-full border border-white/20 bg-white/10"
          >
            <input
              v-model="searchText"
              aria-label="Search products"
              placeholder="Search catalogue..."
              class="w-36 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/60"
            />
            <button class="px-3 text-[#f0ce8c]" aria-label="Submit search">
              <Search :size="17" />
            </button>
          </form>
          <!-- === user icon -->
          <template v-if="currentUser">
            <RouterLink
              to="/profile"
              aria-label="Profile"
              class="flex items-center gap-2 rounded-full px-2 py-1 text-xs hover:bg-white/10"
              ><span
                class="grid h-[30px] w-[30px] shrink-0 place-items-center overflow-hidden rounded-full border border-white/30 bg-white/10"
                ><img
                  v-if="profilePhoto"
                  :src="profilePhoto"
                  alt=""
                  class="h-full w-full object-cover"
                  :style="{
                    transform: `translate(${(profilePhotoPosition.x ?? 0) * 15 * ((profilePhotoPosition.zoom ?? 1) - 1)}px, ${(profilePhotoPosition.y ?? 0) * 15 * ((profilePhotoPosition.zoom ?? 1) - 1)}px) scale(${profilePhotoPosition.zoom ?? 1})`,
                  }" /><UserCircle v-else :size="25" /></span
              ><span class="max-w-28 truncate text-[16px]">{{
                currentUser.fullName
              }}</span></RouterLink
            >
            <button
              type="button"
              @click="logout"
              class="flex items-center gap-1 rounded-full border border-white/20 px-3 py-2 text-xs text-[#f0ce8c] hover:bg-white/10 hover:text-white"
            >
              <LogOut :size="15" /> Logout
            </button>
          </template>

          <template v-else>
            <RouterLink
              to="/login"
              class="flex items-center gap-1 text-xs text-[#f0ce8c] hover:text-white"
              ><LogIn :size="16" /> Login</RouterLink
            >
            <RouterLink
              to="/register"
              class="rounded-full bg-[#e8c27a] px-3 py-2 text-xs font-bold text-[#4b101d] hover:bg-white"
              >Register</RouterLink
            >
          </template>
        </div>

        <button
          class="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          @click="menuOpen = !menuOpen"
          aria-label="Toggle menu"
        >
          <X v-if="menuOpen" :size="23" /><Menu v-else :size="23" />
        </button>
      </div>

      <div v-if="menuOpen" class="border-t border-white/10 px-4 py-4 lg:hidden">
        <form
          @submit.prevent="submitSearch"
          class="mb-3 flex rounded-lg bg-white px-3"
        >
          <input
            v-model="searchText"
            placeholder="Search catalogue..."
            class="min-w-0 flex-1 py-2 text-sm text-gray-900 outline-none"
          />
          <button class="text-[#7b1e31]"><Search :size="18" /></button>
        </form>
        <nav class="grid grid-cols-2 gap-2">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            @click="menuOpen = false"
            class="rounded-lg px-3 py-2 text-sm text-white hover:bg-white/10"
            exact-active-class="nav-active"
            >{{ link.label }}</RouterLink
          >
          <template v-if="currentUser">
            <RouterLink
              to="/profile"
              @click="menuOpen = false"
              class="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
              >My Profile</RouterLink
            >
            <button
              type="button"
              @click="logout"
              class="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#f0ce8c] hover:bg-white/10"
            >
              <LogOut :size="16" /> Logout
            </button>
          </template>
          <template v-else>
            <RouterLink
              to="/login"
              @click="menuOpen = false"
              class="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
              >Login</RouterLink
            >
            <RouterLink
              to="/register"
              @click="menuOpen = false"
              class="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
              >Register</RouterLink
            >
          </template>
          <RouterLink
            to="/feedback"
            @click="menuOpen = false"
            class="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
            >Feedback</RouterLink
          >
        </nav>
      </div>
    </header>

    <main class="min-h-[70vh]">
      <RouterView />
    </main>

    <div
      v-if="logoutConfirmOpen"
      class="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-dialog-title"
      @click.self="logoutConfirmOpen = false"
      @keydown.esc="logoutConfirmOpen = false"
      tabindex="0"
    >
      <div class="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <h2
          id="logout-dialog-title"
          class="font-serif text-xl font-bold text-[#291b1d]"
        >
          Log out?
        </h2>
        <p class="mt-2 text-sm text-[#6b5557]">
          Are you sure you want to log out?
        </p>
        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            class="rounded-xl border border-[#eadbd5] px-4 py-2 text-sm font-semibold text-[#6b1a2a] hover:bg-[#faf7f4]"
            @click="logoutConfirmOpen = false"
          >
            Cancel
          </button>
          <button
            type="button"
            class="rounded-xl bg-[#6b1a2a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4b101d]"
            @click="confirmLogout"
          >
            OK
          </button>
        </div>
      </div>
    </div>

    <footer class="mt-16 bg-[#2d1018] text-white">
      <div
        class="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 lg:px-8"
      >
        <div>
          <div class="mb-3 flex items-center gap-2 text-xl font-bold">
            <Wine class="text-[#e8c27a]" /> WineShop
          </div>
          <p class="max-w-sm text-sm leading-6 text-white/65">
            For Nubb students only!
          </p>
          <p class="max-w-sm text-sm leading-6 text-white/65 konkhmer-sleokchher-regular">
            ពិសារដោយការទទួលខុសត្រូវ!
          </p>
        </div>
        <div>
          <h3 class="mb-3 font-semibold text-[#e8c27a]">Quick links</h3>
          <div class="grid grid-cols-2 gap-2 text-sm text-white/70">
            <RouterLink to="/about" class="hover:text-white">About</RouterLink>
            <RouterLink to="/products" class="hover:text-white"
              >Products</RouterLink
            >
            <RouterLink to="/categories" class="hover:text-white"
              >Categories</RouterLink
            >
            <RouterLink to="/contact" class="hover:text-white"
              >Contact</RouterLink
            >
            <RouterLink to="/feedback" class="hover:text-white"
              >Feedback</RouterLink
            >
            <RouterLink to="/register" class="hover:text-white"
              >Register</RouterLink
            >
          </div>
        </div>
        <div>
          <h3 class="mb-3 font-semibold text-[#e8c27a]">Developer Name</h3>
          <ul class="list-disc">
            <li>Lyheng</li>
            <li>Sokun</li>
            <li>Both</li>
            <li>Dom</li>
            <li>Tola</li>
          </ul>
        </div>
      </div>
      <div
        class="flex justify-center items-center border-t border-white/10 py-4 text-center text-xs text-white/50"
      >
        © 2026 WineShop ·
        <span class=" flex justify-center items-center text-[#e8c27a] font-bold text-[16px] konkhmer-sleokchher-regular"
          >កូននាគស្លាបហង្ស Team <Crown class="mx-2 inline"
        /></span>
      </div>
    </footer>
  </div>
</template>
