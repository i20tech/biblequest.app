<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>

<template>
  <section class="hero-section min-h-[calc(100vh-8rem)] flex items-center relative mt-10 pt-10"
      style="background-image: url('/images/background.jpg')">
    <div class="absolute inset-0 bg-black bg-opacity-60"></div>
    <div class="container mx-auto  py-5 md:py-12 relative z-10">
        <div class="max-w-5xl mx-auto text-center">
            <h1 class="px-6 text-4xl md:text-5xl font-bold mb-3 leading-tight">{{ t('hero.title') }}</h1>
            <p class="px-6 text-[11px] md:text-[14px] text-gray-300 mb-10">{{ t('hero.subtitle') }}</p>
            <div class="relative w-full max-w-4xl mx-auto mb-5 md:mb-3 flex justify-center items-center">
                <div
                    class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-transparent via-black/20 to-black/40 blur-xl -z-10">
                </div>
                <div class="flex justify-center items-center gap-4 md:gap-8 w-full overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
                    <img src="/images/4.webp"
                        alt="Social Feed"
                        class="w-48 md:w-56 h-auto  transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                    <img src="/images/2.webp"
                        alt="Bible Reading"
                        class="w-48 md:w-56 h-auto z-10 hover:-translate-y-4 transition-transform duration-300">
                    <img src="/images/3.webp"
                        alt="Bible Games"
                        class="w-48 md:w-56 h-auto  transform rotate-6 hover:rotate-0 transition-transform duration-300">
                </div>
            </div>
            <div class="flex flex-col sm:flex-row justify-center gap-4">
                <a href="https://apps.apple.com/us/app/biblequest-social-games/id6745119568" target="_blank"
                    class="bg-white text-gray-900 px-8 py-4 !rounded-button hover:bg-opacity-90 transition-all flex items-center justify-center whitespace-nowrap">
                    <i class="ri-apple-fill ri-lg mr-2"></i>
                    App Store
                </a>
                <a href="https://play.google.com/store/apps/details?id=tech.i20.biblequest" target="_blank"
                    class="bg-white text-gray-900 px-8 py-4 !rounded-button hover:bg-opacity-90 transition-all flex items-center justify-center whitespace-nowrap">
                    <i class="ri-google-play-fill ri-lg mr-2"></i>
                    Google Play
                </a>
            </div>
        </div>
    </div>
  </section>
</template>
