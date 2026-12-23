<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { LockKeyhole, Mail, ShieldCheck, ArrowLeft, Eye, EyeOff } from 'lucide-vue-next'
import AuthBrand from '../components/AuthBrand.vue'
import { readStore, writeStore } from '../utils/storage'
const router = useRouter(); const route = useRoute()
const form = ref({ email: '', password: '' }); const error = ref(''); const showPassword = ref(false)
function submit() {
  error.value = ''
  const user = readStore('ws_users', []).find(u => u.email.toLowerCase() === form.value.email.trim().toLowerCase() && u.password === form.value.password)
  if (!user) { error.value = 'Email or password is incorrect. Please try again.'; return }
  writeStore('ws_current_user', { fullName: user.fullName, email: user.email })
  router.replace(typeof route.query.redirect === 'string' ? route.query.redirect : '/')
}
</script>
<template>
  <main class="auth-shell">
    <section class="auth-card">
      <div class="auth-brand"><AuthBrand /><span class="auth-pill"><ShieldCheck :size="14"/> Secure demo access</span></div>
      <div class="mt-9"><p class="eyebrow">WELCOME BACK</p><h1 class="auth-title">Sign in to your account</h1></div>
      <p v-if="route.query.registered === '1'" class="form-success mt-5">Account created successfully. Please sign in to continue.</p>
      <form @submit.prevent="submit" class="mt-7 grid gap-5">
        <label class="form-label">Email address<div class="auth-input-wrap"><Mail :size="18"/><input v-model.trim="form.email" type="email" required autocomplete="email" placeholder="you@example.com"/></div></label>
        <label class="form-label">Password<div class="auth-input-wrap"><LockKeyhole :size="18"/><input v-model="form.password" :type="showPassword ? 'text' : 'password'" required autocomplete="current-password" placeholder="Enter your password"/><button type="button" class="ml-auto text-[#8d1f35] hover:text-[#4b101d]" :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword"><EyeOff v-if="showPassword" :size="19"/><Eye v-else :size="19"/></button></div></label>
        <p v-if="error" class="form-error">{{ error }}</p>
        <button class="maroon-button w-full !py-3">Sign In <span>→</span></button>
      </form>
      <p class="mt-6 text-center text-sm text-[#806f70]">New to WineShop? <RouterLink :to="{ name: 'register', query: route.query }" class="font-bold text-[#8d1f35]">Create an account</RouterLink></p>
      <RouterLink to="/" class="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#8d1f35]"><ArrowLeft :size="14"/> Back to website</RouterLink>
    </section>

  </main>
</template>
