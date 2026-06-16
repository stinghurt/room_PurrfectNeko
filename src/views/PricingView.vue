<template>
  <div class="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
    <div class="text-center mb-16">
      <h1 class="text-5xl font-heading font-bold text-primary mb-6">Pricing & Services</h1>
      <p class="text-xl text-ink-charcoal/80">Transparent pricing for premium feline care.</p>
    </div>

    <div class="grid md:grid-cols-2 gap-12 mb-16">
      <!-- Pricing Card -->
      <div class="bg-white p-8 rounded-[2rem] border border-[#E9E5D0] shadow-sm">
        <h2 class="text-3xl font-heading font-semibold text-primary mb-6 border-b border-[#E9E5D0] pb-4">Room Pricing</h2>
        <div class="space-y-4">
          <div class="flex justify-between items-center bg-cream-base p-4 rounded-xl">
            <span class="font-heading font-semibold text-lg text-ink-charcoal">Base Rate</span>
            <span class="text-xl font-bold text-amber-glow">$50 <span class="text-sm text-ink-charcoal/60 font-normal">/ night</span></span>
          </div>
          <div class="flex justify-between items-center bg-cream-base p-4 rounded-xl">
            <span class="font-heading font-semibold text-lg text-ink-charcoal">Additional Cat</span>
            <span class="text-xl font-bold text-amber-glow">$17 <span class="text-sm text-ink-charcoal/60 font-normal">/ night</span></span>
          </div>
          <div class="flex justify-between items-center bg-cream-base p-4 rounded-xl">
            <span class="font-heading font-semibold text-lg text-ink-charcoal">Discounted (14+ Days)</span>
            <span class="text-xl font-bold text-amber-glow">$45 <span class="text-sm text-ink-charcoal/60 font-normal">/ night</span></span>
          </div>
        </div>

        <div class="mt-8 space-y-3 text-ink-charcoal/80 text-sm">
          <p class="font-semibold text-secondary">* Minimum charge of 3 nights per booking.</p>
          <p>* Prices are per cat per night.</p>
          <p>* Full payment is required at the time of booking.</p>
        </div>

        <div class="mt-8">
          <h3 class="font-heading font-semibold text-lg text-primary mb-3">High Season & Holiday Fees</h3>
          <p class="text-sm text-ink-charcoal/80 bg-[#f2eee0] p-4 rounded-xl">
            <strong>+$10 per night</strong> for B.C. Holidays, Long Weekends (4 days), Spring Break, and Dec 10 - Jan 5.<br/>
            <em>Note: Minimum 5-night stay required during high season.</em>
          </p>
        </div>
      </div>

      <!-- Services Card -->
      <div class="space-y-8">
        <div class="bg-white p-8 rounded-[2rem] border border-[#E9E5D0] shadow-sm">
          <h2 class="text-3xl font-heading font-semibold text-primary mb-6 border-b border-[#E9E5D0] pb-4">Included Services</h2>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-amber-glow shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <strong class="text-ink-charcoal">Meals:</strong>
                <p class="text-ink-charcoal/80 text-sm">Up to 2 times daily (per owner's preference). Owners must bring regular food.</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-amber-glow shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <strong class="text-ink-charcoal">Playtime:</strong>
                <p class="text-ink-charcoal/80 text-sm">Daily full-house access once your cat is comfortable.</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-amber-glow shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <strong class="text-ink-charcoal">Housekeeping:</strong>
                <p class="text-ink-charcoal/80 text-sm">Daily litter box cleaning.</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-6 h-6 text-amber-glow shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <strong class="text-ink-charcoal">Snacks:</strong>
                <p class="text-ink-charcoal/80 text-sm">Provided if permitted.</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="bg-cream-base p-8 rounded-[2rem] border border-[#E9E5D0]">
          <h3 class="font-heading font-semibold text-xl text-primary mb-4">Additional Services</h3>
          <ul class="space-y-3 text-sm text-ink-charcoal/80">
            <li>• Cat food purchase (Food Cost + Trip Cost)</li>
            <li>• Pick-up or Drop-off service (Pricing depends on location)</li>
            <li>• Custom services available upon request</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
