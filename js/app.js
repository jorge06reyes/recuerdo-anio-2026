import { content } from "./data.js?v=3";

const { createApp, ref } = Vue;
const vuetify = Vuetify.createVuetify({
  theme: {
    defaultTheme: "loreTheme",
    themes: {
      loreTheme: {
        dark: true,
        colors: {
          background: "#0B0F17",
          surface: "#121824",
          sky: "#38BDF8",
          "sky-light": "#7DD3FC"
        }
      }
    }
  },
  icons: {
    defaultSet: "mdi"
  }
});

createApp({
  setup() {
    const hero = ref(content.hero);
    const reasons = ref(content.reasons);
    const timeline = ref(content.timeline);
    const favorites = ref(content.favorites);
    const newMoments = ref(content.newMoments);
    const newMomentDialog = ref(false);
    const selectednewMoment = ref(null);
    const gratitudeRevealed = ref(false);
    const visibleReasons = ref([]);
    const displayedReason = ref("");
    const reasonDuration = 4200;
    let reasonId = 0;

    function removeReason(id) {
      visibleReasons.value = visibleReasons.value.filter((reason) => reason.id !== id);
    }

    function showAnotherReason() {
      const options = reasons.value.randomReasons;
      if (!options.length) {
        console.warn("No hay razones disponibles para mostrar.");
        return;
      }
      let nextReason = options[Math.floor(Math.random() * options.length)];
      if (options.length > 1 && nextReason === displayedReason.value) {
        nextReason = options[(options.indexOf(nextReason) + 1) % options.length];
      }
      displayedReason.value = nextReason;
      if (visibleReasons.value.length === 3) {
        removeReason(visibleReasons.value[0].id);
      }
      const id = ++reasonId;
      visibleReasons.value.push({ id, text: nextReason });
    }

    function opennewMomentPreview(newMoment) {
      selectednewMoment.value = newMoment;
      newMomentDialog.value = true;
    }

    function closenewMomentPreview() {
      newMomentDialog.value = false;
      selectednewMoment.value = null;
    }

    function toggleGratitude() {
      gratitudeRevealed.value = !gratitudeRevealed.value;
    }

    function scrollToSection(id) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return {
      hero,
      reasons,
      timeline,
      favorites,
      newMoments,
      newMomentDialog,
      selectednewMoment,
      gratitudeRevealed,
      visibleReasons,
      reasonDuration,
      removeReason,
      showAnotherReason,
      opennewMomentPreview,
      closenewMomentPreview,
      toggleGratitude,
      scrollToSection
    };
  },

  mounted() {
    const elements = this.$el.querySelectorAll(".reveal");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
  }
})
  .use(vuetify)
  .mount("#app");
