<script setup>
import { ref, onMounted } from 'vue';
import { UserRound, Mail, Phone, MapPin, Pencil, Camera, Trash2, X } from 'lucide-vue-next';
import PageHeading from '../components/PageHeading.vue';
import { readStore, readUserProfile, writeUserProfile } from '../utils/storage';
const editing = ref(false);
const saved = ref(false);
const photoInput = ref(null);
const photoViewerOpen = ref(false);
const cropPhoto = ref('');
const cropX = ref(0);
const cropY = ref(0);
const cropZoom = ref(1.5);
const cropDrag = ref(null);
const user = ref({
  name: 'Demo Customer',
  email: 'customer@example.com',
  phone: '',
  gender: '',
  dob: '',
  address: '',
});
onMounted(() => {
  const current = readStore('ws_current_user', null);
  if (current) {
    user.value.name = current.fullName || user.value.name;
    user.value.email = current.email || user.value.email;
  }
  const profile = readUserProfile(current);
  if (profile) user.value = { ...user.value, ...profile };
});
function save() {
  if (
    user.value.name.trim().length < 2 ||
    !/^\S+@\S+\.\S+$/.test(user.value.email) ||
    (user.value.phone && !/^[0-9+\-() ]{8,20}$/.test(user.value.phone))
  )
    return;
  saved.value = false;
  writeUserProfile(readStore('ws_current_user', null), user.value);
  editing.value = false;
  saved.value = true;
}
function choosePhoto(event) {
  const file = event.target.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    cropPhoto.value = reader.result;
    cropX.value = 0;
    cropY.value = 0;
    cropZoom.value = 1.5;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}
function startCropDrag(event) {
  const box = event.currentTarget.getBoundingClientRect();
  cropDrag.value = { id: event.pointerId, x: event.clientX, y: event.clientY, cropX: cropX.value, cropY: cropY.value, width: box.width, height: box.height };
  event.currentTarget.setPointerCapture(event.pointerId);
}
function moveCrop(event) {
  const drag = cropDrag.value;
  if (!drag || drag.id !== event.pointerId) return;
  const limitX = drag.width * (cropZoom.value - 1) / 2;
  const limitY = drag.height * (cropZoom.value - 1) / 2;
  cropX.value = Math.max(-limitX, Math.min(limitX, drag.cropX + event.clientX - drag.x));
  cropY.value = Math.max(-limitY, Math.min(limitY, drag.cropY + event.clientY - drag.y));
}
function endCropDrag() { cropDrag.value = null; }
function updateCropZoom(event) {
  cropZoom.value = Number(event.target.value);
  const limit = 128 * (cropZoom.value - 1);
  cropX.value = Math.max(-limit, Math.min(limit, cropX.value));
  cropY.value = Math.max(-limit, Math.min(limit, cropY.value));
}
function photoStyle(position, frameSize) {
  const zoom = position?.zoom ?? 1;
  const limit = frameSize * (zoom - 1) / 2;
  return { transform: `translate(${(position?.x ?? 0) * limit}px, ${(position?.y ?? 0) * limit}px) scale(${zoom})` };
}
function saveCrop() {
  user.value.photo = cropPhoto.value;
  const limit = 128 * (cropZoom.value - 1) || 1;
  user.value.photoPosition = { x: cropX.value / limit, y: cropY.value / limit, zoom: cropZoom.value };
  writeUserProfile(readStore('ws_current_user', null), user.value);
  window.dispatchEvent(new Event('ws-profile-updated'));
  cropPhoto.value = '';
}
function removePhoto() {
  user.value.photo = '';
  writeUserProfile(readStore('ws_current_user', null), user.value);
  window.dispatchEvent(new Event('ws-profile-updated'));
}
</script>
<template>
  <section class="section-wrap">
    <PageHeading
      title="My Profile"
      description=""
    />
    <div
      class="mx-auto grid max-w-5xl gap-7 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-[.8fr_1.5fr] md:p-9"
    >
      <div
        class="flex flex-col items-center justify-center rounded-2xl bg-[#f5ece7] p-8 text-center"
      >
        <div
          class="grid h-28 w-28 place-items-center overflow-hidden rounded-full bg-[#4b101d] text-[#e8c27a]"
        >
          <button v-if="user.photo" type="button" class="h-full w-full cursor-zoom-in" aria-label="View full profile photo" @click="photoViewerOpen = true">
            <img :src="user.photo" alt="Profile photo" class="block h-full w-full object-cover" :style="photoStyle(user.photoPosition, 112)" />
          </button>
          <UserRound v-else :size="58" />
        </div>
        <h2 class="mt-4 font-serif text-2xl font-bold">{{ user.name }}</h2>
        <p class="text-sm text-[#8c7778]">{{ user.email }}</p>
        <button
          @click="
            editing = !editing;
            saved = false;
          "
          class="maroon-button mt-5"
        >
          <Pencil :size="15" />{{ editing ? 'Cancel edit' : 'Edit profile' }}
        </button>
        <input ref="photoInput" type="file" accept="image/*" class="sr-only" @change="choosePhoto" />
        <div class="mt-5 grid w-full max-w-xs gap-2">
          <button type="button" class="flex items-center justify-center gap-2 rounded-xl bg-[#6b1a2a] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4b101d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b1a2a]" @click="photoInput?.click()">
            <Camera :size="17" />{{ user.photo ? 'Change profile photo' : 'Add profile photo' }}
          </button>
          <button v-if="user.photo" type="button" class="flex items-center justify-center gap-2 rounded-xl border border-[#eadbd5] px-4 py-2.5 text-sm font-medium text-[#6b1a2a] transition hover:border-[#6b1a2a] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b1a2a]" @click="removePhoto">
            <Trash2 :size="16" />Remove photo
          </button>
          <p class="text-xs text-[#8c7778]">Choose an image from your device. It will appear in the menu too.</p>
        </div>
      </div>
      <div>
        <div class="mb-5 flex items-center justify-between">
          <h2 class="font-serif text-2xl font-bold">Profile Information</h2>
          <span class="text-xs text-[#9b6a4c]">DEMO ACCOUNT</span>
        </div>
        <div v-if="!editing" class="space-y-5">
          <p class="profile-row">
            <UserRound /><span
              ><small>Full name</small><b>{{ user.name }}</b></span
            >
          </p>
          <p class="profile-row">
            <Mail /><span
              ><small>Email</small><b>{{ user.email }}</b></span
            >
          </p>
          <p class="profile-row">
            <Phone /><span
              ><small>Phone</small
              ><b>{{ user.phone || 'Not provided' }}</b></span
            >
          </p>
          <p class="profile-row">
            <span class="text-xs">♀</span
            ><span
              ><small>Gender</small
              ><b>{{ user.gender || 'Not provided' }}</b></span
            >
          </p>
          <p class="profile-row">
            <span class="text-xs">DOB</span
            ><span
              ><small>Date of birth</small
              ><b>{{ user.dob || 'Not provided' }}</b></span
            >
          </p>
          <p class="profile-row">
            <MapPin /><span
              ><small>Address</small
              ><b>{{ user.address || 'Not provided' }}</b></span
            >
          </p>
        </div>
        <form v-else @submit.prevent="save" class="space-y-3">
          <label class="form-label"
            >Full name<input
              v-model.trim="user.name"
              required
              minlength="2"
              class="form-input" /></label
          ><label class="form-label"
            >Email<input
              v-model.trim="user.email"
              required
              type="email"
              class="form-input" /></label
          ><label class="form-label"
            >Phone number<input
              v-model.trim="user.phone"
              type="tel"
              pattern="[0-9+() -]{8,20}"
              class="form-input" /></label
          ><label class="form-label"
            >Gender<select v-model="user.gender" class="form-input">
              <option value="">Select gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select></label
          ><label class="form-label"
            >Date of birth<input
              v-model="user.dob"
              type="date"
              class="form-input" /></label
          ><label class="form-label"
            >Address<textarea
              v-model.trim="user.address"
              rows="2"
              class="form-input"
            /></label
          ><button class="maroon-button">Save Changes</button>
        </form>
        <p v-if="saved" class="form-success mt-4">
          Profile updated successfully.
        </p>
      </div>
    </div>
    <div v-if="photoViewerOpen && user.photo" class="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-label="Full profile photo" @click.self="photoViewerOpen = false" @keydown.esc="photoViewerOpen = false" tabindex="0">
      <button type="button" class="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25" aria-label="Close full profile photo" @click="photoViewerOpen = false">
        <X :size="24" />
      </button>
      <img :src="user.photo" alt="Full profile photo" class="max-h-[90vh] max-w-[92vw] rounded-xl object-contain shadow-2xl" />
    </div>
    <div v-if="cropPhoto" class="fixed inset-0 z-[110] grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label="Crop profile photo">
      <div class="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
        <h2 class="font-serif text-xl font-bold">Adjust your photo</h2>
        <p class="mt-1 text-sm text-[#8c7778]">Drag the image to position the face inside the circle.</p>
        <div class="mx-auto mt-5 h-64 w-64 touch-none cursor-grab overflow-hidden rounded-full bg-[#4b101d] active:cursor-grabbing" @pointerdown="startCropDrag" @pointermove="moveCrop" @pointerup="endCropDrag" @pointercancel="endCropDrag">
          <img :src="cropPhoto" alt="Photo crop preview" draggable="false" class="h-full w-full select-none object-cover" :style="{ transform: `translate(${cropX}px, ${cropY}px) scale(${cropZoom})` }" />
        </div>
        <label class="mt-4 block text-sm font-medium text-[#4b101d]">Zoom <input type="range" min="1" max="2.5" step="0.05" :value="cropZoom" class="mt-2 w-full accent-[#6b1a2a]" @input="updateCropZoom" /></label>
        <div class="mt-5 flex justify-end gap-3">
          <button type="button" class="rounded-xl border border-[#eadbd5] px-4 py-2.5 text-sm font-semibold text-[#6b1a2a] hover:bg-[#faf7f4]" @click="cropPhoto = ''">Cancel</button>
          <button type="button" class="rounded-xl bg-[#6b1a2a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4b101d]" @click="saveCrop">Save photo</button>
        </div>
      </div>
    </div>
  </section>
</template>
