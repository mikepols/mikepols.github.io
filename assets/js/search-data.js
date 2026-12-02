// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications by catergories in reversed chronological order; an up-to-date list is available on Google Scholar",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "supervision, courses, and workshops",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-a-paper-introducing-chiral-structural-descriptors-for-2d-perovskites-was-accepted-in-j-phys-chem-lett",
          title: 'A paper introducing chiral structural descriptors for 2D perovskites was accepted in J....',
          description: "",
          section: "News",},{id: "news-a-new-preprint-covering-chiral-phonons-in-halide-perovskites-was-published-on-arxiv",
          title: 'A new preprint covering chiral phonons in halide perovskites was published on arXiv!...',
          description: "",
          section: "News",},{id: "news-today-i-successfully-defended-my-phd-cum-laude-a-news-article-about-the-research-done-during-these-four-years-can-be-found-here",
          title: 'Today I successfully defended my PhD cum laude! (🎓) A news article about...',
          description: "",
          section: "News",},{id: "news-as-of-today-i-officially-started-as-a-postdoctoral-researcher-working-on-nonlinear-phononics-in-the-lab-of-dominik-juraschek",
          title: 'As of today I officially started as a Postdoctoral Researcher working on nonlinear...',
          description: "",
          section: "News",},{id: "news-our-work-on-chiral-phonons-in-2d-halide-perovskites-was-accepted-in-nano-lett",
          title: 'Our work on chiral phonons in 2D halide perovskites was accepted in Nano...',
          description: "",
          section: "News",},{id: "news-a-new-preprint-in-which-we-study-the-effect-of-different-metal-cations-on-the-chirality-of-2d-halide-perovskites-was-published-on-arxiv",
          title: 'A new preprint in which we study the effect of different metal cations...',
          description: "",
          section: "News",},{id: "news-as-of-today-i-moved-to-switzerland-here-i-ll-start-working-as-a-postdoctoral-research-at-eth-in-zürich-in-the-materials-theory-group-of-nicola-spaldin",
          title: 'As of today I moved to Switzerland! (🇨🇭) Here I’ll start working as...',
          description: "",
          section: "News",},{id: "news-exciting-excitations-in-a-new-preprint-we-identify-multiferrons-as-a-new-type-of-quasiparticle-that-simultaneously-induces-polarization-and-magnetization-read-more-about-it-on-arxiv",
          title: 'Exciting excitations! ⚡ In a new preprint we identify multiferrons as a new...',
          description: "",
          section: "News",},{id: "news-the-final-paper-of-my-phd-on-the-effects-of-metal-cations-on-the-chiral-properties-of-2d-halide-perovskites-was-published-in-phys-rev-mater",
          title: 'The final paper of my PhD on the effects of metal cations on...',
          description: "",
          section: "News",},{id: "news-my-thesis-titled-ion-phase-and-lattice-dynamics-of-halide-perovskites-won-the-phd-thesis-award-from-the-kncv-ctc-you-can-find-the-thesis-here",
          title: 'My thesis titled ‘Ion, Phase, and Lattice Dynamics of Halide Perovskites’ won the...',
          description: "",
          section: "News",},{id: "news-exciting-update-our-work-on-multiferrons-a-quasiparticle-with-finite-polarization-and-magnetization-got-accepted-for-publication-you-can-read-it-in-phys-rev-lett",
          title: 'Exciting update! 🧲 Our work on multiferrons, a quasiparticle with finite polarization and...',
          description: "",
          section: "News",},{id: "news-today-i-received-the-great-news-that-my-proposal-titled-materials-in-motion-spin-and-lattice-dynamics-in-quantum-paraelectric-materials-for-an-nwo-rubicon-fellowship-got-granted-for-my-stay-at-eth-zürich",
          title: 'Today I received the great news that my proposal titled ‘Materials in motion:...',
          description: "",
          section: "News",},{id: "news-in-a-new-preprint-we-demonstrate-that-the-surface-of-all-crystalline-materials-can-host-chiral-phonons-if-you-are-interested-you-can-read-more-about-it-on-arxiv",
          title: 'In a new preprint we demonstrate that the surface of all crystalline materials...',
          description: "",
          section: "News",},{id: "news-today-a-collaboration-on-blue-perovskite-leds-got-accepted-for-publication-the-work-focuses-on-perovskite-based-leds-with-a-high-efficiency-and-you-can-read-more-about-it-in-nature",
          title: 'Today a collaboration on blue perovskite LEDs (🔵💡) got accepted for publication. The...',
          description: "",
          section: "News",},{id: "news-in-a-new-preprint-we-introduce-a-method-for-studying-laser-driven-material-dynamics-with-molecular-dynamics-simulations-if-you-are-interested-in-this-methodology-read-about-it-on-arxiv",
          title: 'In a new preprint we introduce a method for studying laser-driven (🔦) material...',
          description: "",
          section: "News",},{id: "news-what-about-the-surface-of-materials-our-work-explaining-that-chiral-phonons-naturally-occur-at-the-surface-of-all-materials-just-got-accepted-for-publication-in-physical-review-letters-as-an-editors-suggestion-the-article-was-also-featured-through-a-small-article-in-the-affiliated-magazine-physics",
          title: 'What about the surface of materials? Our work explaining that chiral phonons naturally...',
          description: "",
          section: "News",},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
