<script setup lang="ts">
import { ref } from 'vue';
import { useTranslations } from '@/composables/useTranslations';

const { t } = useTranslations();

const showModal = ref(false);
const daysLeft = ref(158); // Fixed value or calculate roughly
const hoursLeft = ref(0);
const minutesLeft = ref(0);
const formSubmitted = ref(false);

const openAppComingSoon = () => {
    showModal.value = true;
};

const closeAppComingSoon = () => {
    showModal.value = false;
};

const submitForm = () => {
    formSubmitted.value = true;
};
</script>

<template>
  <section id="telecharger" class="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
    <div class="absolute inset-0"
        style="background-image: url('https://readdy.ai/api/search-image?query=abstract%20digital%20particles%20flowing%20on%20dark%20background%2C%20minimalist%20design%2C%20purple%20and%20blue%20glowing%20elements%2C%20futuristic%20tech%20background%2C%20high%20contrast%2C%20sleek%20modern%20design&width=1920&height=1080&seq=cta1&orientation=landscape'); background-size: cover; background-position: center; opacity: 0.2;">
    </div>
    <div class="container mx-auto px-6 relative z-10">
        <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">{{ t('download.title') }}</h2>
            <p class="text-xl text-gray-300 mb-10">{{ t('download.subtitle') }}</p>
            <div class="flex flex-col sm:flex-row justify-center gap-6">
                <a href="https://apps.apple.com/us/app/biblequest-social-games/id6745119568" target="_blank"
                    class="bg-white text-gray-900 px-8 py-4 !rounded-button hover:bg-opacity-90 transition-all flex items-center justify-center whitespace-nowrap">
                    <i class="ri-apple-fill ri-lg mr-3"></i>
                    <div class="text-left">
                        <div class="text-xs">{{ t('download.appstore') }}</div>
                        <div class="font-semibold">App Store</div>
                    </div>
                </a>
                <a href="https://play.google.com/store/apps/details?id=tech.i20.biblequest" target="_blank"
                    class="bg-white text-gray-900 px-8 py-4 !rounded-button hover:bg-opacity-90 transition-all flex items-center justify-center whitespace-nowrap">
                    <i class="ri-google-play-fill ri-lg mr-3"></i>
                    <div class="text-left">
                        <div class="text-xs">{{ t('download.playstore') }}</div>
                        <div class="font-semibold">Google Play</div>
                    </div>
                </a>
                <a href="https://www.paypal.com/donate/?hosted_button_id=LGS8ABDWTNUJL" target="_blank"
                    class="bg-primary text-white px-8 py-4 !rounded-button hover:bg-opacity-90 transition-all flex items-center justify-center whitespace-nowrap">
                    <i class="ri-heart-line ri-lg mr-3"></i>
                    <div class="text-left">
                        <div class="text-xs">{{ t('download.support') }}</div>
                        <div class="font-semibold">{{ t('nav.donate') }}</div>
                    </div>
                </a>
            </div>
            <div class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8">
                <div class="flex items-center">
                    <div class="flex -space-x-4">
                        <img src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20young%20woman%2C%20black%20and%20white%20portrait%2C%20minimalist%20style&width=100&height=100&seq=avatar1&orientation=squarish"
                            alt="Utilisateur" class="w-12 h-12 !rounded-full border-2 border-gray-900">
                        <img src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20middle-aged%20man%2C%20black%20and%20white%20portrait%2C%20minimalist%20style&width=100&height=100&seq=avatar2&orientation=squarish"
                            alt="Utilisateur" class="w-12 h-12 !rounded-full border-2 border-gray-900">
                        <img src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20young%20man%20with%20glasses%2C%20black%20and%20white%20portrait%2C%20minimalist%20style&width=100&height=100&seq=avatar3&orientation=squarish"
                            alt="Utilisateur" class="w-12 h-12 !rounded-full border-2 border-gray-900">
                    </div>
                    <span class="ml-4 text-gray-300">{{ t('download.users') }}</span>
                </div>
                <div class="flex items-center">
                    <div class="flex">
                        <i class="ri-star-fill text-yellow-400"></i>
                        <i class="ri-star-fill text-yellow-400"></i>
                        <i class="ri-star-fill text-yellow-400"></i>
                        <i class="ri-star-fill text-yellow-400"></i>
                        <i class="ri-star-half-fill text-yellow-400"></i>
                    </div>
                    <span class="ml-2 text-gray-300">{{ t('download.reviews') }}</span>
                </div>
            </div>
        </div>
    </div>
  </section>
</template>

<style scoped>
</style>
