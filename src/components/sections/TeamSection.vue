<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>
<template>
  <section id="equipe" class="py-20 bg-black">
    <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-16 text-center">{{ t('team.title') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div class="team-card relative overflow-hidden !rounded-lg">
                <img src="https://static.readdy.ai/image/cd6466ffdcea00535bfc3f99932192da/52f9b215ac0c64a1e63e79be195b8c3b.jfif"
                    alt="Boris TSHIMPI" class="w-full !rounded-lg">
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                    <h4 class="text-xl font-semibold">Boris TSHIMPI</h4>
                    <p class="text-gray-300">{{ t('team.boris.role1') }}</p>
                </div>
                <div class="team-bio absolute inset-0 bg-black bg-opacity-80 p-6 flex flex-col justify-center">
                    <h4 class="text-xl font-semibold mb-2">Boris TSHIMPI</h4>
                    <p class="text-primary font-medium mb-4">{{ t('team.boris.role2') }}</p>
                    <p class="text-gray-400 mb-4">{{ t('team.boris.desc') }}</p>
                    <div class="flex space-x-4">
                        <a href="https://cd.linkedin.com/in/boris-tshimpi-b35123137" target="_blank" class="text-gray-400 hover:text-white transition-colors">
                            <i class="ri-linkedin-fill ri-lg"></i>
                        </a>
                        <a href="https://www.instagram.com/boristshimpi/" target="_blank" class="text-gray-400 hover:text-white transition-colors">
                            <i class="ri-instagram-fill ri-lg"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="team-card relative overflow-hidden !rounded-lg">
                <img src="https://static.readdy.ai/image/cd6466ffdcea00535bfc3f99932192da/068a8b737de1555bdf5af7708f4bc1ea.jfif"
                    alt="Cassi KALALA TSHIMPI" class="w-full !rounded-lg">
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                    <h4 class="text-xl font-semibold">Cassi KALALA TSHIMPI</h4>
                    <p class="text-gray-300">{{ t('team.cassi.role1') }}</p>
                </div>
                <div class="team-bio absolute inset-0 bg-black bg-opacity-80 p-6 flex flex-col justify-center">
                    <h4 class="text-xl font-semibold mb-2">Cassi KALALA TSHIMPI</h4>
                    <p class="text-gray-300 mb-4">{{ t('team.cassi.role1') }}</p>
                    <p class="text-gray-400 mb-4">{{ t('team.cassi.desc') }}</p>
                    <div class="flex space-x-4">
                        <a href="https://www.facebook.com/CassiKalala" target="_blank" class="text-gray-400 hover:text-white transition-colors">
                            <i class="ri-facebook-fill ri-lg"></i>
                        </a>
                        <a href="https://www.instagram.com/cassikalalatshimpi" target="_blank" class="text-gray-400 hover:text-white transition-colors">
                            <i class="ri-instagram-fill ri-lg"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="team-card relative overflow-hidden !rounded-lg">
                <img src="https://static.readdy.ai/image/cd6466ffdcea00535bfc3f99932192da/6135bf27f2688dc3dc1152a91805458f.jfif"
                    alt="Tegra TABUKULU" class="w-full !rounded-lg">
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                    <h4 class="text-xl font-semibold">Tegra TABUKULU</h4>
                    <p class="text-gray-300">{{ t('team.tegra.role1') }}</p>
                </div>
                <div class="team-bio absolute inset-0 bg-black bg-opacity-80 p-6 flex flex-col justify-center">
                    <h4 class="text-xl font-semibold mb-2">Tegra TABUKULU</h4>
                    <p class="text-gray-300 mb-4">{{ t('team.tegra.role1') }}</p>
                    <p class="text-gray-400 mb-4">{{ t('team.tegra.desc') }}</p>
                    <div class="flex flex-wrap gap-4 mt-2">
                        <a href="https://cd.linkedin.com/in/tegra-tabukulu-a32504255" target="_blank" class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full text-gray-400 hover:text-primary hover:bg-white transition-all">
                            <i class="ri-linkedin-fill"></i>
                        </a>
                        <a href="https://x.com/tegra_tabukulu" target="_blank" class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full text-gray-400 hover:text-primary hover:bg-white transition-all">
                            <i class="ri-twitter-x-line"></i>
                        </a>
                        <a href="https://www.instagram.com/real_tegra0" target="_blank" class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full text-gray-400 hover:text-primary hover:bg-white transition-all">
                            <i class="ri-instagram-fill"></i>
                        </a>
                        <a href="https://www.tiktok.com/@podgrace_" target="_blank" class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full text-gray-400 hover:text-primary hover:bg-white transition-all">
                            <i class="ri-tiktok-fill"></i>
                        </a>
                        <a href="https://t.me/+243813264459" target="_blank" class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full text-gray-400 hover:text-primary hover:bg-white transition-all">
                            <i class="ri-telegram-fill"></i>
                        </a>
                        <a href="https://www.facebook.com/chrimo.tabululu" target="_blank" class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full text-gray-400 hover:text-primary hover:bg-white transition-all">
                            <i class="ri-facebook-fill"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </section>
</template>
