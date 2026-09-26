document.addEventListener('DOMContentLoaded', () => {

    // ── DADOS EMBUTIDOS (sem fetch, funciona com file://) ─────────
    const projetos = [
        {
            "id": "fastbuild",
            "name": "FastBuild",
            "subtitle": "Suite de ferramentas para aceleração de desenvolvimento",
            "description": "CRUD-CLI-Auto gera estruturas CRUD completas em Node.js seguindo padrão MVC, enquanto nxgo scaffolda templates admin Next.js responsivos com suporte a light/dark mode e API interceptors pré-configurados.",
            "status": "ativo",
            "tags": ["Node.js", "Next.js", "CLI", "MVC"],
            "features": [
                "Geração automática de CRUD",
                "Arquitetura MVC",
                "Scaffold de templates admin",
                "Light/Dark mode",
                "API interceptors",
                "Produtividade para desenvolvimento"
            ],
            "link":"https://fastbuild.lovable.app/"
        },
        {
            "id": "unizambeze-site",
            "name": "UniZambeze - Site Oficial",
            "subtitle": "Portal institucional universitário",
            "description": "Portal web institucional da Universidade UniZambeze com gestão de conteúdo dinâmico, integração de dados acadêmicos e interface otimizada para alunos e docentes. Em desenvolvimento com arquitetura robusta e escalável.",
            "status": "em_desenvolvimento",
            "tags": ["CI4", "MySQL", "PHP", "Responsive"],
            "features": [
                "Gestão de conteúdo dinâmico",
                "Integração acadêmica",
                "Interface responsiva",
                "Arquitetura escalável",
                "Portal institucional"
            ],
            "link":"#"
        },
        {
            "id": "oruma",
            "name": "ORUMA - Marketplace de Música",
            "subtitle": "Distribuição digital de música moçambicana",
            "description": "Plataforma de distribuição digital de música local moçambicana com sistema de pagamentos integrado (MPesa e Emola), reprodutor com preview em tempo real e download seguro. Infraestrutura completa de e-commerce musical.",
            "status": "ativo",
            "tags": ["CI4", "MySQL", "Payment API", "Audio Stream"],
            "features": [
                "Pagamento via MPesa",
                "Pagamento via Emola",
                "Streaming com preview",
                "Download seguro",
                "Marketplace musical",
                "E-commerce digital"
            ],
            "link":"https://oruma.numenor.pro/"
        },
        {
            "id": "farol",
            "name": "Farol - Platform DevOps",
            "subtitle": "Monitoramento inteligente com IA",
            "description": "Solução inteligente para monitoramento de containers e análise de logs com IA integrada. Detecta padrões de erro, sugere soluções automáticas e oferece terminal embarcado com ações pré-configuradas.",
            "status": "em_desenvolvimento",
            "tags": ["DevOps", "Docker", "AI", "Logs"],
            "features": [
                "Monitoramento de containers",
                "Análise inteligente de logs",
                "Sugestão automática de soluções",
                "Terminal embarcado",
                "Automação DevOps",
                "Detecção de padrões"
            ],
            "link":"#"
        }
        ,
        {
            "id": "SystemAGT",
            "name": "SystemAGT - Gestor Financeiro para MicroCreditos",
            "subtitle": "Sistema de gestão financeira para microcréditos",
            "description": "Plataforma de gestão financeira especializada em microcréditos, com funcionalidades de Gestao de Dividas,Garantias,Devedores etc., gerenciamento de portfólio e relatórios detalhados.",
            "status": "ativo",
            "tags": ["Financeiro", "MicroCreditos", "Análise de Risco"],
            "features": [
                "Análise de risco",
                "Gerenciamento de portfólio",
                "Relatórios detalhados",
                "Gestão de microcréditos"
            ],
            "link":"https://systemagt.duckdns.org/"
        },
        {
            "id": "Conversor",
            "name": "Conversor de Arquivos",
            "subtitle": "Ferramenta de conversão de formatos",
            "description": "Aplicação para conversão de arquivos entre diferentes formatos, com interface intuitiva e suporte para múltiplos tipos de arquivo.",
            "status": "ativo",
            "tags": ["Utilitário", "Conversão", "Arquivos"],
            "features": [
                "Conversão entre formatos",
                "Interface intuitiva",
                "Suporte a múltiplos tipos de arquivo"
            ],
            "link":"https://convert.encurt.be/"
        },
        {
            "id": "eventro",
            "name": "EVENTRO - Plataforma de Bilhetes",
            "subtitle": "Venda de bilhetes, controlo de entradas e cashless para eventos",
            "description": "Plataforma completa para eventos: venda de bilhetes por fases com controlo de lotação, bilhetes em PDF com QR code validados à entrada por scanner, pagamentos via M-Pesa e e-Mola, carteira cashless para consumos no evento e painel administrativo com finanças, relatórios, patrocinadores e gestão de stock.",
            "status": "ativo",
            "tags": ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
            "features": [
                "Venda de bilhetes por fases",
                "Bilhetes em PDF com QR code",
                "Validação por scanner à entrada",
                "Pagamento via M-Pesa e e-Mola",
                "Carteira cashless e carregamentos",
                "Painel admin com relatórios e finanças"
            ],
            "link":"https://eventro.kokwana.cloud/"
        },
        {
            "id": "findlink",
            "name": "FindLink - Prospeção de Clientes",
            "subtitle": "Leads, CRM e campanhas de WhatsApp com IA",
            "description": "Plataforma de prospeção que encontra negócios locais através da Google Places API e identifica os que ainda não têm website como oportunidades de venda. Cada lead recebe uma pontuação e entra num CRM, com campanhas de WhatsApp em que a IA (Gemini) escreve as mensagens e responde às conversas, passando para um humano quando necessário.",
            "status": "ativo",
            "tags": ["Next.js", "Node.js", "Prisma", "WhatsApp", "AI"],
            "features": [
                "Pesquisa de negócios por cidade e categoria",
                "Deteção de negócios sem website",
                "Pontuação de leads e CRM",
                "Campanhas de WhatsApp",
                "Respostas automáticas com IA",
                "Filas de envio com BullMQ e Redis"
            ],
            "link":"https://findlink.duckdns.org/"
        },
        {
            "id": "karaoke",
            "name": "Karaoke em Casa",
            "subtitle": "Transforma qualquer música em karaoke",
            "description": "Aplicação que transforma qualquer música em karaoke: carrega um MP3 ou cola um link do YouTube, a IA (Demucs) separa a voz do instrumental e a letra sincronizada vem do LRCLIB ou é transcrita com faster-whisper palavra a palavra. O palco acende a letra em tempo real no browser ou na TV, com voz guia opcional e ajuste de atraso.",
            "status": "ativo",
            "tags": ["Python", "FastAPI", "AI", "Docker"],
            "features": [
                "Separação de voz com Demucs",
                "Letra sincronizada palavra a palavra",
                "Transcrição com faster-whisper",
                "Download de YouTube e SoundCloud",
                "Voz guia e ajuste de atraso",
                "Modo palco para TV"
            ],
            "link":"https://kamusic.duckdns.org/"
        },
        {
            "id": "lojaCamisola",
            "name": "Jacket Masters - Loja Animada",
            "subtitle": "Landing page e loja de casacos com animações premium",
            "description": "Loja online de casacos com animações de alto nível: o tema da página muda com a cor do casaco em destaque, troca de produto em diagonal, grelha de coleção com revelação em cascata, vista rápida que expande a partir do cartão e casaco que voa para o carrinho. O vídeo de apresentação foi renderizado frame a frame com Playwright e ffmpeg.",
            "status": "em_desenvolvimento",
            "tags": ["Next.js", "GSAP", "Tailwind", "Animação"],
            "features": [
                "Tema que muda com a cor do produto",
                "Troca de produto em diagonal",
                "Reveal em cascata da coleção",
                "Vista rápida com GSAP Flip",
                "Animação de voar para o carrinho",
                "Preço por tamanho em MZN"
            ],
            "link":"#",
            "video":"lojaCamisola-demo.mp4",
            "poster":"lojaCamisola.png"
        }
    ];

    // ── CURSOR ────────────────────────────────────────────────────
    const cursor = document.getElementById('cursor');
    const dot    = document.getElementById('cursorDot');
    let mx = 0, my = 0, lx = 0, ly = 0;

    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    (function tick() {
        lx += (mx - lx) * .10;
        ly += (my - ly) * .10;
        cursor.style.left = lx + 'px';
        cursor.style.top  = ly + 'px';
        dot.style.left = mx + 'px';
        dot.style.top  = my + 'px';
        requestAnimationFrame(tick);
    })();

    document.addEventListener('mouseover', e => {
        const big = e.target.closest('a, button, .grid-icon');
        cursor.style.width       = big ? '50px' : '28px';
        cursor.style.height      = big ? '50px' : '28px';
        cursor.style.borderColor = big ? 'rgba(200,202,216,.7)' : 'rgba(200,202,216,.4)';
    });

    // ── MENU OVERLAY ──────────────────────────────────────────────
    const overlay = document.createElement('div');
    overlay.id = 'navOverlay';
    Object.assign(overlay.style, {
        position: 'fixed', inset: '0', background: '#1e2030', zIndex: '2000',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 10vw', opacity: '0', pointerEvents: 'none',
        transition: 'opacity 0.45s cubic-bezier(0.77,0,0.175,1)',
    });

    overlay.innerHTML = `
        <div style="position:absolute;top:0;left:0;right:0;padding:28px 36px;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:'Barlow';font-weight:900;color:rgba(200,202,216,.65);border:1.5px solid rgba(200,202,216,.2);border-radius:50%;width:44px;height:44px;display:flex;align-items:center;justify-content:center;">F</span>
            <div style="display:flex;align-items:center;gap:18px;">
                <span style="font-family:'Kode Mono',monospace;font-size:.72rem;color:rgba(200,202,216,.4);letter-spacing:.12em;">PT</span>
                <button id="closeMenu" style="background:none;border:none;cursor:none;color:rgba(200,202,216,.5);display:flex;align-items:center;">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
            </div>
        </div>
        <nav>
            <ul id="navList" style="list-style:none;padding:0;margin:0;">
                <li><span class="num">01</span><a href="index.html">Início</a></li>
                <li><span class="num">02</span><a href="projetos.html">Projetos</a></li>
                <li><span class="num">03</span><a href="sobre.html">Sobre</a></li>
                <li><span class="num">04</span><a href="contato.html">Contato</a></li>
            </ul>
            <div style="margin-top:40px;display:flex;gap:36px;">
                <a href="#" style="font-family:'Kode Mono',monospace;font-size:.82rem;color:rgba(200,202,216,.4);text-decoration:none;letter-spacing:.05em;">↗ instagram</a>
                <a href="#" style="font-family:'Kode Mono',monospace;font-size:.82rem;color:rgba(200,202,216,.4);text-decoration:none;letter-spacing:.05em;">↗ linkedin</a>
            </div>
        </nav>
    `;

    const navStyle = document.createElement('style');
    navStyle.textContent = `
        #navList li { display:flex; align-items:baseline; gap:6px; overflow:hidden; padding:2px 0; }
        #navList li .num { font-family:'Kode Mono',monospace; font-size:.72rem; color:rgba(200,202,216,.3); letter-spacing:.1em; }
        #navList li a {
            font-family:'Barlow',sans-serif; font-weight:900;
            font-size:clamp(3rem,8vw,7rem); text-transform:uppercase;
            color:rgba(240,242,255,.92); text-decoration:none; line-height:1;
            display:block; transform:translateY(110%);
            transition:color .3s, transform .65s cubic-bezier(0.16,1,0.3,1);
        }
        #navList li a:hover { color:rgba(200,202,216,.45); }
        #navOverlay.open #navList li:nth-child(1) a { transform:translateY(0); transition-delay:.05s; }
        #navOverlay.open #navList li:nth-child(2) a { transform:translateY(0); transition-delay:.10s; }
        #navOverlay.open #navList li:nth-child(3) a { transform:translateY(0); transition-delay:.15s; }
        #navOverlay.open #navList li:nth-child(4) a { transform:translateY(0); transition-delay:.20s; }
    `;
    document.head.appendChild(navStyle);
    document.body.appendChild(overlay);

    const menuToggle = document.getElementById('menuToggle');
    let menuOpen = false;

    function openMenu() {
        menuOpen = true;
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'all';
        overlay.classList.add('open');
        menuToggle.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(200,202,216,.7)" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
    }

    function closeMenu() {
        menuOpen = false;
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        overlay.classList.remove('open');
        menuToggle.innerHTML = `<span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>`;
        menuToggle.querySelectorAll('span').forEach(s => {
            s.style.cssText = 'width:4px;height:4px;background:#fff;border-radius:50%;display:block;';
        });
    }

    menuToggle.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
    document.getElementById('closeMenu').addEventListener('click', closeMenu);

    // ── LER ID DA URL ─────────────────────────────────────────────
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    // ── PALETAS POR PROJETO ───────────────────────────────────────
    const palettes = {
        'fastbuild':        { hero: 'linear-gradient(135deg,#1a2535,#0d1825)', blob: 'rgba(60,120,255,.12)' },
        'unizambeze-site':  { hero: 'linear-gradient(135deg,#1e2535,#141c30)', blob: 'rgba(80,160,255,.10)' },
        'oruma':            { hero: 'linear-gradient(135deg,#251520,#180d18)', blob: 'rgba(200,80,180,.12)'  },
        'farol':            { hero: 'linear-gradient(135deg,#151e20,#0d1a18)', blob: 'rgba(60,200,160,.10)' },
        'SystemAGT':        { hero: 'linear-gradient(135deg,#2a1e20,#1a1418)', blob: 'rgba(255,80,80,.12)'  },
        'Conversor':        { hero: 'linear-gradient(135deg,#201a25,#120d18)', blob: 'rgba(200,200,80,.12)' },
        'eventro':          { hero: 'linear-gradient(135deg,#221a2e,#140d1e)', blob: 'rgba(165,85,247,.14)' },
        'findlink':         { hero: 'linear-gradient(135deg,#132523,#0d1a1c)', blob: 'rgba(40,200,140,.12)' },
        'karaoke':          { hero: 'linear-gradient(135deg,#231530,#120c1e)', blob: 'rgba(240,80,180,.13)' },
        'lojaCamisola':     { hero: 'linear-gradient(135deg,#2e1a0d,#1c0f08)', blob: 'rgba(255,120,30,.14)' }
    };

    const statusLabels = {
        'ativo':             { label: 'Ativo',             cls: 'status-ativo'             },
        'em_desenvolvimento':{ label: 'Em Desenvolvimento', cls: 'status-em_desenvolvimento' },
    };

    // ── RENDERIZAR ────────────────────────────────────────────────
    const loader = document.getElementById('loader');

    setTimeout(() => {
        loader.classList.add('done');

        const projeto = projetos.find(p => p.id === id);

        if (!projeto) {
            document.getElementById('notFound').style.display = 'flex';
            return;
        }

        document.title = `${projeto.name} — Fernando`;

        // Hero
        const pal = palettes[projeto.id] || { hero: 'linear-gradient(135deg,#2a2d42,#1a1c2c)', blob: 'rgba(100,100,200,.08)' };
        const heroGrad = document.getElementById('heroGradient');
        heroGrad.style.setProperty('--hero-color', pal.hero);
        heroGrad.style.setProperty('--hero-blob',  pal.blob);
        document.getElementById('heroLabel').textContent = projeto.id.split('-')[0];

        // Status badge
        const st = statusLabels[projeto.status] || { label: projeto.status, cls: '' };
        const badge = document.getElementById('statusBadge');
        badge.className = `status-badge ${st.cls}`;
        badge.innerHTML = `<span class="dot"></span>${st.label}`;

        // Textos
        document.getElementById('projectName').textContent        = projeto.name;
        document.getElementById('projectSubtitle').textContent    = projeto.subtitle;
        document.getElementById('projectDescription').textContent = projeto.description;
        document.getElementById('projectStatusText').textContent  = st.label;

        // Tags
        const tagsWrap = document.getElementById('projectTags');
        projeto.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tag;
            tagsWrap.appendChild(span);
        });

        // Features
        const grid = document.getElementById('featuresGrid');
        projeto.features.forEach(f => {
            const div = document.createElement('div');
            div.className = 'feature-item';
            div.textContent = f;
            grid.appendChild(div);
        });
        // Link do projeto
        const link = document.getElementById('projectLink');
        link.href = projeto.link;
        link.target = "_blank";
        if (!projeto.link || projeto.link === '#') link.parentElement.style.display = 'none';

        // Vídeo de apresentação
        if (projeto.video) {
            const video = document.getElementById('projectVideo');
            video.src = projeto.video;
            if (projeto.poster) video.poster = projeto.poster;
            document.getElementById('videoSection').style.display = 'block';
        }


        // Próximo projeto
        const idx  = projetos.findIndex(p => p.id === id);
        const next = projetos[(idx + 1) % projetos.length];
        document.getElementById('nextProject').innerHTML = `
            <span class="next-label">próximo projeto</span>
            <a href="projeto-detalhe.html?id=${next.id}" class="next-name">
                ${next.name}
                <span class="next-arrow">→</span>
            </a>
        `;

        document.getElementById('projectContent').style.display = 'block';

    }, 900);

});