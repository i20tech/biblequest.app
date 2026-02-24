<script setup lang="ts">
import { useTranslations } from '@/composables/useTranslations';
const { t } = useTranslations();
</script>

<template>
  <footer class="bg-black py-16 border-t border-gray-800">
    <div class="w-full md:w-[95%] lg:w-[80%] mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <div class="flex items-center mb-6">
                    <a href="/">
                    <img src="/images/logo.png"
                        alt="BibleQuest Logo" class="h-8 w-auto">
                        </a>
                </div>
                <p class="text-gray-400 mb-6">{{ t('footer.desc') }}</p>
                <div class="flex space-x-4">
                    <a href="https://play.google.com/store/apps/details?id=tech.i20.biblequest"
                        class="w-10 h-10 flex items-center justify-center bg-gray-800 !rounded-full hover:bg-primary transition-colors">
                        <i class="ri-google-play-fill text-white"></i>
                    </a>
                    <a href="https://apps.apple.com/us/app/biblequest-social-games/id6745119568"
                        class="w-10 h-10 flex items-center justify-center bg-gray-800 !rounded-full hover:bg-primary transition-colors">
                        <i class="ri-app-store-fill text-white"></i>
                    </a>
                    <a href="https://www.instagram.com/biblequest.app/" target="__blank"
                        class="w-10 h-10 flex items-center justify-center bg-gray-800 !rounded-full hover:bg-primary transition-colors">
                        <i class="ri-instagram-fill text-white"></i>
                    </a>
                </div>
            </div>
            <div>
                <h4 class="text-lg font-semibold mb-6">{{ t('footer.supportText') }}</h4>
                <ul class="space-y-3">
                    <!-- <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Centre d'Aide</a></li> -->
                    <!-- <li><a href="#" class="text-gray-400 hover:text-white transition-colors">FAQ</a></li> -->
                    <li><a href="#" class="text-gray-400 hover:text-white transition-colors">{{ t('footer.contact') }}</a></li>
                    <li><a href="/politique-de-confidentialite"
                            class="text-gray-400 hover:text-white transition-colors">{{ t('footer.privacy') }}</a></li>
                    <li><a href="/conditions-generales"
                            class="text-gray-400 hover:text-white transition-colors">{{ t('footer.terms') }}</a></li>
                </ul>
            </div>

        </div>
       <div
            class="border-t border-secondary/20 mt-6 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <div>
                {{ t('footer.copy') }}
            </div>
            <div class="mt-4 md:mt-0"><a href="https://i20.tech"><img src="/images/powered-by-i20-light.png" width="120"
                        height="auto" alt=""></a>
            </div>
        </div>
    </div>
  </footer>
</template>
