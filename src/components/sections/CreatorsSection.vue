<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>
<template>
  <section id="creators" class="py-20 bg-gradient-to-b from-black to-primary relative overflow-hidden">
    <!-- <div
        class="absolute inset-0 bg-[url('https://readdy.ai/api/search-image?query=abstract%20geometric%20pattern%20with%20crosses%20and%20religious%20symbols%2C%20minimalist%20design%2C%20subtle%20purple%20gradient%2C%20dark%20background%2C%20modern%20sacred%20geometry&width=1920&height=1080&seq=creators_bg&orientation=landscape')] bg-cover bg-center opacity-10">
    </div> -->
    <div class="container mx-auto px-6 relative z-10">
        <h2 class="text-4xl font-bold mb-16 text-center">{{ t('creators.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div
                class="bg-black/30 backdrop-blur-lg p-8 md:p-16 !rounded-2xl border border-white/10 transform hover:-translate-y-2 transition-all duration-500">
                <div class="flex items-center justify-center mb-2">
                    <img src="/images/weact.webp"
                        alt="I20 Logo" class="w-32 h-32 object-contain">
                </div>
                <h3 class="text-2xl font-medium text-center mb-1">{{ t('creators.weact.name') }}</h3>
                <p class="text-gray-300 text-center text-[12px] md:text-[14px]">{{ t('creators.weact.desc') }}</p>
            </div>
            <div
                class="bg-black/30 backdrop-blur-lg p-8 md:p-16 !rounded-2xl border border-white/10 transform hover:-translate-y-2 transition-all duration-500">
                <div class="flex items-center justify-center mb-2">
                    <img src="/images/i20.webp"
                        alt="I20 Logo" class="w-32 h-32 object-contain rounded-full">
                </div>
                <h3 class="text-2xl font-medium text-center mb-1">{{ t('creators.i20.name') }}</h3>
                <p class="text-gray-300 text-center text-[12px] md:text-[14px]">{{ t('creators.i20.desc') }}</p>
            </div>
            <div class="col-span-1 md:col-span-2 text-center">
                <p class="text-[12px] md:text-[14px] text-gray-300 max-w-3xl mx-auto">{{ t('creators.collab') }}</p>
            </div>
        </div>
    </div>
  </section>
</template>
