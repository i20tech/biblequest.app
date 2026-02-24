<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>
<template>
  <section id="fonctionnalites" class="py-20 bg-black">
    <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-20 text-center">{{ t('features.title') }}</h2>
        <div class="flex flex-col gap-24 items-center">
            
            <!-- Reseau Social -->
            <div class="flex flex-col lg:flex-row items-center gap-12 w-full max-w-6xl">
                <div class="lg:w-1/2 relative flex justify-center">
                    <img src="/images/social_media_2x.webp"
                        alt="Interface Réseau Social"
                        class="w-full h-auto max-h-[500px] object-contain !rounded-2xl shadow-[0_20px_50px_rgba(126,87,194,0.15)] transform hover:scale-[1.02] transition-all duration-500">
                </div>
                <div class="lg:w-1/2 relative z-10">
                    <div class="w-16 h-16 flex items-center justify-center bg-primary/20 !rounded-2xl mb-6">
                        <i class="ri-global-line ri-2x text-primary"></i>
                    </div>
                    <h3 class="text-3xl font-bold mb-6">{{ t('features.social.title') }}</h3>
                    <p class="text-gray-300 text-lg leading-relaxed">{{ t('features.social.desc') }}</p>
                </div>
            </div>

            <!-- Bible Interactive -->
            <div class="flex flex-col lg:flex-row-reverse items-center gap-12 w-full max-w-6xl">
                <div class="lg:w-1/2 relative flex justify-center">
                    <img src="/images/interactive_bible_2x.webp"
                        alt="Interface Bible"
                        class="w-full h-auto max-h-[500px] object-contain !rounded-2xl shadow-[0_20px_50px_rgba(126,87,194,0.15)] transform hover:scale-[1.02] transition-all duration-500">
                </div>
                <div class="lg:w-1/2 relative z-10">
                    <div class="w-16 h-16 flex items-center justify-center bg-primary/20 !rounded-2xl mb-6">
                        <i class="ri-book-open-line ri-2x text-primary"></i>
                    </div>
                    <h3 class="text-3xl font-bold mb-6">{{ t('features.bible.title') }}</h3>
                    <p class="text-gray-300 text-lg leading-relaxed">{{ t('features.bible.desc') }}</p>
                </div>
            </div>

            <!-- Jeux Bibliques -->
            <div class="flex flex-col lg:flex-row items-center gap-12 w-full max-w-6xl">
                <div class="lg:w-1/2 relative flex justify-center">
                    <img src="/images/biblical_games_2x.webp"
                        alt="Interface Jeux"
                        class="w-full h-auto max-h-[500px] object-contain !rounded-2xl shadow-[0_20px_50px_rgba(126,87,194,0.15)] transform hover:scale-[1.02] transition-all duration-500">
                </div>
                <div class="lg:w-1/2 relative z-10">
                    <div class="w-16 h-16 flex items-center justify-center bg-primary/20 !rounded-2xl mb-6">
                        <i class="ri-gamepad-line ri-2x text-primary"></i>
                    </div>
                    <h3 class="text-3xl font-bold mb-6">{{ t('features.games.title') }}</h3>
                    <p class="text-gray-300 text-lg leading-relaxed">{{ t('features.games.desc') }}</p>
                </div>
            </div>

        </div>
    </div>
  </section>
</template>
