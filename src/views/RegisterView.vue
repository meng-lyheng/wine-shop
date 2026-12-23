<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { UserRound, Mail, LockKeyhole, ShieldCheck, ArrowLeft, Eye, EyeOff } from 'lucide-vue-next'
import AuthBrand from '../components/AuthBrand.vue'
import { readStore, writeStore } from '../utils/storage'
const router = useRouter(); const route = useRoute()
const form = ref({ fullName: '', email: '', password: '', confirmPassword: '' })
const error = ref(''); const showPassword = ref(false); const showConfirmPassword = ref(false); const passwordMatch = computed(() => form.value.password === form.value.confirmPassword)
function submit() {
  error.value = ''
  if (form.value.fullName.trim().length < 2) return error.value = 'Please enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(form.value.email)) return error.value = 'Please enter a valid email address.'
  if (form.value.password.length < 8) return error.value = 'Password must be at least 8 characters.'
  if (!passwordMatch.value) return error.value = 'Passwords do not match.'
  const users = readStore('ws_users', [])
  if (users.some(u => u.email.toLowerCase() === form.value.email.toLowerCase())) return error.value = 'This email is already registered.'
  users.push({ fullName: form.value.fullName.trim(), email: form.value.email.trim(), password: form.value.password })
  writeStore('ws_users', users)
  router.replace({ name: 'login', query: { ...route.query, registered: '1' } })
}
</script>
<template>
  <main class="auth-shell">
    <section class="auth-card">
      <div class="auth-brand"><AuthBrand/><span class="auth-pill"><ShieldCheck :size="14"/> Create your account</span></div>
      <div class="mt-8"><p class="eyebrow">JOIN WINESHOP</p><h1 class="auth-title">Create your account</h1></div>
      <form @submit.prevent="submit" class="mt-6 grid gap-4">
        <label class="form-label">Full name<div class="auth-input-wrap"><UserRound :size="18"/><input v-model.trim="form.fullName" required minlength="2" autocomplete="name" placeholder="Your full name"/></div></label>
        <label class="form-label">Email address<div class="auth-input-wrap"><Mail :size="18"/><input v-model.trim="form.email" type="email" required autocomplete="email" placeholder="you@example.com"/></div></label>
        <label class="form-label">Password<div class="auth-input-wrap"><LockKeyhole :size="18"/><input v-model="form.password" :type="showPassword ? 'text' : 'password'" required minlength="8" autocomplete="new-password" placeholder="At least 8 characters"/><button type="button" class="ml-auto text-[#8d1f35] hover:text-[#4b101d]" :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword"><EyeOff v-if="showPassword" :size="19"/><Eye v-else :size="19"/></button></div></label>
        <label class="form-label">Confirm password<div class="auth-input-wrap"><LockKeyhole :size="18"/><input v-model="form.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'" required autocomplete="new-password" placeholder="Re-enter password"/><button type="button" class="ml-auto text-[#8d1f35] hover:text-[#4b101d]" :aria-label="showConfirmPassword ? 'Hide confirmation' : 'Show confirmation'" @click="showConfirmPassword = !showConfirmPassword"><EyeOff v-if="showConfirmPassword" :size="19"/><Eye v-else :size="19"/></button></div><small v-if="form.confirmPassword && !passwordMatch" class="mt-1 block text-red-700">Passwords do not match.</small></label>
        <p v-if="error" class="form-error">{{ error }}</p>
        <button class="maroon-button w-full !py-3">Create Account <span>→</span></button>
      </form>
      <p class="mt-5 text-center text-sm text-[#806f70]">Already have an account? <RouterLink :to="{ name: 'login', query: route.query }" class="font-bold text-[#8d1f35]">Sign in</RouterLink></p>
      <RouterLink to="/" class="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#8d1f35]"><ArrowLeft :size="14"/> Back to website</RouterLink>
    </section>

  </main>
</template>
