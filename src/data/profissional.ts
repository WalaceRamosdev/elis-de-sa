// Ano em que a Elis começou no Hospital das Clínicas.
// O site calcula os anos de experiência a partir dele: em 2026 = 7 anos, em 2027 = 8 anos...
// O número também é recalculado no navegador do visitante (ver Layout.astro),
// então ele muda sozinho na virada do ano, mesmo sem publicar o site de novo.
export const inicioHC = 2019;
export const anosHC = new Date().getFullYear() - inicioHC;
