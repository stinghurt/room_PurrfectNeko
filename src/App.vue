<script setup>
import HeroSection from './components/HeroSection.vue'
import GuestGallery from './components/GuestGallery.vue'
import RoomTour from './components/RoomTour.vue'
</script>

<template>
  <div class="min-h-screen bg-background font-sans selection:bg-amber-glow selection:text-white">
    
    <!-- Navigation -->
    <header class="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-outline/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-amber-glow flex items-center justify-center text-white font-heading font-bold text-xl">
            PN
          </div>
          <span class="font-heading font-bold text-xl text-primary tracking-tight">Purrfect Neko</span>
        </div>
        <nav class="hidden md:flex gap-8">
          <a href="#room" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors">The Room</a>
          <a href="#guests" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors">Our Guests</a>
        </nav>
        <a href="#booking" class="bg-primary text-white px-6 py-2.5 rounded-full font-heading font-semibold hover:bg-amber-glow transition-colors duration-300">
          Book Now
        </a>
      </div>
    </header>

    <main>
      <HeroSection />
      <RoomTour />
      <GuestGallery />
    </main>

    <!-- Footer -->
    <footer class="bg-cream-base py-12 px-4 sm:px-6 lg:px-8 border-t border-[#E9E5D0]">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex items-center gap-3">
          <span class="font-heading font-bold text-xl text-primary tracking-tight">Purrfect Neko</span>
        </div>
        <p class="text-ink-charcoal/60 font-medium">© 2026 Purrfect Neko Cat Boarding. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
