// Tabela única de valores (Suzano e região). Altere aqui e o site inteiro atualiza.
export const technicalServices = [
  { title: "Aferição de sinais vitais", cat: "medicacao", price: "R$ 30" },
  { title: "Administração de medicamentos injetáveis", cat: "medicacao", price: "R$ 30" },
  { title: "Troca de fixação de SNE", cat: "sondas", price: "R$ 35" },
  { title: "Banho em RN", cat: "gestacao", price: "R$ 40" },
  { title: "Curativo limpo", cat: "curativos", price: "R$ 45" },
  { title: "Retirada de pontos", cat: "curativos", price: "R$ 50" },
  { title: "Aferição de glicemia capilar", cat: "medicacao", price: "R$ 55" },
  { title: "Ausculta de BCF", cat: "gestacao", price: "R$ 60" },
  { title: "Administração de medicamentos intravenosos", cat: "medicacao", price: "R$ 60" },
  { title: "Curativo infectado", cat: "curativos", price: "R$ 80" },
  { title: "Limpeza de cânula endotraqueal", cat: "sondas", price: "R$ 80" },
  { title: "Troca de bolsa de colostomia/ileostomia", cat: "curativos", price: "R$ 80" },
  { title: "Antibioticoterapia", cat: "medicacao", price: "R$ 80" },
  { title: "Banho no leito", cat: "cuidados", price: "R$ 90" },
  { title: "Soroterapia (hidratação intravenosa)", cat: "medicacao", price: "R$ 100" },
  { title: "Sondagem vesical de alívio", cat: "sondas", price: "R$ 120" },
  { title: "Cuidados puerperais", cat: "gestacao", price: "R$ 170" },
  { title: "Sondagem vesical de demora", cat: "sondas", price: "R$ 170" },
  { title: "Taping terapêutico", cat: "gestacao", price: "R$ 210" },
  { title: "Furo de orelha humanizado", cat: "gestacao", price: "R$ 349" },
  { title: "Aspiração traqueal e vias aéreas superiores", cat: "sondas", price: "R$ 45" }
];

export const categories = [
  { id: "gestacao", title: "Gestação, pós-parto e bebê" },
  { id: "curativos", title: "Curativos e feridas" },
  { id: "medicacao", title: "Medicação, soro e sinais vitais" },
  { id: "sondas", title: "Sondas e vias aéreas" },
  { id: "cuidados", title: "Cuidados no leito" }
];

// Os mais procurados: aparecem na página inicial.
export const featuredPrices = ["Ausculta de BCF", "Taping terapêutico", "Cuidados puerperais", "Curativo limpo", "Furo de orelha humanizado"];
