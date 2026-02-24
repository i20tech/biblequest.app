<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>

<template>
  <div class="min-h-screen pt-32 pb-20 bg-black">
    <div class="container mx-auto px-6 max-w-4xl">
        <h1 class="text-4xl font-bold mb-10 text-center">{{ t('terms.title') }}</h1>
        
        <div class="space-y-8 text-gray-300">
            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s1.title') }}</h2>
                <p>{{ t('terms.s1.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s2.title') }}</h2>
                <p>{{ t('terms.s2.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s3.title') }}</h2>
                <p>{{ t('terms.s3.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s4.title') }}</h2>
                <p>{{ t('terms.s4.p1') }}</p>
                <ul class="list-disc pl-6 space-y-2 mt-2">
                    <li>{{ t('terms.s4.l1') }}</li>
                    <li>{{ t('terms.s4.l2') }}</li>
                    <li>{{ t('terms.s4.l3') }}</li>
                    <li>{{ t('terms.s4.l4') }}</li>
                </ul>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s5.title') }}</h2>
                <p>{{ t('terms.s5.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s6.title') }}</h2>
                <p>{{ t('terms.s6.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s7.title') }}</h2>
                <p>{{ t('terms.s7.p1') }}</p>
            </section>

            <section>
                <h2 class="text-2xl font-semibold text-white mb-4">{{ t('terms.s8.title') }}</h2>
                <p>{{ t('terms.s8.p1') }}</p>
            </section>
        </div>
    </div>
  </div>
</template>
