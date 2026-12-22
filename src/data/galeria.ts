// Álbuns da galeria. Para incluir uma foto: coloque o arquivo em public/images/galeria/
// e adicione uma linha no álbum certo. A primeira foto de cada álbum é a capa.
// sensitive: true mostra o aviso de imagem sensível antes de abrir o álbum.

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Album {
  id: string;
  title: string;
  text: string;
  sensitive?: boolean;
  images: GalleryImage[];
}

export const albums: Album[] = [
  {
    id: 'curativos',
    title: 'Curativos',
    text: 'Curativos e coberturas feitos em casa, com material estéril.',
    sensitive: true,
    images: [
      { src: '/images/galeria/curativo-em-atendimento.webp', alt: 'Elis de Sá realizando curativo em domicílio' },
      { src: '/images/galeria/curativo-paciente-acamada.webp', alt: 'Curativo em paciente acamada em casa' },
      { src: '/images/galeria/curativo-membro-inferior.webp', alt: 'Curativo em membro inferior com técnica estéril' },
      { src: '/images/galeria/curativo-pe-domicilio.webp', alt: 'Curativo com cobertura protetora no pé' },
      { src: '/images/galeria/enfaixamento-compressivo-perna.webp', alt: 'Enfaixamento compressivo de perna' },
      { src: '/images/galeria/troca-fixacao-sne.webp', alt: 'Troca de fixação de sonda nasoenteral (SNE), antes e depois' }
    ]
  },
  {
    id: 'feridas',
    title: 'Feridas',
    text: 'Acompanhamento de feridas e evolução do tratamento em casa.',
    sensitive: true,
    images: [
      { src: '/images/galeria/ferida-pe-lesao.webp', alt: 'Pé com curativo feito em casa e materiais do atendimento' },
      { src: '/images/galeria/ferida-evolucao-tratamento.webp', alt: 'Evolução de lesão em tratamento domiciliar' },
      { src: '/images/galeria/curativo-ferida-pe.webp', alt: 'Tratamento de ferida no pé em domicílio' },
      { src: '/images/galeria/ferida-ulcera-pe.webp', alt: 'Úlcera no pé em acompanhamento' }
    ]
  },
  {
    id: 'taping',
    title: 'Taping e procedimentos',
    text: 'Taping na gestação e no pós-parto, furo de orelha humanizado e medicação em casa.',
    images: [
      { src: '/images/galeria/taping-gestacional.webp', alt: 'Taping gestacional para alívio lombar' },
      { src: '/images/galeria/taping-gestacional-etapas.webp', alt: 'Etapas de aplicação do taping gestacional' },
      { src: '/images/galeria/taping-pos-cesarea.webp', alt: 'Taping pós-cesárea aplicado em domicílio' },
      { src: '/images/galeria/taping-pos-parto-antes-depois.webp', alt: 'Abdômen antes e depois do taping pós-parto' },
      { src: '/images/galeria/taping-pos-parto-7-dias.webp', alt: 'Resultado do taping pós-parto após 7 dias' },
      { src: '/images/galeria/taping-abdominal-pos-parto.webp', alt: 'Taping abdominal no pós-parto' },
      { src: '/images/galeria/taping-pos-parto-abdominal.webp', alt: 'Taping terapêutico abdominal no pós-parto' },
      { src: '/images/galeria/furo-de-orelha-bebe.webp', alt: 'Furo de orelha humanizado em bebê' },
      { src: '/images/galeria/furo-de-orelha-humanizado.webp', alt: 'Furo de orelha humanizado com brincos de titânio' },
      { src: '/images/galeria/soroterapia-domiciliar.webp', alt: 'Soroterapia (hidratação intravenosa) em domicílio' },
      { src: '/images/galeria/medicacao-intravenosa-domicilio.webp', alt: 'Medicação intravenosa em domicílio' },
      { src: '/images/galeria/acesso-venoso-domicilio.webp', alt: 'Acesso venoso para medicação em casa' }
    ]
  },
  {
    id: 'ferramentas',
    title: 'Ferramentas de trabalho',
    text: 'O material que vai até a sua casa, separado para cada atendimento.',
    images: [
      { src: '/images/galeria/ferramentas-caixa-materiais.webp', alt: 'Caixa de materiais Elis de Sá' },
      { src: '/images/galeria/ferramentas-preparo-materiais.webp', alt: 'Materiais separados antes do atendimento' },
      { src: '/images/galeria/ferramentas-kit-furo-orelha.webp', alt: 'Kit para furo de orelha humanizado' },
      { src: '/images/galeria/ferramentas-malas-atendimento.webp', alt: 'Malas de atendimento domiciliar prontas no carro' }
    ]
  }
];
