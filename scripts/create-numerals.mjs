import fs from 'node:fs';
import opentype from 'opentype.js';
const bytes = fs.readFileSync('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff');
const font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
const glyphs = {};
for (const char of '0123456789 ') {
  const glyph = font.charToGlyph(char);
  let start = [0, 0];
  const outline = glyph.path.commands.map(c => {
    if (c.type === 'M') { start = [c.x, c.y]; return 'm ' + c.x + ' ' + c.y; }
    if (c.type === 'L') return 'l ' + c.x + ' ' + c.y;
    if (c.type === 'Q') return 'q ' + c.x + ' ' + c.y + ' ' + c.x1 + ' ' + c.y1;
    if (c.type === 'C') return 'b ' + c.x + ' ' + c.y + ' ' + c.x1 + ' ' + c.y1 + ' ' + c.x2 + ' ' + c.y2;
    if (c.type === 'Z') return 'l ' + start.join(' ');
    return '';
  }).join(' ');
  glyphs[char] = { ha: glyph.advanceWidth, x_min: glyph.xMin ?? 0, x_max: glyph.xMax ?? 0, o: outline };
}
fs.mkdirSync('src/three', { recursive: true });
fs.mkdirSync('public/licenses', { recursive: true });
fs.writeFileSync('src/three/numerals.json', JSON.stringify({ glyphs, familyName: 'Midnight Numerals (Cormorant derivative)', ascender: font.ascender, descender: font.descender, underlinePosition: -100, underlineThickness: 50, boundingBox: { yMin: font.descender, yMax: font.ascender, xMin: 0, xMax: 2000 }, resolution: font.unitsPerEm, original_font_information: { license: 'SIL Open Font License 1.1; see public/licenses/Cormorant.txt' } }));
fs.copyFileSync('node_modules/@fontsource/cormorant-garamond/LICENSE', 'public/licenses/Cormorant.txt');
console.log('Generated locally hosted 3D numeral outlines.');
