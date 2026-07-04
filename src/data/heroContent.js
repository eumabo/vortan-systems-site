export const nav = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Vortan Oficina', href: '#vortan-oficina' },
  { label: 'Contato', href: '#contato' },
]

export const hero = {
  titleLines: ['TECNOLOGIA', 'QUE MOVE', 'OFICINAS', 'DE ALTO NÍVEL.'],
  paragraph:
    'A Vortan Systems desenvolve soluções inteligentes que transformam oficinas mecânicas em empresas organizadas, modernas e altamente produtivas.',
  primaryCta: 'Conheça a Vortan Oficina',
  secondaryCta: 'Agendar Demonstração',
  headerCta: 'Conheça o Sistema',
  badges: ['100% Online', 'Seguro', 'Rápido', 'Escalável'],
}

export const dashboard = {
  brand: 'Vortan Oficina',
  kpis: [
    { label: 'Faturamento do mês', value: 'R$ 84.320', delta: '+12,4%' },
    { label: 'Ordens em aberto', value: '37', delta: '+5' },
    { label: 'Ticket médio', value: 'R$ 612', delta: '+3,1%' },
  ],
  orders: [
    { id: '#4821', client: 'Marcos Ferreira', service: 'Revisão completa', status: 'Em andamento' },
    { id: '#4820', client: 'Ana Beatriz', service: 'Troca de embreagem', status: 'Aguardando peça' },
    { id: '#4819', client: 'Rafael Souza', service: 'Alinhamento', status: 'Concluído' },
  ],
  clients: [
    { name: 'Marcos Ferreira', vehicle: 'Civic 2022' },
    { name: 'Ana Beatriz', vehicle: 'Onix 2021' },
  ],
}

export const floatingCards = {
  budget: {
    title: 'Orçamento #0231',
    client: 'Marcos Ferreira',
    total: 'R$ 1.480,00',
    items: ['Pastilhas de freio', 'Óleo 5W30 sintético', 'Mão de obra'],
  },
  whatsapp: {
    contact: 'Oficina Vortan',
    messages: [
      { from: 'client', text: 'Meu carro já ficou pronto?' },
      { from: 'shop', text: 'Sim! Pode retirar até às 18h 👍' },
    ],
  },
  finance: {
    title: 'Faturamento',
    period: 'Últimos 7 dias',
    value: 'R$ 18.940',
    trend: '+9,8%',
  },
}
