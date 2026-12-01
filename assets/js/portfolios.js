/*
 * ============================================================
 *  PORTFÓLIOS — edite aqui
 * ============================================================
 *  Cada portfólio aparece na dobra "Nossos Portfólios".
 *
 *  pdf      → caminho do PDF (coloque o arquivo na pasta /portfolios)
 *  foto     → caminho da foto do produto destaque
 *             (coloque em /assets/img/produtos). Deixe "" para mostrar
 *             a moldura de placeholder.
 *  produto  → nome do produto destaque mostrado na foto
 *  aPartirDe→ preço "a partir de" (número, ex.: 12.9). Deixe null
 *             para mostrar "R$ —".
 * ============================================================
 */
window.PORTFOLIOS = [
  {
    id: "corporativo",
    nome: "Corporativo",
    chamada: "para empresas",
    descricao:
      "Kits de boas-vindas, brindes para clientes e colaboradores, press kits e papelaria com a identidade da sua marca.",
    pdf: "portfolios/portfolio-corporativo.pdf",
    foto: "",
    produto: "Kit boas-vindas",
    aPartirDe: null,
  },
  {
    id: "cursos-mentorias",
    nome: "Cursos e Mentorias",
    chamada: "para educadores",
    descricao:
      "Apostilas, planners, kits de mentoria, pastas e cadernos que tornam a experiência do seu aluno inesquecível.",
    pdf: "portfolios/portfolio-cursos-e-mentorias.pdf",
    foto: "",
    produto: "Kit mentoria",
    aPartirDe: null,
  },
  {
    id: "sazonais",
    nome: "Brindes Sazonais e Datas",
    chamada: "para celebrar",
    descricao:
      "Mimos para Dia das Mães, Páscoa, Natal, Dia do Cliente e outras datas que aproximam a sua marca das pessoas.",
    pdf: "portfolios/portfolio-brindes-sazonais-e-datas.pdf",
    foto: "",
    produto: "Mimo de fim de ano",
    aPartirDe: null,
  },
];
