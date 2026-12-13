// Todo o conteúdo do site fica neste arquivo. Para mudar um texto, link ou dado
// de contato, edite aqui: os componentes e o SEO leem daqui.

export const site = {
  // Endereço final do site (sem barra no fim). Usado em canonical, sitemap e Open Graph.
  url: 'https://portfoliovitoralmeida.netlify.app',
  name: 'Vitor Almeida',
  role: 'Engenheiro de software',
  whatsapp: '5565992738553',
  phoneDisplay: '(65) 99273-8553',
  email: 'vial.almeida@icloud.com',
  linkedin: 'https://www.linkedin.com/in/vitor-almeida-bb7934236/',
  github: 'https://github.com/Vitor2008',
  // Código do Google Search Console (meta tag "google-site-verification"). Vazio = não aparece.
  googleSiteVerification: '',
  available: true,
} as const

export const seo = {
  title: 'Automação de processos, sistemas sob medida e IA | Vitor Almeida',
  description:
    'Sistemas sob medida, automação de processos, integrações e agentes de IA para empresas pararem de perder horas com trabalho manual. Atendo todo o Brasil.',
  keywords: [
    'automação de processos',
    'inteligência artificial para empresas',
    'criação de sistemas sob medida',
    'integração de sistemas',
    'agentes de IA',
    'desenvolvedor de software',
    'criação de sites',
    'consultoria em desenvolvimento de software',
  ],
}
export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const defaultWhatsappText =
  'Olá, Vitor. Vi seu site e quero conversar sobre um projeto para a minha empresa.'

export const nav = [
  { href: '#diagnostico', label: 'Faça a conta' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Como trabalho' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

export const hero = {
  title: 'Quanto custa o trabalho manual que a sua empresa ainda faz?',
  painLead: 'Agora mesmo, tem alguém aí',
  // Cada dor riscada no título tem uma cena no painel ao lado: entrada, automação e resultado.
  pains: [
    {
      text: 'lançando nota fiscal na mão',
      title: 'Nota fiscal lançada sem digitar',
      steps: [
        { text: 'Nota chega por e-mail', detail: 'PDF enviado pelo fornecedor' },
        { text: 'IA lê fornecedor, valor e vencimento', detail: 'R$ 1.840,00, vence dia 15' },
        { text: 'Lançada no financeiro', detail: 'Pronta para aprovação' },
      ],
    },
    {
      text: 'copiando dados de uma planilha para outra',
      title: 'Planilhas que se atualizam sozinhas',
      steps: [
        { text: 'Vendas registradas na loja', detail: '12 linhas novas' },
        { text: 'Dados conferidos e padronizados', detail: 'Sem copiar e colar' },
        { text: 'Estoque e financeiro atualizados', detail: 'Na mesma hora' },
      ],
    },
    {
      text: 'respondendo a mesma pergunta no WhatsApp',
      title: 'Dúvida respondida na hora',
      steps: [
        { text: 'Cliente pergunta do pedido', detail: '"Meu pedido já saiu?"' },
        { text: 'Sistema localiza o pedido', detail: 'Pedido 2087, em rota de entrega' },
        { text: 'Resposta enviada no WhatsApp', detail: '"Saiu às 14h10 e chega hoje."' },
      ],
    },
    {
      text: 'montando o relatório do mês',
      title: 'Relatório pronto no dia 1º',
      steps: [
        { text: 'Mês fechado', detail: 'Dia 1º, às 7h' },
        { text: 'Números reunidos de todos os sistemas', detail: 'Vendas, estoque e financeiro' },
        { text: 'Relatório enviado à diretoria', detail: 'Em PDF e no painel' },
      ],
    },
    {
      text: 'conferindo pedido por pedido',
      title: 'Pedidos conferidos em segundos',
      steps: [
        { text: 'Pedidos do dia recebidos', detail: '37 pedidos' },
        { text: 'Conferência com estoque e preço', detail: 'Regra por regra, sem cansar' },
        { text: 'Só as exceções chegam a você', detail: '2 divergências sinalizadas' },
      ],
    },
  ],
  lead: 'Eu construo sistemas sob medida, automações e agentes de IA que assumem a parte repetitiva do trabalho. Sua equipe para de digitar e volta a atender, vender e decidir.',
  facts: [
    'Primeira conversa sem compromisso',
    'Escopo, prazo e valor por escrito antes de começar',
    'Suporte depois que o sistema entra no ar',
  ],
}

export const diagnostic = {
  title: 'Faça a conta do trabalho manual.',
  lead: 'Três números bastam para ter uma ordem de grandeza. Mexa nos controles com a realidade da sua empresa.',
  pains: [
    'A mesma informação é digitada em mais de um lugar',
    'Relatórios são montados na mão',
    'Erros de digitação viram retrabalho',
    'Só uma pessoa sabe como o processo funciona',
    'Cliente fica sem resposta fora do horário',
    'Ninguém sabe o número certo sem abrir a planilha',
  ],
  note: 'Conta: pessoas × horas por semana × 4,33 semanas × custo da hora (custo mensal ÷ 220 h). É uma estimativa. Nem tudo compensa automatizar, e na conversa eu digo o que compensa e o que não.',
}
export const flow = {
  title: 'O problema raramente é falta de sistema. É sistema que não conversa.',
  before:
    'Hoje a mesma informação é digitada duas, três vezes. Alguém copia da planilha para o sistema, do sistema para o e-mail, e torce para não errar.',
  after:
    'Com automação, o dado entra uma vez e chega sozinho aonde precisa. Sua equipe para de digitar e volta a decidir.',
  sources: ['Planilhas', 'WhatsApp', 'E-mail', 'ERP', 'Notas fiscais'],
  outcomes: ['Painel ao vivo', 'Relatório pronto', 'Cliente avisado', 'Financeiro em dia'],
  hub: ['Automação', 'e IA'],
  friction: ['digitado duas vezes', 'copiar e colar', 'relatorio_final_v3.xlsx', 'esqueceram de avisar'],
}

export const services = [
  {
    id: 'automacao',
    title: 'Automação de processos',
    text: 'Rotinas que hoje dependem de alguém lembrar passam a rodar sozinhas: lançamentos, conferências, relatórios, cobranças e avisos.',
    examples: [
      'Conferência e lançamento automático de notas fiscais',
      'Relatórios que chegam prontos, no dia e na hora certos',
      'Aprovações com registro de quem fez o quê',
    ],
  },
  {
    id: 'ia',
    title: 'Inteligência artificial aplicada',
    text: 'Agentes de IA que leem documentos, respondem perguntas sobre os dados da empresa e executam tarefas dentro dos seus sistemas, com limites claros do que podem fazer.',
    examples: [
      'Assistente que consulta seu banco de dados em linguagem natural',
      'Leitura e classificação de PDFs, notas e contratos',
      'Primeiro atendimento no WhatsApp, com passagem para uma pessoa',
    ],
  },
  {
    id: 'sistemas',
    title: 'Sistemas sob medida',
    text: 'Quando nenhum software pronto encaixa no seu processo, eu desenho e construo o seu: sistema web, painel de gestão, aplicativo e API.',
    examples: [
      'Controle de ponto com reconhecimento facial',
      'Plataformas para várias empresas, com assinatura mensal',
      'Painéis de indicadores para a gestão',
    ],
  },
  {
    id: 'integracao',
    title: 'Integração de sistemas',
    text: 'Ligo ERP, plataformas, bancos de dados e serviços externos por API, para a informação parar de ser redigitada entre um sistema e outro.',
    examples: [
      'ERPs como SAP e TOTVS',
      'Meios de pagamento e cobrança recorrente',
      'Rotinas agendadas com log de erros e reprocessamento',
    ],
  },
  {
    id: 'sites',
    title: 'Sites e lojas virtuais',
    text: 'Sites institucionais, landing pages e lojas virtuais rápidos, bem posicionados no Google e pensados primeiro para o celular.',
    examples: [
      'Landing page para campanha ou lançamento',
      'Cardápio digital e loja com pedido no WhatsApp',
      'Site institucional com SEO técnico',
    ],
  },
  {
    id: 'consultoria',
    title: 'Consultoria e suporte',
    text: 'Um engenheiro experiente para destravar sua equipe: revisão de arquitetura, diagnóstico de lentidão, plano para sair de um sistema legado e suporte contínuo.',
    examples: [
      'Diagnóstico de sistema legado e plano de migração',
      'Deploy automatizado com Docker, CI/CD e Azure',
      'Suporte e evolução mensal do que já está no ar',
    ],
  },
]

export const projects = [
  {
    id: 'marcai',
    name: 'Marcaí',
    kind: 'Controle de ponto por reconhecimento facial',
    text: 'Um tablet na entrada registra o ponto pelo rosto do colaborador. O gestor confere, aprova e exporta tudo em um painel web. Se a internet cair, o tablet continua registrando e sincroniza depois.',
    points: [
      'Ponto registrado pelo rosto, sem crachá nem senha',
      'Funciona offline e sincroniza sozinho',
      'Várias empresas no mesmo sistema, com dados isolados',
      'Exportação para Excel e backup automático',
    ],
  },
  {
    id: 'eventos',
    name: 'Gestão de Eventos',
    kind: 'Inscrição, check-in, hospedagem e caixa de eventos',
    text: 'Do link de inscrição ao fechamento das contas. A organização vê quem pagou, faz o check-in na recepção, distribui os quartos arrastando os nomes e fecha o caixa do evento sem abrir uma planilha.',
    points: [
      'Inscrição pública com controle de vagas e pagamentos',
      'Check-in com a situação de cada pessoa na tela',
      'Montagem de quartos e escalas da equipe',
      'Cantina, despesas e prestação de contas',
    ],
  },
  {
    id: 'easydelivery',
    name: 'Easy Delivery',
    kind: 'Delivery e loja online para várias empresas',
    text: 'Cada empresa ganha sua loja pública e um painel próprio. O restaurante recebe pedidos pelo cardápio digital. O varejo vende com variações, estoque e envio para todo o Brasil. A assinatura da plataforma é cobrada no cartão, todo mês.',
    points: [
      'Dois modos de operação: restaurante e marketplace',
      'Taxa de entrega calculada pela distância',
      'Assinatura recorrente no cartão',
      'Quadro de pedidos por etapa, do novo ao entregue',
    ],
  },
  {
    id: 'mentoria',
    name: 'Mentor IA',
    kind: 'Plataforma de estudos para concursos com IA',
    text: 'O candidato envia o edital em PDF e a IA organiza o resto: separa as disciplinas, monta o plano de estudos em um quadro e gera simulados no estilo da banca. Um painel mostra a evolução por matéria.',
    points: [
      'Leitura do edital em PDF por IA',
      'Simulados gerados por disciplina',
      'Quadro de estudos e cronômetro',
      'Painel de desempenho',
    ],
  },
]

export const eventShots = [
  {
    id: 'checkin',
    label: 'Check-in',
    alt: 'Tela de check-in do sistema de gestão de eventos, com inscritos, pagamentos e presença',
  },
  {
    id: 'quartos',
    label: 'Quartos',
    alt: 'Tela de montagem de quartos, com as pessoas distribuídas por chalé',
  },
  {
    id: 'financeiro',
    label: 'Contas',
    alt: 'Tela de prestação de contas, com entradas, despesas e saldo do evento',
  },
  {
    id: 'cantina',
    label: 'Cantina',
    alt: 'Tela da cantina, com produtos, estoque e a venda em andamento',
  },
]

export const moreProjects = [
  {
    name: 'SISo',
    text: 'Sistema de gestão para clínicas odontológicas, da agenda ao atendimento.',
  },
  {
    name: 'Use Lavie',
    text: 'Loja virtual com carrinho em que o pedido chega direto no WhatsApp da loja.',
  },
]
export const steps = [
  {
    title: 'Conversa',
    text: 'Você me conta como a operação funciona hoje e onde ela trava. Eu pergunto bastante. Sem compromisso.',
  },
  {
    title: 'Proposta',
    text: 'Escopo, prazo e valor por escrito. Você sabe o que vai receber e quando, antes de começar.',
  },
  {
    title: 'Construção',
    text: 'Entregas curtas e frequentes. Você acompanha o sistema funcionando, não uma apresentação de slides.',
  },
  {
    title: 'Implantação e suporte',
    text: 'Coloco no ar, treino quem vai usar e continuo por perto para corrigir e evoluir.',
  },
]

export const about = {
  statement:
    'Eu não começo pela tecnologia. Começo por quem faz o trabalho todos os dias e pelo que trava essa pessoa.',
  pillars: [
    {
      title: 'Primeiro a dor, depois a solução',
      text: 'Antes de propor qualquer coisa, quero ver o processo acontecendo: quem faz, em que tela, quanto tempo leva e onde costuma dar errado. Pergunto bastante e devolvo o que entendi por escrito, sem jargão. Muitas vezes a solução é menor do que parecia: ligar dois sistemas que você já tem, em vez de comprar um terceiro.',
      points: [
        'Converso com quem executa, não só com quem gerencia',
        'Ataco primeiro o gargalo que mais custa',
        'Se não compensa automatizar, eu digo',
      ],
    },
    {
      title: 'Engenharia feita para durar',
      text: 'Sistema bom é o que continua funcionando daqui a três anos, com outra pessoa dando manutenção. Por isso eu cuido do que não aparece na tela: arquitetura simples, banco de dados bem modelado, testes automatizados, controle de acesso, backup e publicação sem susto.',
      points: [
        'Do banco de dados à interface, back-end e front-end',
        'Integrações com registro de erro e reprocessamento',
        'Testes automatizados e deploy contínuo',
        'Dados isolados por empresa e backup automático',
      ],
    },
    {
      title: 'IA onde ela dá resultado',
      text: 'Uso inteligência artificial todos os dias, de dois jeitos. No meu processo, ela acelera a escrita e a revisão de código, e eu reviso e testo tudo o que entra no projeto. No seu negócio, ela entra onde há leitura e decisão repetitiva: ler documentos, classificar pedidos, responder dúvidas e consultar dados em linguagem natural.',
      points: [
        'Agentes com limites claros do que podem fazer',
        'Registro de cada ação, para conferência',
        'Uma pessoa aprova o que é sensível',
        'Começo por um caso pequeno e mensurável',
      ],
    },
  ],
  education: [
    { title: 'Pós-graduação em Engenharia de Software', where: 'Faculdade Líbano, 2026' },
    { title: 'Pós-graduação em Ciência de Dados e Inteligência Artificial', where: 'Faculdade Líbano, 2026' },
    { title: 'MBA em Tecnologia para Negócios: AI, Data Science e Big Data', where: 'Faculdade Líbano, 2026' },
    { title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', where: 'Estácio, 2024' },
  ],
  certifications: [
    'Programação de Algoritmos Escaláveis',
    'Programação para Internet',
    'Programação para Dispositivos Móveis',
    'Introdução ao DevOps',
    'Ninja do Delivery',
  ],
  stack: [
    { area: 'Back-end', items: ['C#', '.NET', 'ASP.NET', 'Node.js', 'NestJS', 'APIs REST'] },
    { area: 'Front-end', items: ['React', 'TypeScript', 'Vite', 'PWA'] },
    { area: 'Dados', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Entity Framework', 'Prisma'] },
    { area: 'IA', items: ['Agentes de IA', 'LLMs', 'Leitura de documentos', 'Reconhecimento facial'] },
    { area: 'Infraestrutura', items: ['Docker', 'Linux', 'Azure', 'CI/CD', 'Git', 'Hangfire'] },
  ],
}

export const faq = [
  {
    q: 'Quanto custa desenvolver um sistema ou uma automação?',
    a: 'Depende do tamanho do problema. Depois da primeira conversa eu envio uma proposta com escopo, prazo e valor fechados. Projetos maiores são divididos em etapas, para você ver resultado cedo e decidir se continua.',
  },
  {
    q: 'Como funciona o atendimento?',
    a: 'Reuniões por vídeo e acompanhamento pelo WhatsApp. A cada entrega você vê o sistema funcionando, não uma apresentação. Atendo empresas de todo o Brasil.',
  },
  {
    q: 'Minha empresa já tem um sistema. Dá para automatizar sem trocar tudo?',
    a: 'Na maioria dos casos, sim. Boa parte do meu trabalho é integrar o que você já usa: ERP, planilhas, banco de dados e ferramentas de atendimento. Trocar de sistema só entra na conversa se ele for o problema.',
  },
  {
    q: 'Como a inteligência artificial ajuda minha empresa na prática?',
    a: 'Em tarefas repetitivas que envolvem leitura e decisões simples: ler notas e contratos, classificar pedidos, responder dúvidas frequentes e consultar dados da empresa em linguagem natural. Eu começo por um caso pequeno e mensurável antes de ampliar.',
  },
  {
    q: 'E depois que o sistema está no ar?',
    a: 'Eu continuo junto. Ofereço suporte e evolução mensal, com monitoramento, correções e melhorias.',
  },
]

export const contact = {
  title: 'Me conta o que está travando a sua operação.',
  lead: 'Uma mensagem basta para começar. Eu respondo com perguntas, não com um orçamento genérico.',
  needs: ['Automação', 'Inteligência artificial', 'Sistema sob medida', 'Site ou loja', 'Integração', 'Ainda não sei'],
}
