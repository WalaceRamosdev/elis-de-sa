// Ano em que a Elis começou no Hospital das Clínicas.
// O site calcula os anos de experiência a partir dele: em 2026 = 6 anos, em 2027 = 7 anos (sobe todo 1º de janeiro)...
// O número também é recalculado no navegador do visitante (ver Layout.astro),
// então ele muda sozinho na virada do ano, mesmo sem publicar o site de novo.
export const inicioHC = 2020;
export const anosHC = new Date().getFullYear() - inicioHC;
