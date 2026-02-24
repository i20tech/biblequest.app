<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>

<template>
  <div class="min-h-screen pt-32 pb-20 bg-black">
    <div class="container mx-auto px-6 max-w-4xl">
        <h1 class="text-4xl font-bold mb-10 text-center">{{ t('privacy.title') }}</h1>
        
        <div class="space-y-8 text-gray-300">
            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s1.title') }}</h2>
                <p>{{ t('privacy.s1.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s2.title') }}</h2>
                <ul class="list-disc pl-6 space-y-2">
                    <li>{{ t('privacy.s2.l1') }}</li>
                    <li>{{ t('privacy.s2.l2') }}</li>
                    <li>{{ t('privacy.s2.l3') }}</li>
                </ul>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s3.title') }}</h2>
                <p>{{ t('privacy.s3.p1') }}</p>
                <ul class="list-disc pl-6 space-y-2 mt-2">
                    <li>{{ t('privacy.s3.l1') }}</li>
                    <li>{{ t('privacy.s3.l2') }}</li>
                    <li>{{ t('privacy.s3.l3') }}</li>
                </ul>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s4.title') }}</h2>
                <p>{{ t('privacy.s4.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s5.title') }}</h2>
                <p>{{ t('privacy.s5.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s6.title') }}</h2>
                <p>{{ t('privacy.s6.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s7.title') }}</h2>
                <p>{{ t('privacy.s7.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('privacy.s8.title') }}</h2>
                <p>{{ t('privacy.s8.p1') }}</p>
            </section>
        </div>
    </div>
  </div>
</template>
