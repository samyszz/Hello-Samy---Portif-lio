// Todo o conteúdo do site fica aqui. Para editar textos, projetos ou
// experiências, mexa só neste arquivo. Cada texto tem versão pt e en.

export const contato = {
  email: 'samyraalves2107@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samyra-alves-a8a0bb195',
  github: 'https://github.com/samyszz',
  whatsapp:
    'https://api.whatsapp.com/send/?phone=5511983724022&text=Ol%C3%A1%2C+Vim+pelo+seu+Portif%C3%B3lio%2C+e+gostaria+de+mais+informa%C3%A7%C3%B5es.',
  cv: './cv/SamyraAlves_CV.pdf',
};

// categorias usadas no filtro de projetos
export const categorias = [
  { id: 'todos', pt: 'Todos', en: 'All' },
  { id: 'trabalho', pt: 'No trabalho', en: 'At work' },
  { id: 'faculdade', pt: 'Faculdade e ETEC', en: 'College' },
  { id: 'competicao', pt: 'Feiras e hackathons', en: 'Fairs & hackathons' },
  { id: 'pessoal', pt: 'Pessoais e freelas', en: 'Personal & freelance' },
];

// cor: uma das cores da paleta (blue, purple, cyan, yellow, coral, lilac, indigo)
// logo: arquivo em public/img/projects (opcional)
// prints: lista de imagens em public/img/prints (opcional) — aparecem no detalhe do projeto
export const projetos = [
  {
    id: 'elo-materno',
    prints: ['elo-materno-1.jpg', 'elo-materno-2.jpg', 'elo-materno-3.jpg', 'elo-materno-4.jpg', 'elo-materno-5.jpg', 'elo-materno-6.jpg'],
    nome: 'Elo Materno',
    destaque: true,
    cat: 'faculdade',
    cor: 'purple',
    ano: '2026',
    papel: { pt: 'Projeto Integrador, em grupo', en: 'Capstone project, team of 5' },
    resumo: {
      pt: 'Plataforma que conecta mães a vagas, cursos, comunidade e profissionais parceiros, com a Elô, uma assistente virtual com voz.',
      en: 'A platform that connects mothers to jobs, courses, community and partner professionals, with Elô, a voice-enabled virtual assistant.',
    },
    detalhes: {
      pt: [
        'Painéis separados para mães, parceiros, advogadas, psicólogas e administração.',
        'Assistente Elô com IA (Gemini via Cloudflare Workers) e voz própria, protegida contra prompts que tentem expor a área administrativa.',
        'Redesign do painel de administração e melhorias visuais em toda a plataforma.',
        'Artigo aprovado no 9º EnGeTec, com apresentação oral, e parcerias com o Instituto Mulher em Construção e o Instituto Rede Mulher Empreendedora.',
      ],
      en: [
        'Separate dashboards for mothers, partners, lawyers, psychologists and admins.',
        'Elô, an AI assistant (Gemini on Cloudflare Workers) with its own voice, hardened against prompts that try to expose the admin area.',
        'Redesigned the admin dashboard and polished the UI across the platform.',
        'Paper accepted at the 9th EnGeTec with an oral presentation; partnerships with two women-focused nonprofits.',
      ],
    },
    stack: ['Angular', 'TypeScript', 'Cloudflare Workers', 'Gemini API', 'UML'],
    links: [],
  },
  {
    id: 'icelera-certificados',
    prints: ['icelera-certificados-1.jpg', 'icelera-certificados-2.jpg', 'icelera-certificados-3.jpg', 'icelera-certificados-4.jpg'],
    nome: 'iCelera Certificados',
    destaque: true,
    cat: 'trabalho',
    cor: 'blue',
    ano: '2026',
    papel: { pt: 'Feito no estágio na iCelera', en: 'Built during my iCelera internship' },
    resumo: {
      pt: 'Sistema que emite os certificados dos treinamentos de clientes: o certificado só sai depois que a pessoa é aprovada no questionário do equipamento.',
      en: 'Issues customer training certificates, only after the trainee passes the quiz for their equipment.',
    },
    detalhes: {
      pt: [
        'Perfis de técnico e coordenador, com login e permissões diferentes.',
        'Questionário por equipamento que libera o certificado só quando a pessoa é aprovada.',
        'Assinatura digital automática pelo Autentique, com webhook e fluxo no n8n.',
        'Front em HTML, CSS e JavaScript, back-end em Node/Express, publicado na Vercel.',
      ],
      en: [
        'Technician and coordinator roles with separate logins and permissions.',
        'Per-equipment quiz that unlocks the certificate only on a passing score.',
        'Automatic digital signature via Autentique, with a webhook and an n8n flow.',
        'Vanilla HTML/CSS/JS front end, Node/Express back end, deployed on Vercel.',
      ],
    },
    stack: ['JavaScript', 'Node.js', 'Express', 'n8n', 'Autentique API', 'Vercel'],
    links: [{ pt: 'Código no GitHub', en: 'Code on GitHub', url: 'https://github.com/samyszz/IceleraCertificados' }],
  },
  {
    id: 'bebeconforto',
    prints: ['bebeconforto-1.jpg', 'bebeconforto-2.jpg', 'bebeconforto-3.jpg'],
    nome: 'BebeConforto',
    destaque: true,
    cat: 'faculdade',
    cor: 'cyan',
    ano: '2026',
    papel: { pt: 'Fatec, do back-end ao app', en: 'College project, back end to mobile' },
    resumo: {
      pt: 'Loja de produtos para bebês com API própria, site em Angular e app em React Native consumindo a mesma API.',
      en: 'A baby-products store with its own API, an Angular website and a React Native app on the same API.',
    },
    detalhes: {
      pt: [
        'API REST em Java com Spring Boot, PostgreSQL e Spring Security.',
        'Documentação da API com Swagger (OpenAPI) e envio de e-mails.',
        'Front-end web em Angular.',
        'App em React Native com login e cadastro de cliente integrados à API.',
      ],
      en: [
        'REST API in Java with Spring Boot, PostgreSQL and Spring Security.',
        'API docs with Swagger (OpenAPI) and transactional e-mail.',
        'Angular web front end.',
        'React Native app with login and sign-up wired to the API.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Angular', 'React Native'],
    links: [{ pt: 'Código no GitHub', en: 'Code on GitHub', url: 'https://github.com/samyszz/BebeConforto' }],
  },
  {
    id: 'rumo',
    prints: ['rumo-1.jpg', 'rumo-2.jpg', 'rumo-3.jpg'],
    nome: 'R.U.M.O',
    destaque: true,
    cat: 'competicao',
    cor: 'yellow',
    ano: '2025',
    logo: 'logorumo.png',
    papel: { pt: 'TCC da ETEC', en: 'High-school capstone' },
    resumo: {
      pt: 'Rede Unificada de Mobilidade e Orientação: reúne ferramentas e informações para imigrantes e refugiados recém-chegados ao Brasil.',
      en: 'A hub of tools and information for immigrants and refugees who have just arrived in Brazil.',
    },
    detalhes: {
      pt: [
        'Centraliza documentos, serviços e orientações em um só lugar, com linguagem acessível.',
        'Apresentado no Hackateen, na Feira de Ciências da UNIFESP e na FETEPS Virtual.',
        'Deu origem ao L.A.R, a versão feita para o Hackateen.',
      ],
      en: [
        'Gathers documents, services and guidance in one place, in plain language.',
        'Presented at Hackateen, the UNIFESP Science Fair and FETEPS Virtual.',
        'Spun off L.A.R, the Hackateen version.',
      ],
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { pt: 'Abrir o site', en: 'Open the site', url: 'https://redeunificadademobilidadeeorientacao.netlify.app/' },
      { pt: 'Código no GitHub', en: 'Code on GitHub', url: 'https://github.com/samyszz/RUMO' },
    ],
  },
  {
    id: 'manual-icelera',
    prints: ['manual-icelera-1.jpg', 'manual-icelera-2.jpg', 'manual-icelera-3.jpg'],
    nome: 'Manual de Suporte iCelera',
    cat: 'trabalho',
    cor: 'indigo',
    ano: '2026',
    papel: { pt: 'Feito no estágio na iCelera', en: 'Built during my iCelera internship' },
    resumo: {
      pt: 'Manual web dos equipamentos para a equipe de suporte, com perfis de coordenador e técnico e um assistente que responde só a partir da base de conhecimento.',
      en: 'Web manual for the support team, with coordinator and technician roles and an assistant that answers only from the knowledge base.',
    },
    detalhes: {
      pt: [
        'Perfis de coordenador e técnico.',
        'Assistente de IA restrito a uma base de conhecimento, para não inventar respostas.',
      ],
      en: ['Coordinator and technician roles.', 'AI assistant restricted to a curated knowledge base, so it never makes answers up.'],
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'IA'],
    links: [],
  },
  {
    id: 'galeria-suporte',
    prints: ['galeria-suporte-1.jpg', 'galeria-suporte-2.jpg', 'galeria-suporte-3.jpg'],
    nome: 'Galeria do Suporte',
    cat: 'trabalho',
    cor: 'lilac',
    ano: '2026',
    papel: { pt: 'Feito no estágio na iCelera', en: 'Built during my iCelera internship' },
    resumo: {
      pt: 'Página que reúne tudo o que o suporte usa no dia a dia: slides de treinamento, sistemas internos e acessos rápidos.',
      en: 'One page with everything the support team uses daily: training slides, internal tools and quick links.',
    },
    detalhes: {
      pt: ['Slider com as capas dos slides de treinamento.', 'Prévias dos sistemas do suporte e blocos de acesso rápido.'],
      en: ['Slider with training deck covers.', 'Previews of the support tools and quick-access blocks.'],
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [],
  },
  {
    id: 'marina-advocacia',
    prints: ['marina-advocacia-1.jpg', 'marina-advocacia-2.jpg', 'marina-advocacia-3.jpg'],
    nome: 'Marina Alves Advocacia',
    cat: 'pessoal',
    cor: 'coral',
    ano: '2026',
    papel: { pt: 'Site e painel para uma advogada', en: 'Website and dashboard for a lawyer' },
    resumo: {
      pt: 'Site de advocacia com painel onde a própria advogada publica, edita e exclui artigos que aparecem no site.',
      en: 'A law-office site with a dashboard where the lawyer publishes, edits and deletes the articles shown on the site.',
    },
    detalhes: {
      pt: ['Landing page com carrossel de artigos.', 'Painel com editor de artigos e login.', 'Angular com renderização no servidor (SSR) e Firebase.'],
      en: ['Landing page with an article carousel.', 'Dashboard with an article editor and login.', 'Angular with server-side rendering and Firebase.'],
    },
    stack: ['Angular', 'Firebase', 'Tailwind', 'SSR'],
    links: [{ pt: 'Código no GitHub', en: 'Code on GitHub', url: 'https://github.com/samyszz/MarinaAlvesAdvogada' }],
  },
  {
    id: 'biblioteca-memorias',
    prints: ['biblioteca-memorias-1.jpg', 'biblioteca-memorias-2.jpg', 'biblioteca-memorias-3.jpg', 'biblioteca-memorias-4.jpg'],
    nome: 'Meu Livro de Memórias',
    cat: 'pessoal',
    cor: 'coral',
    ano: '2026',
    papel: { pt: 'Projeto pessoal', en: 'Personal project' },
    resumo: {
      pt: 'Álbum digital para guardar momentos em capítulos coloridos, com fotos, anotações e páginas que viram como um livro.',
      en: 'A digital album that keeps memories in colourful chapters, with photos, notes and flipbook-style pages.',
    },
    detalhes: {
      pt: ['Login e dados no Firebase, fotos no Cloudinary.', 'Animação de folhear páginas com Framer Motion.', 'Favoritos e lixeira para recuperar o que foi apagado.'],
      en: ['Firebase auth and storage, photos on Cloudinary.', 'Page-flip animation with Framer Motion.', 'Favourites and a trash bin to restore deleted items.'],
    },
    stack: ['React', 'Tailwind', 'Firebase', 'Framer Motion'],
    links: [{ pt: 'Código no GitHub', en: 'Code on GitHub', url: 'https://github.com/samyszz/Biblioteca-de-Memorias' }],
  },
  {
    id: 'track-mach',
    nome: 'Track Mach',
    cat: 'competicao',
    cor: 'cyan',
    ano: '2025',
    logo: 'trackmach.png',
    papel: { pt: 'CNIT 2025', en: 'CNIT 2025' },
    resumo: {
      pt: 'Arquitetura IoT para monitorar máquinas portuárias e prever falhas antes que elas parem a operação.',
      en: 'An IoT architecture that monitors port machinery and predicts failures before they stop operations.',
    },
    detalhes: {
      pt: ['Monitoramento contínuo de equipamentos com sensores.', 'Foco em manutenção preditiva para reduzir custos com manutenção corretiva.'],
      en: ['Continuous sensor-based equipment monitoring.', 'Predictive maintenance to cut corrective-maintenance costs.'],
    },
    stack: ['IoT', 'HTML', 'CSS', 'JavaScript'],
    links: [{ pt: 'Abrir o site', en: 'Open the site', url: 'https://imaginative-kelpie-344992.netlify.app/' }],
  },
  {
    id: 'lar',
    nome: 'L.A.R',
    cat: 'competicao',
    cor: 'yellow',
    ano: '2025',
    logo: 'logo_lar.png',
    papel: { pt: 'Hackateen', en: 'Hackateen' },
    resumo: {
      pt: 'Lugar de Acolhimento e Recomeço: a versão do R.U.M.O criada para o Hackateen.',
      en: 'A place of welcome and new beginnings: the Hackateen version of R.U.M.O.',
    },
    detalhes: { pt: ['Desenvolvido em equipe durante o Hackateen.'], en: ['Built as a team during Hackateen.'] },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ pt: 'Abrir o site', en: 'Open the site', url: 'https://hackateen-tawny.vercel.app/' }],
  },
  {
    id: 'alfaplay',
    nome: 'AlfaPlay',
    cat: 'faculdade',
    cor: 'purple',
    ano: '2025',
    logo: 'alfaplaylogo.png',
    papel: { pt: 'ETEC', en: 'Technical school' },
    resumo: {
      pt: 'Plataforma que gera histórias infantis com IA, pensada para crianças neurodivergentes e com deficiência.',
      en: 'Generates children’s stories with AI, designed for neurodivergent and disabled kids.',
    },
    detalhes: {
      pt: ['Interfaces adaptáveis e suporte a leitores de tela.', 'Front-end e back-end separados.', 'A API de IA está desligada, então o código é a melhor forma de ver o projeto.'],
      en: ['Adaptive interfaces and screen-reader support.', 'Separate front end and back end.', 'The AI API is offline, so the code is the best way to see it.'],
    },
    stack: ['JavaScript', 'IA', 'Acessibilidade'],
    links: [
      { pt: 'Código do front', en: 'Front-end code', url: 'https://github.com/samyszz/Alfaplayfrontend' },
      { pt: 'Código do back', en: 'Back-end code', url: 'https://github.com/samyszz/AlfaPlayBackend' },
    ],
  },
  {
    id: 'manga-mania',
    prints: ['manga-mania-1.jpg', 'manga-mania-2.jpg'],
    nome: 'Manga Mania',
    cat: 'faculdade',
    cor: 'blue',
    ano: '2025',
    logo: 'mangamania.png',
    papel: { pt: 'ETEC', en: 'Technical school' },
    resumo: { pt: 'Site de leitura de mangá com modo claro e escuro, pensado para quem lê.', en: 'A manga reading site with light and dark modes, built around the reader.' },
    detalhes: { pt: ['Interface focada em leitura.', 'Tema claro e escuro.'], en: ['Reading-first interface.', 'Light and dark themes.'] },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ pt: 'Abrir o site', en: 'Open the site', url: 'https://mangamaniaaaaaaa.netlify.app/' }],
  },
  {
    id: 'costa-alves',
    prints: ['costa-alves-1.jpg'],
    nome: 'Costa Alves',
    cat: 'pessoal',
    cor: 'indigo',
    ano: '2025',
    logo: 'logocostaalves.png',
    papel: { pt: 'Site institucional', en: 'Business website' },
    resumo: { pt: 'Site institucional de um escritório de advocacia.', en: 'Website for a law office.' },
    detalhes: { pt: ['Site institucional responsivo.'], en: ['Responsive business website.'] },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ pt: 'Abrir o site', en: 'Open the site', url: 'https://costaalves.netlify.app/' }],
  },
  {
    id: 'floural',
    nome: 'Floural Boutique',
    cat: 'pessoal',
    cor: 'lilac',
    ano: '2025',
    logo: 'lofoflouraboutique.png',
    papel: { pt: 'Simulação de e-commerce', en: 'E-commerce mock-up' },
    resumo: { pt: 'Simulação de loja virtual de perfumaria.', en: 'A mock online perfume store.' },
    detalhes: { pt: ['Vitrine de produtos e carrinho.'], en: ['Product listing and cart.'] },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ pt: 'Abrir o site', en: 'Open the site', url: 'https://flouralboutique.netlify.app' }],
  },
];

export const experiencias = [
  {
    quando: { pt: 'dez/2026 – atual', en: 'Dec 2026 – present' },
    cargo: { pt: 'Estagiária de informática', en: 'IT intern' },
    lugar: 'Prodesp',
    texto: { pt: 'Atividades do estágio:', en: 'Internship activities:' },
    itens: {
      pt: [
        'Apoio na criação de scripts para corrigir problemas em grande volume.',
        'Execução de scripts de teste para validar código novo e alterações no sistema.',
        'Análises estatísticas do comportamento dos clientes no software das centrais de atendimento.',
        'Uso do Alfresco para armazenamento de documentos, do GitLab e do sistema de Gestão de Demandas.',
      ],
      en: [
        'Helping write scripts that fix problems at scale.',
        'Running test scripts to validate new code and system changes.',
        'Statistical analysis of customer behaviour in the contact-centre software.',
        'Working with Alfresco for document storage, GitLab and the demand-management system.',
      ],
    },
    atual: true,
  },
  {
    quando: { pt: 'jun/2026 – dez/2026', en: 'Jun 2026 – Dec 2026' },
    cargo: { pt: 'Estagiária de suporte técnico', en: 'Technical support intern' },
    lugar: 'iCelera',
    texto: {
      pt: 'Atendo clientes do software iCelera Nano, preparo treinamentos (montagem 10-20, touca de EEG, polissonografia e Apneia Care) e criei três sistemas internos para o time: emissão de certificados, manual de suporte e galeria de utilidades.',
      en: 'Support customers of the iCelera Nano software, prepare training sessions for EEG and sleep-study equipment, and built three internal tools for the team: certificate issuing, a support manual and a utilities hub.',
    },
  },
  {
    quando: { pt: 'até jun/2026', en: 'Until Jun 2026' },
    cargo: { pt: 'Planejamento', en: 'Planning' },
    lugar: 'Desintec',
    texto: { pt: 'Organização de dados e análise de informações no setor de planejamento.', en: 'Data organisation and analysis in the planning department.' },
  },
  {
    quando: { pt: '2022 – 2023', en: '2022 – 2023' },
    cargo: { pt: 'Auxiliar administrativa', en: 'Administrative assistant' },
    lugar: 'Correios',
    texto: { pt: 'Rotinas administrativas e apoio a processos internos.', en: 'Administrative routines and internal process support.' },
  },
];

export const formacao = [
  {
    quando: '2026 – 2027',
    curso: { pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', en: 'Associate degree in Systems Analysis and Development' },
    lugar: 'Fatec Ipiranga',
  },
  {
    quando: '2023 – 2025',
    curso: { pt: 'Técnico em Desenvolvimento de Sistemas (AMS)', en: 'Technical diploma in Systems Development' },
    lugar: 'Etec de Heliópolis',
  },
];

export const conquistas = [
  { pt: 'Artigo do Elo Materno aprovado no 9º EnGeTec, com apresentação oral', en: 'Elo Materno paper accepted at the 9th EnGeTec, oral presentation' },
  { pt: 'Track Mach apresentado no CNIT 2025', en: 'Track Mach presented at CNIT 2025' },
  { pt: 'R.U.M.O no Hackateen, na Feira de Ciências da UNIFESP e na FETEPS Virtual', en: 'R.U.M.O at Hackateen, the UNIFESP Science Fair and FETEPS Virtual' },
];

export const skills = [
  { grupo: { pt: 'Front-end', en: 'Front end' }, cor: 'blue', itens: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Angular', 'React Native', 'Tailwind', 'Bootstrap'] },
  { grupo: { pt: 'Back-end e dados', en: 'Back end & data' }, cor: 'purple', itens: ['Java + Spring Boot', 'Node + Express', 'Python', 'SQL', 'PostgreSQL', 'Firebase', 'APIs REST'] },
  { grupo: { pt: 'Ferramentas', en: 'Tools' }, cor: 'cyan', itens: ['Git e GitHub', 'Vercel', 'Netlify', 'Cloudflare Workers', 'n8n', 'Notion', 'Canva', 'Astah (UML)'] },
  { grupo: { pt: 'Produto e UX', en: 'Product & UX' }, cor: 'coral', itens: ['Prototipação', 'Acessibilidade', 'Fluxos de usuário', 'Design systems', 'Testes de software'] },
];

export const processo = [
  { pt: 'Entender o problema', en: 'Understand the problem', d: { pt: 'Quem usa, o que trava hoje e o que precisa mudar.', en: 'Who uses it, what blocks them, what must change.' } },
  { pt: 'Pesquisar referências', en: 'Research', d: { pt: 'O que já existe e o que dá pra fazer melhor.', en: 'What exists and what can be done better.' } },
  { pt: 'Estruturar a solução', en: 'Structure the solution', d: { pt: 'Fluxos, telas e dados antes do código.', en: 'Flows, screens and data before code.' } },
  { pt: 'Desenvolver', en: 'Build', d: { pt: 'Entregas pequenas, sempre funcionando.', en: 'Small, always-working increments.' } },
  { pt: 'Testar e melhorar', en: 'Test and improve', d: { pt: 'Ouvir quem usa e ajustar.', en: 'Listen to users and iterate.' } },
];
