// Personal details and shared interface copy are configured here.
export const person = {
  name: 'Kássio Campos',
  role: 'Design gráfico · Segurança privada',
  photo: '/img/foto.jpeg',
  photoWidth: 1088,
  photoHeight: 1446,
  introduction: 'Meu nome é Kássio Campos. Sou uma pessoa curiosa, dedicada e que acredita que o conhecimento nunca é demais. Gosto de estudar diferentes áreas, adquirir novas experiências e aprender um pouco de tudo. Atualmente, tenho me dedicado ao design gráfico, buscando desenvolver minha criatividade, aprimorar minhas habilidades e transformar ideias em projetos. Também atuo na área de segurança privada, onde valorizo a responsabilidade, a disciplina e a atenção.',
  biography: [
    'Nos meus momentos livres, gosto de praticar o tiro esportivo, uma atividade que exige concentração, disciplina e precisão.',
    'Tenho como objetivo crescer profissionalmente, ampliar meus conhecimentos e contribuir para o desenvolvimento dos serviços da papelaria, especialmente na área de design e personalização.',
    'Acredito que cada habilidade adquirida representa uma nova oportunidade de evolução e que nunca devemos deixar de aprender.',
  ],
  interests: ['Estamparia', 'Serigrafia', 'Papelaria', 'Tiro esportivo'],
  portraitAlt: 'Kássio Campos em uma atividade de tiro esportivo.',
}

export const contacts = {
  instagram: 'https://www.instagram.com/presence_reserva',
  email: '',
  whatsapp: '5581996188097',
  whatsappLabel: '+55 (81) 99618-8097',
}

export const t = {
  nav: [['/', 'Início'], ['/projetos', 'Projetos'], ['/sobre', 'Sobre'], ['/contato', 'Contato']] as const,
  hero: {
    kicker: 'Portfólio · Identidade visual',
    title: ['Ideias que', 'ganham', 'presença.'],
    intro: person.introduction,
  },
  know: 'Conhecendo Kássio',
  interests: 'Interesses',
  port: {
    title: 'Projetos selecionados',
    text: 'Identidades visuais para TACTGEAR, TACTICA TECH, TA TC e KILL SHOT, com aplicações em espaços, embalagens e materiais impressos, e a direção de arte do site PREDADOR.',
    link: 'Ver todos os projetos',
  },
  open: 'Abrir projeto',
  pageProjects: 'Projetos',
  pageIntro: 'Identidades visuais, sistemas de marca, suas aplicações e direção de arte para web.',
  visit: 'Visitar o site',
  placeholder: 'Imagem a ser inserida',
  slotHelp: 'Arquivo esperado:',
  sections: { concept: 'Conceito', personality: 'Personalidade', audience: 'Público-alvo', direction: 'Direção criativa' },
  prev: 'Anterior', next: 'Próximo',
  notFound: { title: 'Página não encontrada', text: 'Essa página saiu do enquadramento.', back: 'Voltar ao início' },
  about: {
    title: 'Sobre', portrait: 'Kássio Campos em uma atividade de tiro esportivo.', more: 'Trajetória', pending: 'Informação ainda não fornecida.',
    blocks: [
      { title: 'Formação acadêmica', text: 'Informação ainda não fornecida.' },
      { title: 'Atuação profissional', text: 'Segurança privada.' },
      { title: 'Habilidades e ferramentas', text: 'Em desenvolvimento na área de design gráfico.' },
      { title: 'Áreas de interesse', text: 'Estamparia, serigrafia, papelaria e tiro esportivo.' },
    ],
    cv: 'Currículo em PDF (em breve)',
  },
  contact: { title: 'Contato', text: 'Entre em contato com Kássio Campos.', none: 'Os canais de contato serão divulgados em breve.' },
  footer: 'Todos os direitos reservados.', footNav: 'Navegação', contactTitle: 'Contato',
}
