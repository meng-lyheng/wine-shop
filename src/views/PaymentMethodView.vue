<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { CreditCard, Wallet, Banknote, ShieldCheck, Wine } from 'lucide-vue-next'
import AuthBrand from '../components/AuthBrand.vue'
import { writeStore } from '../utils/storage'
const route = useRoute(); const router = useRouter()
const method = ref('demo-wallet'); const error = ref('')
function saveMethod() {
  if (!method.value) { error.value = 'Choose a demo payment option.'; return }
  writeStore('ws_demo_payment_method', { type: method.value, label: method.value === 'demo-wallet' ? 'Demo Wallet (simulation)' : 'Cash Option (simulation)', savedAt: new Date().toISOString() })
  router.replace(typeof route.query.redirect === 'string' ? route.query.redirect : '/')
}
</script>
<template>
  <main class="min-h-screen bg-[#faf7f4] px-4 py-10">
    <div class="mx-auto max-w-2xl">
      <div class="mb-8 flex flex-wrap items-center justify-between gap-4"><AuthBrand/><RouterLink to="/" class="text-sm font-semibold text-[#8d1f35]">Back to website</RouterLink></div>
      <section class="rounded-3xl border border-[#eee3dd] bg-white p-6 shadow-xl sm:p-9">
        <div class="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7eee7] text-[#8d1f35]"><CreditCard :size="27"/></div>
        <p class="eyebrow">DEMO ACCOUNT SETUP</p><h1 class="font-serif text-3xl font-bold text-[#35151e]">Choose a demo payment method</h1>
        <p class="mt-3 text-sm leading-6 text-[#806f70]">This step demonstrates form selection only. No bank, card, wallet credentials or real payment information is requested or processed.</p>
        <form @submit.prevent="saveMethod" class="mt-7 grid gap-3">
          <label class="flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition" :class="method === 'demo-wallet' ? 'border-[#8d1f35] bg-[#fff8f2] ring-2 ring-[#8d1f35]/10' : 'border-[#eee3dd]'"><input v-model="method" type="radio" value="demo-wallet" class="accent-[#8d1f35]"/><span class="grid h-11 w-11 place-items-center rounded-xl bg-[#f2e7dc] text-[#8d1f35]"><Wallet/></span><span class="flex-1"><b class="block text-sm">Demo Wallet</b><small class="text-[#8c7778]">Simulated option · no account details</small></span><span class="rounded-full bg-[#f5ece7] px-2 py-1 text-[10px] font-bold text-[#64192a]">DEMO</span></label>
          <label class="flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition" :class="method === 'cash-demo' ? 'border-[#8d1f35] bg-[#fff8f2] ring-2 ring-[#8d1f35]/10' : 'border-[#eee3dd]'"><input v-model="method" type="radio" value="cash-demo" class="accent-[#8d1f35]"/><span class="grid h-11 w-11 place-items-center rounded-xl bg-[#f2e7dc] text-[#8d1f35]"><Banknote/></span><span class="flex-1"><b class="block text-sm">Cash Option</b><small class="text-[#8c7778]">Simulated selection · no transaction</small></span><span class="rounded-full bg-[#f5ece7] px-2 py-1 text-[10px] font-bold text-[#64192a]">DEMO</span></label>
          <p v-if="error" class="form-error">{{ error }}</p>
          <button class="maroon-button mt-3 w-full !py-3">Save Demo Preference <span>→</span></button>
        </form>
        <div class="mt-6 flex gap-3 rounded-xl bg-[#f8f5f1] p-4 text-xs leading-5 text-[#806f70]"><ShieldCheck class="shrink-0 text-[#8d1f35]" :size="18"/><p>Only the selected demo option is stored in LocalStorage. It is not a payment credential and cannot charge money.</p></div>
      </section>
    </div>
  </main>
</template>
