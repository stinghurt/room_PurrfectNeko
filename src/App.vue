<script setup>
import PawLogo from './components/PawLogo.vue'
</script>

<template>
  <div class="min-h-screen bg-background font-sans selection:bg-amber-glow selection:text-white flex flex-col">
    
    <!-- Navigation -->
    <header class="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-outline/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <router-link to="/" class="flex items-center gap-3 group">
          <PawLogo class="group-hover:scale-110 transition-transform duration-300" />
          <span class="font-heading font-bold text-xl text-primary tracking-tight">The Purffect Room</span>
        </router-link>
        <nav class="hidden md:flex gap-6 lg:gap-8">
          <router-link to="/about" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors whitespace-nowrap">About</router-link>
          <router-link to="/pricing" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors whitespace-nowrap">Pricing</router-link>
          <router-link to="/requirements" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors whitespace-nowrap">Requirements</router-link>
          <router-link to="/policies" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors whitespace-nowrap">Policies</router-link>
          <router-link to="/contact" class="font-heading font-semibold text-ink-charcoal hover:text-amber-glow transition-colors whitespace-nowrap">Contact</router-link>
        </nav>
        <router-link to="/booking" class="bg-primary text-white px-6 py-2.5 rounded-full font-heading font-semibold hover:bg-amber-glow transition-colors duration-300">
          Book Now
        </router-link>
      </div>
    </header>

    <div class="flex-grow">
      <router-view />
    </div>

    <!-- Footer -->
    <footer class="bg-cream-base py-12 px-4 sm:px-6 lg:px-8 border-t border-[#E9E5D0] mt-auto">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex items-center gap-3">
          <PawLogo class="w-8 h-8 opacity-70" />
          <span class="font-heading font-bold text-xl text-primary tracking-tight">The Purffect Room</span>
        </div>
        <p class="text-ink-charcoal/60 font-medium">© 2026 The Purffect Room Cat Boarding. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
