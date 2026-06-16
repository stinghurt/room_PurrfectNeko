<script setup>
import { computed } from 'vue'
import rooms from '../rooms.json'

const displayRooms = computed(() => {
  return rooms.filter(r => r.toLowerCase().endsWith('.jpg') || r.toLowerCase().endsWith('.jpeg'))
})
</script>

<template>
  <section id="room" class="w-full bg-background py-24 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
      <div class="lg:w-1/2 space-y-8">
        <h2 class="text-4xl font-heading font-semibold text-primary">The Sanctuary</h2>
        <p class="text-lg text-ink-charcoal leading-relaxed">
          Our rooms are designed to provide the ultimate comfort and security for your cat. With ample vertical space, cozy hiding spots, and natural light, every detail is tailored to feline instincts and preferences.
        </p>
        <ul class="space-y-4">
          <li class="flex items-center gap-4 text-ink-charcoal">
            <div class="w-10 h-10 rounded-full bg-cream-base flex items-center justify-center text-amber-glow">
               <!-- Icon placeholder -->
               <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span class="text-lg">Spacious Multi-Level Enclosures</span>
          </li>
          <li class="flex items-center gap-4 text-ink-charcoal">
            <div class="w-10 h-10 rounded-full bg-cream-base flex items-center justify-center text-amber-glow">
               <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span class="text-lg">Climate Controlled Environment</span>
          </li>
          <li class="flex items-center gap-4 text-ink-charcoal">
            <div class="w-10 h-10 rounded-full bg-cream-base flex items-center justify-center text-amber-glow">
               <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span class="text-lg">24/7 Monitoring & Care</span>
          </li>
        </ul>
      </div>
      
      <div class="lg:w-1/2 grid grid-cols-2 gap-4" v-if="displayRooms.length >= 4">
        <!-- We use asymmetrical shapes ("Squircle" feel) as per design spec -->
        <div class="space-y-4 pt-8">
          <img :src="`/assets/Room/${displayRooms[0]}`" class="w-full h-64 object-cover rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl shadow-lg border-2 border-white" alt="Cat Room 1" />
          <img :src="`/assets/Room/${displayRooms[1]}`" class="w-full h-48 object-cover rounded-xl shadow-lg border-2 border-white" alt="Cat Room 2" />
        </div>
        <div class="space-y-4">
          <img :src="`/assets/Room/${displayRooms[2]}`" class="w-full h-48 object-cover rounded-xl shadow-lg border-2 border-white" alt="Cat Room 3" />
          <img :src="`/assets/Room/${displayRooms[3]}`" class="w-full h-64 object-cover rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-xl rounded-br-xl shadow-lg border-2 border-white" alt="Cat Room 4" />
        </div>
      </div>
    </div>
  </section>
</template>
