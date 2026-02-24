<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useTranslations } from '@/composables/useTranslations';

const { locale, setLocale, t } = useTranslations();

const isLangMenuOpen = ref(false);

const toggleLangMenu = () => {
  isLangMenuOpen.value = !isLangMenuOpen.value;
};

const changeLanguage = (lang: string) => {
  setLocale(lang);
  isLangMenuOpen.value = false;
};

const isMobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
  document.body.style.overflow = 'auto';
};

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

</script>

<template>
  <header 
    class="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300"
    :class="[isScrolled ? 'bg-black backdrop-blur-md border-b border-white/10 shadow-lg' : 'bg-black']"
  >
    <div class="container mx-auto px-6">
      <div class="flex justify-between items-center h-20">
        <div class="flex items-center gap-16">
          <div class="flex items-center">
            <a href="/">  
            <img 
              src="/images/logo.png"
              alt="BibleQuest Logo" 
              class="h-8 w-auto"
            ></a>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="relative">
            <button @click="toggleLangMenu" class="flex items-center gap-1 text-white hover:text-primary transition-colors px-2">
              <i class="ri-global-line"></i>
              <span class="uppercase text-sm font-medium">{{ locale }}</span>
              <i class="ri-arrow-down-s-line"></i>
            </button>
            <transition name="fade">
              <div v-show="isLangMenuOpen" class="absolute top-full mt-4 right-0 bg-gray-900 border border-white/10 rounded-lg shadow-lg overflow-hidden py-2 min-w-[120px] z-50">
                <button @click="changeLanguage('fr')" class="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors" :class="{'text-primary': locale === 'fr'}">Français</button>
                <button @click="changeLanguage('en')" class="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors" :class="{'text-primary': locale === 'en'}">English</button>
                <button @click="changeLanguage('es')" class="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors" :class="{'text-primary': locale === 'es'}">Español</button>
                <button @click="changeLanguage('de')" class="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors" :class="{'text-primary': locale === 'de'}">Deutsch</button>
              </div>
            </transition>
          </div>
          <button @click="toggleMobileMenu" class="md:hidden w-10 h-10 flex items-center justify-center text-white">
            <i class="ri-menu-line ri-lg"></i>
          </button>
          <a href="https://www.paypal.com/donate/?hosted_button_id=LGS8ABDWTNUJL" target="_blank"
            class="hidden md:flex items-center justify-center h-10 border border-white/20 text-white px-6 text-sm font-medium !rounded-button hover:bg-white/10 transition-all whitespace-nowrap">
            <i class="ri-heart-line mr-2"></i>
            {{ t('nav.donate') }}
          </a>
          <a href="#telecharger"
            class="hidden md:flex items-center justify-center h-10 bg-primary text-white px-6 text-sm font-medium !rounded-button hover:bg-opacity-90 transition-all whitespace-nowrap">{{ t('nav.download') }}</a>
        </div>
      </div>
    </div>
  </header>

  <!-- Mobile Menu -->
  <transition name="fade">
    <div v-show="isMobileMenuOpen" class="mobile-menu fixed inset-0 bg-black bg-opacity-95 z-40 flex flex-col items-center justify-center">
      <button @click="closeMobileMenu" class="absolute top-6 right-6 text-white w-10 h-10 flex items-center justify-center">
        <i class="ri-close-line ri-lg"></i>
      </button>
      <nav class="flex flex-col space-y-8 text-center">
        <a @click="closeMobileMenu" href="https://www.paypal.com/donate/?hosted_button_id=LGS8ABDWTNUJL" target="_blank"
          class="text-xl text-gray-300 hover:text-white transition-colors flex items-center justify-center gap-2">
          <i class="ri-heart-line"></i>{{ t('nav.donate') }}
        </a>
        <a @click="closeMobileMenu" href="#telecharger"
          class="bg-primary text-white px-8 py-3 !rounded-button hover:bg-opacity-90 transition-all mt-4 whitespace-nowrap">{{ t('nav.download') }}</a>
      </nav>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
