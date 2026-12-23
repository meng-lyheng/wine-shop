<script setup>
import { computed, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { CheckCircle2, ShieldAlert, ArrowLeft, Wine } from 'lucide-vue-next';
import { products } from '../data/products';
import { readStore, writeStore, nextId } from '../utils/storage';
const route = useRoute();
const router = useRouter();
const product = computed(() =>
  products.find((p) => p.id === Number(route.params.id)),
);
const payment = readStore('ws_demo_payment_method', null);
const completed = ref(false);
function confirmDemo() {
  if (!product.value) return;
  const records = readStore('ws_demo_checkout_records', []);
  records.push({
    id: nextId(records),
    productId: product.value.id,
    productName: product.value.name,
    demoPayment: payment?.label || 'Demo only',
    createdAt: new Date().toISOString(),
    status: 'Simulation complete — no purchase',
  });
  writeStore('ws_demo_checkout_records', records);
  completed.value = true;
}
</script>
<template>
  <main class="min-h-screen bg-[#faf7f4] px-4 py-10">
    <div class="mx-auto max-w-3xl">
      <div class="mb-8 flex items-center justify-between">
        <RouterLink to="/" class="text-xl font-extrabold text-[#35151e]"
          ><div class="flex">
            <Wine :size="25" class="text-[#e8c27a]" /> Wine<span
              class="text-[#9a6b32]"
              >Shop</span
            >
          </div></RouterLink
        ><RouterLink
          to="/payment-method"
          class="text-sm font-semibold text-[#8d1f35]"
          >Change demo preference</RouterLink
        >
      </div>
      <section
        v-if="product"
        class="overflow-hidden rounded-3xl border border-[#eee3dd] bg-white shadow-xl"
      >
        <div class="bg-[#4b101d] px-6 py-7 text-white sm:px-9">
          <p
            class="text-xs font-bold uppercase tracking-[.25em] text-[#e8c27a]"
          >
            Classroom prototype
          </p>
          <h1 class="mt-2 font-serif text-3xl font-bold">
            Checkout flow simulation
          </h1>
          <p class="mt-2 text-sm text-white/70">
            A demonstration of route guards and saved preferences.
          </p>
        </div>
        <div class="grid gap-7 p-6 sm:grid-cols-[1fr_.9fr] sm:p-9">
          <div>
            <p class="eyebrow">SAMPLE CATALOGUE ITEM</p>
            <div class="flex gap-4">
              <img
                :src="product.image"
                :alt="product.name"
                class="h-28 w-24 rounded-xl object-cover"
              />
              <div>
                <h2 class="font-serif text-xl font-bold">{{ product.name }}</h2>
                <p class="mt-1 text-sm text-[#8c7778]">
                  {{ product.category }} · fictional sample
                </p>
                <p class="mt-3 font-bold text-[#8d1f35]">
                  ${{ product.price.toFixed(2) }}
                  <span class="text-xs font-normal text-[#8c7778]"
                    >display value only</span
                  >
                </p>
              </div>
            </div>
            <div class="mt-6 rounded-xl bg-[#f8f5f1] p-4">
              <p class="text-sm font-bold">Demo account</p>
              <p class="mt-1 text-sm text-[#806f70]">
                {{ readStore('ws_current_user', {}).email }}
              </p>
              <p class="mt-3 text-sm font-bold">Selected demo option</p>
              <p class="mt-1 text-sm text-[#806f70]">{{ payment?.label }}</p>
            </div>
          </div>
          <div class="flex flex-col justify-between gap-5">
            <div class="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div class="flex gap-2 text-amber-900">
                <ShieldAlert :size="20" /><b class="text-sm"
                  >No real order or payment</b
                >
              </div>
              <p class="mt-2 text-xs leading-5 text-amber-900/80">
                This screen is strictly a UI simulation. It does not place an
                order, arrange delivery, or process money. Do not enter
                financial information.
              </p>
            </div>
            <div
              v-if="completed"
              class="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
            >
              <CheckCircle2 class="mb-2" /> Demo flow completed. A simulation
              record was saved locally; nothing was purchased.
            </div>
            <button
              v-else
              @click="confirmDemo"
              class="maroon-button w-full !py-3"
            >
              Complete UI Simulation
            </button>
            <RouterLink
              to="/products"
              class="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#8d1f35]"
              ><ArrowLeft :size="16" /> Return to catalogue</RouterLink
            >
          </div>
        </div>
      </section>
      <div v-else class="empty-state">
        Sample item not found.
        <RouterLink to="/products" class="font-bold text-[#8d1f35]"
          >Return to catalogue</RouterLink
        >
      </div>
    </div>
  </main>
</template>
