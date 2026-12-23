// Catálogo LYRA cargado desde las fotos del dueño.
// PROVISIONAL: precios, stock, disciplina, nivel de soporte y textos de tela/ajuste/cuidado
// son valores de ejemplo hasta que el dueño confirme los reales (editables desde /admin).
const urls = import.meta.glob('../assets/products/*.jpg', { eager: true, query: '?url', import: 'default' })
const img = (key) => urls[`../assets/products/${key}.jpg`]

const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const stock = (n = 6) => Object.fromEntries(SIZES.map((s) => [s, n]))
// [archivo de imagen, nombre del color, hex aproximado]
const c = (key, name, hex) => ({ name, hex, images: [img(key)], stock: stock() })

const FIT = 'Corte ajustado true-to-size. Si estás entre dos tallas, elige la menor para mayor compresión o la mayor para mayor comodidad.'
const CARE = 'Lavar a máquina en frío (30°C) del revés con colores similares. No usar suavizante ni lejía. Secar al aire. No planchar sobre estampados.'
const FABRIC = 'Tejido deportivo elástico, suave y de secado rápido. Composición exacta próximamente.'

// [nombre, categoría, disciplinas, soporte, precio ₡, descripción, ajuste, colores]
const base = [
  ['Suéter Aria', 'Chaquetas', ['Pilates', 'Gym', 'Casual'], 'Bajo', 24500, 'Chaqueta ajustada de cierre completo, cuello alto, costuras de contraste que marcan la cintura y agujero para el pulgar en la manga.', FIT,
    [c('ari-gris', 'Gris', '#A5A5A8'), c('ari-celeste', 'Celeste', '#A9DCF5'), c('ari-borgona', 'Borgoña', '#7A2B3F'), c('ari-rosa', 'Rosa', '#F4CFD6')]],
  ['Short Impulso', 'Shorts', ['Running', 'Gym'], 'Medio', 14500, 'Short de cintura elástica ancha con interior tipo licra, bolsillo lateral con cierre y logo LYRA.', FIT,
    [c('imp-gris-oscuro', 'Gris Oscuro', '#5E5F5E')]],
  ['Top Vita', 'Tops', ['Pilates', 'Casual'], 'Bajo', 12500, 'Top tipo bandeau de dos colores con tirantes anchos y logo LYRA al frente.', FIT,
    [c('vtt-gris-crema', 'Gris / Crema', '#6F7685'), c('vtt-cafe-crema', 'Café / Crema', '#6B3A2A'), c('vtt-negro-gris-a', 'Negro / Gris (A)', '#55575A'), c('vtt-negro-gris-b', 'Negro / Gris (B)', '#1A1A1A')]],
  ['Short Vita', 'Shorts', ['Gym', 'Pilates', 'Casual'], 'Medio', 13500, 'Short ajustado tipo biker de dos colores, con paneles laterales de contraste y panel trasero en forma de corazón.', FIT,
    [c('vts-gris-crema', 'Gris / Crema', '#8A90A0'), c('vts-cafe-crema', 'Café / Crema', '#74483A'), c('vts-negro-gris-a', 'Negro / Gris (A)', '#55575A'), c('vts-negro-gris-b', 'Negro / Gris (B)', '#111111')]],
  ['Enterizo Aura', 'Enterizos', ['Gym', 'Casual'], 'Medio', 22500, 'Enterizo corto ajustado con tirantes finos regulables y costura en V en la cadera.', FIT,
    [c('aur-gris', 'Gris', '#55565A'), c('aur-azul', 'Azul', '#2850B0')]],
  ['Top Nova', 'Bras deportivos', ['Gym', 'Running'], 'Medio', 13500, 'Top deportivo de espalda abierta tipo racerback, con cuello redondo.', FIT,
    [c('nov-palo-rosa', 'Palo Rosa', '#F0D9D0'), c('nov-negro', 'Negro', '#121212'), c('nov-amarillo', 'Amarillo', '#F5E58A')]],
  ['Top Versa', 'Tops', ['Pilates', 'Casual', 'Gym'], 'Bajo', 13500, 'Top corto de tirantes anchos con escote en V al frente, espalda redonda y costuras de contraste.', FIT,
    [c('tvs-gris', 'Gris', '#8E8E92'), c('tvs-crema', 'Crema', '#EFE6D6'), c('tvs-gris-claro', 'Gris Claro', '#D9D7D2')]],
  ['Licra Livia', 'Pantalones', ['Pilates', 'Casual'], 'Bajo', 22500, 'Pantalón de pierna ancha con pretina alta y ancha, costura en V trasera y logo LYRA en la cintura.', 'Corte holgado de pierna ancha, pretina alta. Si estás entre dos tallas, elige la menor para un ajuste más marcado en la cintura.',
    [c('liv-azul-navy', 'Azul Navy', '#2A2C4A'), c('liv-rosa', 'Rosa', '#F3D3D9'), c('liv-crema', 'Crema', '#E9E0D0'), c('liv-negro', 'Negro', '#121212'), c('liv-cafe', 'Café', '#6B3F2E')]],
  ['Blusa Tempo', 'Tops', ['Casual', 'Gym'], 'Bajo', 12500, 'Blusa corta de manga corta y cuello redondo, con líneas blancas laterales y logo LYRA.', FIT,
    [c('bte-azul-blanco', 'Azul / Blanco', '#3F6396'), c('bte-negro-blanco', 'Negro / Blanco', '#141414')]],
  ['Top Nexo', 'Bras deportivos', ['Gym', 'Running'], 'Alto', 16500, 'Top deportivo con tirantes cruzados en la espalda y escote redondo, para entrenamientos de mayor impacto.', FIT,
    [c('nex-gris-claro', 'Gris Claro', '#DAD7D2'), c('nex-verde-salvia', 'Verde Salvia', '#C7D3AD')]],
  ['Licra Versa', 'Shorts', ['Gym', 'Running', 'Casual'], 'Medio', 15500, 'Short ajustado de tiro alto con dos bolsillos laterales, costura en V trasera y logo LYRA en la cintura.', FIT,
    [c('lvr-verde-salvia', 'Verde Salvia', '#C3D1A5')]],
  ['Licra Forma', 'Leggings', ['Pilates', 'Gym', 'Casual'], 'Medio', 19500, 'Licra de tiro alto con pretina ancha, costura en V trasera y logo LYRA en la cintura.', FIT,
    [c('for-negro', 'Negro', '#121212'), c('for-gris-grafito', 'Gris Grafito', '#4A4D4B'), c('for-gris-claro', 'Gris Claro', '#A9A394')]],
]

export const catalogProducts = () =>
  base.map(([name, category, discipline, support, price, description, fit, colors], i) => ({
    id: 'lyra-' + (i + 1), name, category, discipline, support, price, description, fit, care: CARE, fabric: FABRIC,
    sold: 0, active: true, createdAt: Date.now() - i * 86400000 * 3, colors,
  }))
