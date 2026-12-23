<script setup>
import { ref } from 'vue';
import { MapPin, Mail, Phone, Send } from 'lucide-vue-next';
import PageHeading from '../components/PageHeading.vue';
import { readStore, writeStore, nextId } from '../utils/storage';
const blank = () => ({ name: '', email: '', subject: '', message: '' });
const form = ref(blank());
const error = ref('');
const submitted = ref(false);
function submitForm() {
  error.value = '';
  submitted.value = false;
  if (form.value.name.trim().length < 2)
    return (error.value = 'Please enter your name.');
  if (!/^\S+@\S+\.\S+$/.test(form.value.email))
    return (error.value = 'Please enter a valid email.');
  if (!form.value.subject.trim()) return (error.value = 'Subject is required.');
  if (form.value.message.trim().length < 5)
    return (error.value = 'Message must contain at least 5 characters.');
  const messages = readStore('ws_contact_messages', []);
  messages.push({
    ...form.value,
    id: nextId(messages),
    createdAt: new Date().toISOString(),
  });
  writeStore('ws_contact_messages', messages);
  form.value = blank();
  submitted.value = true;
}
</script>
<template>
  <section class="section-wrap">
    <PageHeading
      title="Contact Us"
      description=""
    />
    <div
      class="grid gap-8 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10"
    >
      <div class="rounded-2xl bg-[#4b101d] p-7 text-white">
        <h2 class="font-serif text-3xl font-bold">Get in touch</h2>
        <p class="mt-3 leading-7 text-white/70">
          Use the demonstration details below to see how contact information can
          be presented.
        </p>
        <div class="mt-8 space-y-5 text-sm">
          <p class="flex items-center gap-3">
            <MapPin class="text-[#e8c27a]" />123 Sample Street, Phnom Penh,
            Cambodia
          </p>
          <p class="flex items-center gap-3">
            <Phone class="text-[#e8c27a]" />+855 12 345 678
          </p>
          <p class="flex items-center gap-3">
            <Mail class="text-[#e8c27a]" />info@wineshop.demo
          </p>
        </div>
      </div>
      <form @submit.prevent="submitForm" class="space-y-4">
        <label class="form-label"
          >Name<input
            v-model.trim="form.name"
            required
            minlength="2"
            class="form-input"
            placeholder="Your name" /></label
        ><label class="form-label"
          >Email<input
            v-model.trim="form.email"
            type="email"
            required
            class="form-input"
            placeholder="name@example.com" /></label
        ><label class="form-label"
          >Topic<input
            v-model.trim="form.subject"
            required
            class="form-input"
            placeholder="Message Topic" /></label
        ><label class="form-label"
          >Message<textarea
            v-model.trim="form.message"
            required
            minlength="5"
            rows="5"
            class="form-input resize-y"
            placeholder="Write a message..."
          ></textarea>
        </label>
        <p v-if="error" class="form-error">{{ error }}</p>
        <p v-if="submitted" role="status" class="form-success">
          Message saved successfully in this browser. It was not sent to a
          server.
        </p>
        <button class="maroon-button"><Send :size="16" />Send Message</button>
      </form>
    </div>
  </section>
</template>
