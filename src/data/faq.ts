import { anosHC, inicioHC } from './profissional';
// Perguntas frequentes: aparecem na página inicial e no Schema (FAQPage) para Google e IAs.
export const faq = [
  {
    q: 'Quanto custa a ausculta de BCF em casa em Suzano?',
    a: 'A ausculta dos batimentos do bebê (BCF) custa R$ 60 por atendimento em Suzano e região. A Elis vai até a sua casa com o aparelho e explica cada etapa.'
  },
  {
    q: 'O que é o taping terapêutico e quanto custa?',
    a: 'São fitas elásticas aplicadas na pele para aliviar dor lombar e inchaço na gestação ou dar suporte ao abdômen no pós-parto. A aplicação custa R$ 210.'
  },
  {
    q: 'Quais cidades a Elis atende?',
    a: 'Suzano, Mogi das Cruzes, Poá, Itaquaquecetuba, Ferraz de Vasconcelos e Itaquera. Os valores da tabela valem para Suzano e região; para outras cidades o deslocamento é combinado antes.'
  },
  {
    q: 'A Elis faz curativo de ferida em casa?',
    a: 'Sim. Curativo limpo custa R$ 45 e curativo infectado R$ 80. Ela também acompanha a evolução de feridas e faz troca de bolsa de colostomia e de fixação de sonda.'
  },
  {
    q: 'Como funciona o furo de orelha humanizado?',
    a: 'O furo é feito em casa pela enfermeira, com material estéril. O valor é R$ 349.'
  },
  {
    q: 'Quem é a enfermeira Elis de Sá?',
    a: `Elis de Sá é enfermeira obstétrica e assistencial (COREN-SP 599056/EO), com ${anosHC} anos de experiência no Hospital das Clínicas (desde ${inicioHC}) de São Paulo e especialização em Enfermagem Obstétrica e Ginecológica pelo Einstein.`
  },
  {
    q: 'Como agendar um atendimento?',
    a: 'Pelo WhatsApp (11) 98621-4894, de segunda a sábado, das 8h às 20h. Informe o serviço e o bairro para receber o horário disponível.'
  }
];
