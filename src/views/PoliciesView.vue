<template>
  <div class="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
    <div class="text-center mb-16">
      <h1 class="text-5xl font-heading font-bold text-primary mb-6">Policies</h1>
      <p class="text-xl text-ink-charcoal/80">Important information for a smooth experience.</p>
    </div>

    <div class="space-y-8">
      <section class="bg-white p-8 rounded-[2rem] border border-[#E9E5D0] shadow-sm">
        <h2 class="text-2xl font-heading font-semibold text-primary mb-6 flex items-center gap-3">
           <svg class="w-6 h-6 text-amber-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
           Check-In & Check-Out
        </h2>
        <div class="bg-cream-base p-6 rounded-xl inline-block mb-4">
          <p class="font-heading font-bold text-secondary text-lg">By Appointment Only: 12:00 PM - 5:00 PM</p>
        </div>
        <p class="text-ink-charcoal/80">Please ensure you stick to your designated appointment time to help us maintain a calm environment for all our guests.</p>
      </section>

      <section class="bg-white p-8 rounded-[2rem] border border-[#E9E5D0] shadow-sm">
        <h2 class="text-2xl font-heading font-semibold text-primary mb-6 flex items-center gap-3">
           <svg class="w-6 h-6 text-amber-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
           Payments & Reservations
        </h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-[#f2eee0] p-6 rounded-xl">
            <h3 class="font-heading font-bold text-ink-charcoal mb-2">Stays &le; 7 Nights</h3>
            <p class="text-sm text-ink-charcoal/80">Full payment is required at the time of booking.</p>
          </div>
          <div class="bg-[#f2eee0] p-6 rounded-xl">
            <h3 class="font-heading font-bold text-ink-charcoal mb-2">Stays 8+ Nights</h3>
            <p class="text-sm text-ink-charcoal/80">50% deposit required at booking, with the balance due at check-in.</p>
          </div>
        </div>
        <ul class="mt-6 space-y-2 text-ink-charcoal/80">
          <li>• Reservations are confirmed <strong>only after payment</strong> is received.</li>
          <li>• <strong>Payment Method:</strong> E-transfer (Secure & easy to set up via online banking).</li>
          <li>• For monthly stay inquiries, please contact us directly.</li>
        </ul>
      </section>

      <section class="bg-white p-8 rounded-[2rem] border border-[#E9E5D0] shadow-sm">
        <h2 class="text-2xl font-heading font-semibold text-primary mb-6 flex items-center gap-3">
           <svg class="w-6 h-6 text-amber-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
           Cancellations & Requirements
        </h2>
        <ul class="space-y-4 text-ink-charcoal/80">
          <li class="flex items-start gap-2">
             <span class="text-terracotta-soft mt-1">•</span>
             <span><strong>Cancellations:</strong> Made within 72 hours of the check-in date will be charged a 50% fee.</span>
          </li>
          <li class="flex items-start gap-2">
             <span class="text-terracotta-soft mt-1">•</span>
             <span><strong>No-Shows:</strong> May be banned from making future bookings.</span>
          </li>
          <li class="flex items-start gap-2">
             <span class="text-terracotta-soft mt-1">•</span>
             <span><strong>Emergency Contacts:</strong> Owners MUST provide emergency contact information and details of their preferred veterinarian.</span>
          </li>
          <li class="flex items-start gap-2 bg-red-50 p-4 rounded-xl text-red-800 mt-4 border border-red-100">
             <span class="text-red-500 mt-1">•</span>
             <span><strong>Behavior & Health:</strong> Only healthy, non-aggressive cats are accepted. If a cat displays excessive stress or aggression, the owner may need to arrange for an early check-out.</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
