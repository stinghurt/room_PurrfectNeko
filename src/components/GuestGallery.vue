<script setup>
import { ref, computed } from 'vue'
import guestsData from '../guests.json'

const guests = guestsData.filter(g => g.toLowerCase().match(/\.(jpg|jpeg|png)$/))
const showAll = ref(false)

const displayedGuests = computed(() => {
  return showAll.value ? guests : guests.slice(0, 12)
})
</script>

<template>
  <section id="guests" class="w-full bg-cream-base py-24 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-heading font-semibold text-primary mb-4">Our Happy Guests</h2>
        <p class="text-lg text-ink-charcoal/80 max-w-2xl mx-auto">See some of the wonderful feline friends who have enjoyed their stay at The Purffect Room.</p>
      </div>
      
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        <div v-for="(image, index) in displayedGuests" :key="index" class="group relative overflow-hidden rounded-[2rem] bg-white shadow-sm border border-[#E9E5D0] aspect-square transform transition-transform duration-500 hover:-translate-y-2 hover:shadow-xl">
          <img :src="`/assets/guest/${image}`" alt="Happy Cat Guest" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
             <span class="text-white font-heading font-medium text-lg">Purrfect Guest</span>
          </div>
        </div>
      </div>
      
      <div class="mt-12 text-center" v-if="guests.length > 12">
        <button @click="showAll = !showAll" class="bg-white border-2 border-outline/20 text-secondary px-8 py-4 rounded-full font-heading font-semibold text-lg hover:bg-cream-base transition-colors duration-300">
          {{ showAll ? 'View Less' : 'View Full Gallery' }}
        </button>
      </div>
    </div>
  </section>
</template>
