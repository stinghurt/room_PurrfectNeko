<script setup>
import { ref } from 'vue'

const form = ref({
  ownerName: '',
  catName: '',
  dates: '',
  notes: ''
})

const submitForm = () => {
  alert(`Booking request sent for ${form.value.catName}! We will contact you shortly.`)
}
</script>

<template>
  <div class="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
    <div class="text-center mb-12">
      <h1 class="text-4xl font-heading font-bold text-primary mb-4">Book a Stay</h1>
      <p class="text-lg text-ink-charcoal/80">Reserve a cozy sanctuary for your cat.</p>
    </div>

    <form @submit.prevent="submitForm" class="bg-white p-8 md:p-12 rounded-[2rem] shadow-lg border border-[#E9E5D0] space-y-6">
      <div>
        <label class="block font-heading font-semibold text-ink-charcoal mb-2">Your Name</label>
        <input v-model="form.ownerName" type="text" required class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow" placeholder="Jane Doe" />
      </div>
      <div>
        <label class="block font-heading font-semibold text-ink-charcoal mb-2">Cat's Name</label>
        <input v-model="form.catName" type="text" required class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow" placeholder="Luna" />
      </div>
      <div>
        <label class="block font-heading font-semibold text-ink-charcoal mb-2">Desired Dates</label>
        <input v-model="form.dates" type="text" required class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow" placeholder="e.g. July 10 - July 15" />
      </div>
      <div>
        <label class="block font-heading font-semibold text-ink-charcoal mb-2">Special Requirements / Notes</label>
        <textarea v-model="form.notes" rows="4" class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow" placeholder="Dietary needs, medication, etc."></textarea>
      </div>
      
      <button type="submit" class="w-full bg-gradient-to-r from-amber-glow to-terracotta-soft text-white py-4 rounded-full font-heading font-bold text-lg hover:shadow-lg transition-shadow">
        Request Reservation
      </button>
    </form>
  </div>
</template>
