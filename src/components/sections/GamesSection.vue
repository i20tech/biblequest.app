<script setup lang="ts">
import { onMounted, ref } from 'vue';

const gameContainer = ref<HTMLElement | null>(null);

onMounted(() => {
  const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              (entry.target as HTMLElement).style.opacity = '1';
              (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
      });
  }, observerOptions);
  
  if (gameContainer.value) {
    const featureEls = gameContainer.value.querySelectorAll('.game-feature');
    featureEls.forEach(feature => {
        const el = feature as HTMLElement;
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
  }
});
</script>

<template>
  <section id="jeux" class="relative bg-black overflow-hidden" ref="gameContainer">
    <div class="container mx-auto">
        <div class="flex flex-col lg:flex-row min-h-screen">
            <div class="lg:w-1/2 lg:sticky lg:top-0 h-screen flex items-center p-6">
                <div
                    class="relative w-full h-[600px] !rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(126,87,194,0.25)]">
                    <img src="https://static.readdy.ai/image/cd6466ffdcea00535bfc3f99932192da/aa03a62dc387c3753e025273ddd1ba60.png"
                        alt="Interface de jeu BibleQuest" class="w-full h-full object-cover !rounded-2xl">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                    </div>
                </div>
            </div>
            <div class="lg:w-1/2 flex flex-col justify-center p-6 space-y-16">
                <div class="game-feature" data-scroll>
                    <div class="w-16 h-16 flex items-center justify-center bg-primary/20 !rounded-xl mb-6">
                        <i class="ri-gamepad-line ri-2x text-primary"></i>
                    </div>
                    <h3 class="text-3xl font-bold mb-4">Quiz Bibliques Interactifs</h3>
                    <p class="text-gray-300 text-lg mb-6">Testez vos connaissances avec des milliers de questions
                        sur l'Ancien et le Nouveau Testament. Gagnez des points et débloquez des récompenses
                        exclusives.</p>
                    <div class="flex flex-wrap gap-4">
                        <span class="px-4 py-2 bg-primary/10 text-primary !rounded-full text-sm">+5000
                            Questions</span>
                        <span class="px-4 py-2 bg-primary/10 text-primary !rounded-full text-sm">Mise à jour
                            hebdomadaire</span>
                    </div>
                </div>
                <div class="game-feature" data-scroll>
                    <div class="w-16 h-16 flex items-center justify-center bg-primary/20 !rounded-xl mb-6">
                        <i class="ri-sword-line ri-2x text-primary"></i>
                    </div>
                    <h3 class="text-3xl font-bold mb-4">Mode Duel</h3>
                    <p class="text-gray-300 text-lg mb-6">Affrontez d'autres croyants dans des duels en temps réel.
                        Montrez votre maîtrise des Écritures et grimpez dans le classement mondial.</p>
                    <div class="flex flex-wrap gap-4">
                        <span class="px-4 py-2 bg-primary/10 text-primary !rounded-full text-sm">Matchmaking
                            intelligent</span>
                        <span class="px-4 py-2 bg-primary/10 text-primary !rounded-full text-sm">Classements
                            mensuels</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </section>
</template>
