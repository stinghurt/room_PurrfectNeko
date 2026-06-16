<script setup>
</script>

<template>
  <div class="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
    <div class="md:w-1/2 space-y-8">
      <h1 class="text-4xl font-heading font-bold text-primary">Get in Touch</h1>
      <p class="text-lg text-ink-charcoal/80">
        Have questions about our facility or want to schedule a brief introductory visit? We'd love to hear from you.
      </p>
      
      <div class="space-y-6">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-full bg-cream-base flex items-center justify-center text-amber-glow shrink-0">
             <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          </div>
          <div>
            <h3 class="font-heading font-semibold text-lg">Location</h3>
            <p class="text-ink-charcoal/80">123 Feline Way<br/>Meowtown, CA 90210</p>
          </div>
        </div>
        
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-full bg-cream-base flex items-center justify-center text-amber-glow shrink-0">
             <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <h3 class="font-heading font-semibold text-lg">Email</h3>
            <p class="text-ink-charcoal/80">hello@purrfectneko.com</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="md:w-1/2">
      <form class="bg-white p-8 rounded-[2rem] shadow-lg border border-[#E9E5D0] space-y-6" @submit.prevent="() => alert('Message Sent!')">
        <div>
          <label class="block font-heading font-semibold text-ink-charcoal mb-2">Name</label>
          <input type="text" required class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow" />
        </div>
        <div>
          <label class="block font-heading font-semibold text-ink-charcoal mb-2">Email</label>
          <input type="email" required class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow" />
        </div>
        <div>
          <label class="block font-heading font-semibold text-ink-charcoal mb-2">Message</label>
          <textarea rows="5" required class="w-full bg-[#f2eee0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-sage-haze outline-none transition-shadow"></textarea>
        </div>
        <button type="submit" class="w-full bg-primary text-white py-4 rounded-full font-heading font-bold text-lg hover:bg-amber-glow transition-colors">
          Send Message
        </button>
      </form>
    </div>
  </div>
</template>
