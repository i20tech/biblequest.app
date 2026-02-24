<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>
<template>
  <section id="temoignages" class="py-20 bg-black w-full shadow-lg md:w-[95%] lg:w-[80%] mx-auto rounded-lg">
    <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-16 text-center">{{ t('testimonials.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="testimonial-card p-6 !rounded-lg hover:bg-white/10 transition-colors">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 !rounded-full bg-gray-700 overflow-hidden mr-4">
                        <img src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20middle-aged%20woman%20with%20short%20hair%2C%20black%20and%20white%20portrait%2C%20minimalist%20style%2C%20neutral%20expression%2C%20high%20contrast&width=200&height=200&seq=user1&orientation=squarish"
                            alt="Sophie Moreau" class="w-full h-full object-cover">
                    </div>
                    <div>
                        <h4 class="font-semibold">Sophie Moreau</h4>
                        <p class="text-gray-400 text-sm">{{ t('testimonials.user1.user') }}</p>
                    </div>
                </div>
                <div class="flex mb-4">
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                </div>
                <p class="text-gray-300 italic">{{ t('testimonials.user1.text') }}</p>
            </div>
            <div class="testimonial-card p-6 !rounded-lg hover:bg-white/10 transition-colors">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 !rounded-full bg-gray-700 overflow-hidden mr-4">
                        <img src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20young%20man%20with%20glasses%2C%20black%20and%20white%20portrait%2C%20minimalist%20style%2C%20neutral%20expression%2C%20high%20contrast&width=200&height=200&seq=user2&orientation=squarish"
                            alt="Thomas Dubois" class="w-full h-full object-cover">
                    </div>
                    <div>
                        <h4 class="font-semibold">Thomas Dubois</h4>
                        <p class="text-gray-400 text-sm">{{ t('testimonials.user2.user') }}</p>
                    </div>
                </div>
                <div class="flex mb-4">
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-half-fill text-yellow-400"></i>
                </div>
                <p class="text-gray-300 italic">{{ t('testimonials.user2.text') }}</p>
            </div>
            <div class="testimonial-card p-6 !rounded-lg hover:bg-white/10 transition-colors">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 !rounded-full bg-gray-700 overflow-hidden mr-4">
                        <img src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20middle-aged%20black%20woman%20with%20natural%20hair%2C%20black%20and%20white%20portrait%2C%20minimalist%20style%2C%20neutral%20expression%2C%20high%20contrast&width=200&height=200&seq=user3&orientation=squarish"
                            alt="Marie Lefèvre" class="w-full h-full object-cover">
                    </div>
                    <div>
                        <h4 class="font-semibold">Marie Lefèvre</h4>
                        <p class="text-gray-400 text-sm">{{ t('testimonials.user3.user') }}</p>
                    </div>
                </div>
                <div class="flex mb-4">
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                    <i class="ri-star-fill text-yellow-400"></i>
                </div>
                <p class="text-gray-300 italic">{{ t('testimonials.user3.text') }}</p>
            </div>
        </div>
    </div>
  </section>
</template>
