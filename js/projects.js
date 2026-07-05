function projects() {
      return {
        dark: false,
        scrolled: false,
        mobileMenu: false,
        filter: 'all',

        filterOptions: [
          { value: 'all',       label: 'Todos (9)' },
          { value: 'saas',      label: 'SaaS' },
          { value: 'landing',   label: 'Landing page' },
          { value: 'agency',    label: 'Agência' },
          { value: 'ecommerce', label: 'E-commerce' },
        ],

        allProjects: [
          { id:1,  title:'Novu — SaaS Painel',  category:'saas',      categoryLabel:'SaaS',         tags:['SaaS','Figma','Tailwind'],           year:'2025', desc:'Redesign completo de uma plataforma B2B de notificações. Reduziu a carga cognitiva em 40% e melhorou a conversão de teste para pago.',    img:'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=700&q=80',  url:'curriculo.html' },
          { id:2,  title:'Finlo — Fintech App',    category:'landing',   categoryLabel:'Landing page', tags:['Landing page','Fintech','Alpine.js'], year:'2024', desc:'Site de marketing e fluxo de onboarding para um aplicativo de finanças pessoais voltado a jovens profissionais.',                              img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80', url:'curriculo.html' },
          { id:3,  title:'Orea — Agência', category:'agency',    categoryLabel:'Agência',       tags:['Agência','Animação'],                year:'2024', desc:'Site editorial marcante para um estúdio de branding. Animações por rolagem e cursor personalizado.',                      img:'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&q=80', url:'curriculo.html' },
          { id:4,  title:'Vesta — Imobiliário',    category:'landing',   categoryLabel:'Landing page', tags:['Landing page','Imobiliário'],         year:'2024', desc:'Landing page focada em conversão para uma proptech entrando no mercado francês.',                                      img:'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80',  url:'curriculo.html' },
          { id:5,  title:'Arkio — SaaS Analytics', category:'saas',      categoryLabel:'SaaS',         tags:['SaaS','Painel','Figma'],           year:'2024', desc:'Painel de visualização de dados para uma plataforma B2B de analytics. Projetado para clareza com alta densidade de informação.',                img:'https://images.unsplash.com/photo-1581472723648-909f4851d4ae?w=700&q=80', url:'curriculo.html' },
          { id:6,  title:'Bloom — E-commerce',     category:'ecommerce', categoryLabel:'E-commerce',   tags:['E-commerce','Shopify'],               year:'2023', desc:'Tema Shopify customizado para uma marca de cosméticos sustentáveis, com abordagem mobile-first e foco em imagens de produto.',           img:'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=700&q=80',  url:'curriculo.html' },
          { id:7,  title:'Mira — App de Saúde',      category:'landing',   categoryLabel:'Landing page', tags:['Landing page','Saúde','Tailwind'],   year:'2023', desc:'Landing page de aplicativo para uma startup de bem-estar mental. Design acolhedor, acessível e com forte prova social.',                    img:'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80', url:'curriculo.html' },
          { id:8,  title:'Noto — Reposicionamento de Agência',  category:'agency',    categoryLabel:'Agência',       tags:['Agência','Reposicionamento'],                  year:'2023', desc:'Rebrand completo e site para uma agência de comunicação digital em Lyon.',                                                img:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80', url:'curriculo.html' },
          { id:9,  title:'Kova — E-commerce',      category:'ecommerce', categoryLabel:'E-commerce',   tags:['E-commerce','Figma'],                year:'2023', desc:'Redesign de página de produto e otimização de checkout para uma marca DTC de móveis. Reduziu abandono de carrinho em 18%.',         img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80',  url:'curriculo.html' },
        ],

        get visibleCount() {
          if (this.filter === 'all') return this.allProjects.length;
          return this.allProjects.filter(p => p.category === this.filter).length;
        },

        init() {
          this.dark = localStorage.getItem('theme') === 'dark'
            || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);

          window.addEventListener('scroll', () => {
            this.scrolled = window.scrollY > 20;
          }, { passive: true });

          this.$nextTick(() => {
            const obs = new IntersectionObserver(entries => {
              entries.forEach(e => {
                if (e.isIntersecting) {
                  e.target.classList.add('visible');
                  obs.unobserve(e.target);
                }
              });
            }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
            document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
          });
        }
      }
    }
