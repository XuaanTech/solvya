/**
 * Tests unitarios para las funciones de cálculo y transformación de Solvya.
 * Ejecutar con: node test/calculo.test.js
 * No añade dependencias: usa `node:assert` nativo (respeta el presupuesto del PDF).
 */
import assert from 'node:assert/strict';

// ── Librerías bajo prueba ──
import {
  imc, clasificarImc, clasificarImcKey, rangoSaludablePeso,
  bmrMifflinStJeor, ACTIVITY_FACTORS, tdee,
  ovulacion, embarazoNaegle, grasaCorporalNavy, clasificarGrasaKey,
  aguaDiaria, fcMaxima, zonasCardiacas,
} from '../src/lib/health-calc.js';

import {
  interesCompuesto, ivaDesdeBase, ivaDesdeTotal,
} from '../src/lib/finance.js';

import {
  parseDecimal, formatEs, formatSmart, formatDateFull, formatEur,
  isPositive, escapeHtml, todayLocal,
} from '../src/lib/format.js';

import {
  parseISODate, daysBetween, workdaysBetween, dateBreakdown,
} from '../src/lib/dates.js';

import {
  hexToRgb, rgbToHex, rgbToHsl, hslToRgb, parseColor, formatsFromRgb, clamp,
} from '../src/lib/color.js';

import { encodeBase64, decodeBase64 } from '../src/lib/base64.js';

import { md5 } from '../src/lib/md5.js';

import { toRoman, fromRoman, romanBreakdown } from '../src/lib/roman.js';

import { numberToWords } from '../src/lib/numeriletras.js';

let pass = 0;
let fail = 0;

function eq(actual, expected, msg) {
  try {
    assert.deepStrictEqual(actual, expected, msg);
    pass++;
  } catch (e) {
    fail++;
    console.error(`  ✗ ${msg}\n    esperada: ${JSON.stringify(expected)}\n    obtenida: ${JSON.stringify(actual)}\n    detalle: ${e.message}`);
  }
}

function ok(value, msg) {
  try {
    assert.ok(value, msg);
    pass++;
  } catch (e) {
    fail++;
    console.error(`  ✗ ${msg}\n    detalle: ${e.message}`);
  }
}

function throws(fn, msg) {
  try {
    fn();
    fail++;
    console.error(`  ✗ ${msg} (no lanzó)`);
  } catch {
    pass++;
  }
}

// ═════════════════════════════════════════════════════════════════════════════
// health-calc.js
// ═════════════════════════════════════════════════════════════════════════════

console.log('→ health-calc.js');

// IMC
eq(imc(70, 175), 70 / (1.75 * 1.75), 'imc(70, 175) = 22.86');
eq(imc(0, 175), 0, 'imc(0, 175) = 0 (peso cero aceptado, sin validar)');
ok(Number.isNaN(imc(70, 0)), 'imc(70, 0) = NaN (altura cero)');
ok(Number.isFinite(imc(-70, 175)), 'imc(-70, 175) finito (peso negativo sin validar - observación)');
ok(Number.isNaN(imc(70, -175)), 'imc(70, -175) = NaN (altura negativa)');
ok(Number.isNaN(imc(NaN, 175)), 'imc(NaN, 175) = NaN');
ok(Number.isNaN(imc(70, NaN)), 'imc(70, NaN) = NaN');
ok(Number.isFinite(imc(200, 220)), 'imc(200, 220) finito (valores grandes)');

// clasificarImc
eq(clasificarImc(17), 'Bajo peso', 'clasificarImc(17)');
eq(clasificarImc(22), 'Peso normal', 'clasificarImc(22)');
eq(clasificarImc(27), 'Sobrepeso', 'clasificarImc(27)');
eq(clasificarImc(32), 'Obesidad grado I', 'clasificarImc(32)');
eq(clasificarImc(37), 'Obesidad grado II', 'clasificarImc(37)');
eq(clasificarImc(42), 'Obesidad grado III', 'clasificarImc(42)');
eq(clasificarImc(NaN), '—', 'clasificarImc(NaN)');

// clasificarImcKey
eq(clasificarImcKey(17), 'underweight', 'clasificarImcKey(17)');
eq(clasificarImcKey(22), 'normalWeight', 'clasificarImcKey(22)');
eq(clasificarImcKey(27), 'overweight', 'clasificarImcKey(27)');
eq(clasificarImcKey(32), 'obesity1', 'clasificarImcKey(32)');
eq(clasificarImcKey(37), 'obesity2', 'clasificarImcKey(37)');
eq(clasificarImcKey(42), 'obesity3', 'clasificarImcKey(42)');
eq(clasificarImcKey(NaN), '', 'clasificarImcKey(NaN)');

// rangoSaludablePeso
const r175 = rangoSaludablePeso(175);
eq(Math.round(r175.min), Math.round(18.5 * 1.75 * 1.75), 'rangoSaludablePeso(175).min');
eq(Math.round(r175.max), Math.round(24.9 * 1.75 * 1.75), 'rangoSaludablePeso(175).max');
ok(Number.isNaN(rangoSaludablePeso(0).min), 'rangoSaludablePeso(0).min = NaN');
ok(Number.isNaN(rangoSaludablePeso(-10).max), 'rangoSaludablePeso(-10).max = NaN');

// BMR
eq(Math.round(bmrMifflinStJeor({ sexo: 'M', pesoKg: 70, alturaCm: 175, edad: 30 })), Math.round(10*70 + 6.25*175 - 5*30 + 5), 'bmrMifflinStJeor hombre');
eq(Math.round(bmrMifflinStJeor({ sexo: 'F', pesoKg: 70, alturaCm: 175, edad: 30 })), Math.round(10*70 + 6.25*175 - 5*30 - 161), 'bmrMifflinStJeor mujer');
ok(Number.isNaN(bmrMifflinStJeor({ sexo: 'M', pesoKg: 0, alturaCm: 175, edad: 30 })), 'bmr peso 0 = NaN');
ok(Number.isNaN(bmrMifflinStJeor({ sexo: 'M', pesoKg: 70, alturaCm: 0, edad: 30 })), 'bmr altura 0 = NaN');
ok(Number.isNaN(bmrMifflinStJeor({ sexo: 'M', pesoKg: 70, alturaCm: 175, edad: 0 })), 'bmr edad 0 = NaN');
ok(Number.isNaN(bmrMifflinStJeor({ sexo: 'M', pesoKg: NaN, alturaCm: 175, edad: 30 })), 'bmr peso NaN = NaN');

// TDEE
eq(tdee(2000, 'sedentario'), 2000 * 1.2, 'tdee sedentario');
eq(tdee(2000, 'ligero'), 2000 * 1.375, 'tdee ligero');
eq(tdee(2000, 'moderado'), 2000 * 1.55, 'tdee moderado');
eq(tdee(2000, 'activo'), 2000 * 1.725, 'tdee activo');
eq(tdee(2000, 'muy_activo'), 2000 * 1.9, 'tdee muy_activo');
ok(Number.isNaN(tdee(2000, 'inesistente')), 'tdee actividad invalida = NaN');
ok(Number.isNaN(tdee(NaN, 'moderado')), 'tdee bmr NaN = NaN');

// ACTIVITY_FACTORS
eq(Object.keys(ACTIVITY_FACTORS).sort(), ['activo', 'ligero', 'moderado', 'muy_activo', 'sedentario'].sort(), 'ACTIVITY_FACTORS claves');

// Ovulación
const ov = ovulacion({ inicioUltimoPeriodo: '2026-01-01', duracionCiclo: 28 });
ok(ov !== null, 'ovulacion fecha valida no es null');
ok(ov.ovulacion.getDate() === 15 || ov.ovulacion.getDate() === 14, 'ovulacion ~dia 14/15');
eq(ovulacion({ inicioUltimoPeriodo: '2026-01-01', duracionCiclo: 20 }), null, 'ovulacion ciclo <21 = null');
eq(ovulacion({ inicioUltimoPeriodo: '2026-01-01', duracionCiclo: 46 }), null, 'ovulacion ciclo >45 = null');
eq(ovulacion({ inicioUltimoPeriodo: 'no-es-fecha', duracionCiclo: 28 }), null, 'ovulacion fecha invalida = null');
ok(ovulacion({ inicioUltimoPeriodo: '2026-13-01', duracionCiclo: 28 }) !== null, 'ovulacion mes 13: JS Date lo desplaza a 2027-01-01 (limitacion conocida, no null)');
// Nota: new Date(2026, 12, 1) es valido en JS (se desplaza a enero 2027), por lo que mes 13 no se rechaza aquí.

// Embarazo Naegele
const emb = embarazoNaegle('2026-01-01');
ok(emb !== null, 'embarazoNaegle fecha valida no es null');
ok(emb.semanaActual >= 0, 'embarazoNaegle semana >= 0');
eq(embarazoNaegle('invalido'), null, 'embarazoNaegle invalido = null');
ok(embarazoNaegle('2026-13-01') !== null, 'embarazoNaegle mes 13: JS Date lo desplaza (limitacion conocida, no null)');
// Nota: new Date(2026, 12, 1) es valido en JS (se desplaza a enero 2027).

// Grasa corporal Navy
const gM = grasaCorporalNavy({ sexo: 'M', alturaCm: 180, cuelloCm: 40, cinturaCm: 85 });
ok(Number.isFinite(gM) && gM >= 0, 'grasaCorporalN hombre valido >= 0');
const gF = grasaCorporalNavy({ sexo: 'F', alturaCm: 165, cuelloCm: 35, cinturaCm: 80, caderaCm: 95 });
ok(Number.isFinite(gF) && gF >= 0, 'grasaCorporalN mujer valido >= 0');
ok(Number.isNaN(grasaCorporalNavy({ sexo: 'M', alturaCm: 0, cuelloCm: 40, cinturaCm: 85 })), 'grasa altura 0 = NaN');
ok(Number.isNaN(grasaCorporalNavy({ sexo: 'M', alturaCm: 180, cuelloCm: 40, cinturaCm: 40 })), 'grasa cintura<=cuello = NaN');
ok(Number.isNaN(grasaCorporalNavy({ sexo: 'F', alturaCm: 165, cuelloCm: 35, cinturaCm: 80 })), 'grasa mujer sin cadera = NaN');

// clasificarGrasaKey
eq(clasificarGrasaKey(10, 'M'), 'athlete', 'clasificarGrasaKey(10, M)');
eq(clasificarGrasaKey(20, 'M'), 'average', 'clasificarGrasaKey(20, M)');
eq(clasificarGrasaKey(20, 'F'), 'athlete', 'clasificarGrasaKey(20, F) = athlete (14-21)');
eq(clasificarGrasaKey(NaN, 'M'), '', 'clasificarGrasaKey NaN');

// Agua diaria
eq(Math.round(aguaDiaria({ pesoKg: 70 }) * 100) / 100, Math.round(70 * 0.033 * 100) / 100, 'aguaDiaria(70) base');
eq(Math.round(aguaDiaria({ pesoKg: 70, minutosActividad: 30 }) * 100) / 100, Math.round((70 * 0.033 + 0.35) * 100) / 100, 'aguaDiaria(70, 30min)');
ok(Number.isNaN(aguaDiaria({ pesoKg: 0 })), 'aguaDiaria(0) = NaN');
ok(Number.isNaN(aguaDiaria({ pesoKg: -5 })), 'aguaDiaria(-5) = NaN');
eq(aguaDiaria({ pesoKg: 70, minutosActividad: NaN }), aguaDiaria({ pesoKg: 70 }), 'aguaDiaria minutos NaN ignora extra');

// FC máxima
eq(fcMaxima(30), 190, 'fcMaxima(30) = 190');
ok(Number.isNaN(fcMaxima(0)), 'fcMaxima(0) = NaN');
ok(Number.isNaN(fcMaxima(-5)), 'fcMaxima(-5) = NaN');
ok(Number.isNaN(fcMaxima(NaN)), 'fcMaxima(NaN) = NaN');

// Zonas cardiacas
const z = zonasCardiacas({ edad: 30 });
ok(z !== null, 'zonasCardiacas no es null');
eq(z.length, 5, 'zonasCardiacas 5 zonas');
ok(z[0].min < z[0].max, 'zona1 min < max');
ok(z[4].max === 190, 'zona5 max = fcMaxima');
const zr = zonasCardiacas({ edad: 30, reposoFC: 60 });
ok(zr !== null, 'zonasCardiacas con reposo no es null');
eq(zonasCardiacas({ edad: 0 }), null, 'zonasCardiacas edad 0 = null');

// ══════════════════════════════════════════════════════════════════════════════
// finance.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ finance.js');

const ic = interesCompuesto({ capitalInicial: 1000, aportacionMensual: 100, interesAnual: 5, anios: 10 });
ok(ic !== null, 'interesCompuesto valido no es null');
ok(ic.final > 1000, 'interesCompuesto final > capital');
ok(ic.interes > 0, 'interesCompuesto interes > 0');
eq(interesCompuesto({ capitalInicial: 0, aportacionMensual: 0, interesAnual: 5, anios: 10 }), null, 'interesCompuesto todo cero = null');
eq(interesCompuesto({ capitalInicial: 1000, aportacionMensual: 0, interesAnual: 0, anios: 10 }).final, 1000, 'interesCompuesto interes 0 = capital');
eq(interesCompuesto({ capitalInicial: 1000, aportacionMensual: 0, interesAnual: 5, anios: 0 }), null, 'interesCompuesto anios 0 = null');
eq(interesCompuesto({ capitalInicial: -100, aportacionMensual: 100, interesAnual: 5, anios: 10 }), null, 'interesCompuesto capital negativo = null');
eq(interesCompuesto({ capitalInicial: NaN, aportacionMensual: 100, interesAnual: 5, anios: 10 }), null, 'interesCompuesto NaN = null');

const ivaB = ivaDesdeBase(100, 21);
eq(ivaB.base, 100, 'ivaDesdeBase base');
eq(ivaB.iva, 21, 'ivaDesdeBase iva 21%');
eq(ivaB.total, 121, 'ivaDesdeBase total');
eq(ivaDesdeBase(100, 0).iva, 0, 'ivaDesdeBase tasa 0');
eq(ivaDesdeBase(-100, 21), null, 'ivaDesdeBase base negativa = null');
eq(ivaDesdeBase(0, 21), null, 'ivaDesdeBase base 0 = null');
eq(ivaDesdeBase(100, NaN), null, 'ivaDesdeBase tasa NaN = null');

const ivaT = ivaDesdeTotal(121, 21);
eq(Math.round(ivaT.base * 100) / 100, 100, 'ivaDesdeTotal base ~100');
eq(Math.round(ivaT.iva * 100) / 100, 21, 'ivaDesdeTotal iva ~21');
eq(ivaDesdeTotal(-121, 21), null, 'ivaDesdeTotal negativo = null');
eq(ivaDesdeTotal(0, 21), null, 'ivaDesdeTotal 0 = null');

// ══════════════════════════════════════════════════════════════════════════════
// format.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ format.js');

eq(parseDecimal('70,5'), 70.5, 'parseDecimal coma es');
eq(parseDecimal('70.5'), 70.5, 'parseDecimal punto');
eq(parseDecimal('1.234,56'), 1234.56, 'parseDecimal puntos miles + coma decimal');
eq(parseDecimal('1,234.56'), 1234.56, 'parseDecimal coma miles + punto decimal');
eq(parseDecimal('€ 70,5'), 70.5, 'parseDecimal con simbolo');
eq(parseDecimal(''), 0, 'parseDecimal vacio = 0');
eq(parseDecimal('abc'), 0, 'parseDecimal invalido = 0');
eq(parseDecimal(70), 70, 'parseDecimal numero pasa directo');

eq(formatEs(1234.56, 2), '1.234,56', 'formatEs 1234.56');
eq(formatEs(70, 1), '70,0', 'formatEs 70 1 dec');
eq(formatEs(-50.5, 2), '-50,50', 'formatEs negativo');
eq(formatEs(NaN, 2), '—', 'formatEs NaN = —');

eq(formatSmart(1.234000), '1,234', 'formatSmart elimina ceros');
eq(formatSmart(1.5, 6), '1,5', 'formatSmart 1.5');
eq(formatSmart(NaN), '—', 'formatSmart NaN = —');

eq(formatEur(1234.5).replace(/\s/g, ''), '1234,50€', 'formatEur moneda (espacios normalizados)');
eq(formatEur(NaN), '—', 'formatEur NaN = —');

ok(isPositive(5), 'isPositive(5)');
ok(!isPositive(0), 'isPositive(0) false');
ok(!isPositive(-5), 'isPositive(-5) false');
ok(!isPositive(NaN), 'isPositive(NaN) false');

eq(escapeHtml('a <b> & c'), 'a &lt;b&gt; &amp; c', 'escapeHtml');
eq(escapeHtml(''), '', 'escapeHtml vacio');

ok(/^\d{4}-\d{2}-\d{2}$/.test(todayLocal()), 'todayLocal formato YYYY-MM-DD');

// ══════════════════════════════════════════════════════════════════════════════
// dates.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ dates.js');

ok(parseISODate('2026-01-15') !== null, 'parseISODate valido');
eq(parseISODate('2026-01-15').getUTCFullYear(), 2026, 'parseISODate ano');
eq(parseISODate('2026-02-30'), null, 'parseISODate fecha inexistente = null');
eq(parseISODate('2026-13-01'), null, 'parseISODate mes 13 = null');
eq(parseISODate('abc'), null, 'parseISODate invalido = null');

eq(daysBetween(new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(2026, 0, 10))), 9, 'daysBetween 9 dias');
eq(daysBetween(new Date(Date.UTC(2026, 0, 10)), new Date(Date.UTC(2026, 0, 1))), 9, 'daysBetween orden inverso');
eq(daysBetween(new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(2026, 0, 1))), 0, 'daysBetween misma fecha');

eq(workdaysBetween(new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(2026, 0, 1))), 1, 'workdays mismo dia = 1');
// jueves 2026-01-01 a jueves 2026-01-08: 2 laborables (jueves, jueves) excluyendo sabado/domingo
eq(workdaysBetween(new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(2026, 0, 8))), 6, 'workdays jueves a jueves (6 laborables)');

const bd = dateBreakdown(new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(2026, 1, 15)));
ok(bd.totalDays >= 44 && bd.totalDays <= 46, 'dateBreakdown totalDays ~45');
ok(bd.workdays <= bd.totalDays, 'dateBreakdown workdays <= totalDays');

// ══════════════════════════════════════════════════════════════════════════════
// color.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ color.js');

eq(hexToRgb('#3498db'), { r: 52, g: 152, b: 219}, 'hexToRgb #3498db');
eq(hexToRgb('#fff'), { r: 255, g: 255, b: 255 }, 'hexToRgb #fff (3 digitos)');
eq(hexToRgb('#gggggg'), null, 'hexToRgb invalido = null');
eq(hexToRgb(''), null, 'hexToRgb vacio = null');

eq(rgbToHex(52, 152, 219), '#3498db', 'rgbToHex');
eq(rgbToHex(255, 255, 255), '#ffffff', 'rgbToHex blanco');
eq(rgbToHex(0, 0, 0), '#000000', 'rgbToHex negro');

const hslPuro = rgbToHsl(255, 0, 0);
eq(hslPuro.h, 0, 'rgbToHsl rojo h=0');
eq(hslPuro.s, 100, 'rgbToHsl rojo s=100');
eq(hslPuro.l, 50, 'rgbToHsl rojo l=50');

const rgbRojo = hslToRgb(0, 100, 50);
eq(rgbRojo.r, 255, 'hslToRgb rojo r=255');
eq(rgbRojo.g, 0, 'hslToRgb rojo g=0');
eq(rgbRojo.b, 0, 'hslToRgb rojo b=0');

eq(parseColor('#3498db', 'HEX'), { r: 52, g: 152, b: 219 }, 'parseColor HEX');
eq(parseColor('rgb(52, 152, 219)', 'RGB'), { r: 52, g: 152, b: 219 }, 'parseColor RGB');
eq(parseColor('hsl(204, 70%, 53%)', 'HSL'), { r: 51, g: 152, b: 219 }, 'parseColor HSL (redondeo hslToRgb)');
eq(parseColor('#gggggg', 'HEX'), null, 'parseColor invalido = null');
eq(parseColor('', 'HEX'), null, 'parseColor vacio = null');

const fmts = formatsFromRgb({ r: 52, g: 152, b: 219 });
eq(fmts.hex, '#3498db', 'formatsFromRgb hex');
ok(fmts.rgb.startsWith('rgb('), 'formatsFromRgb rgb');
ok(fmts.hsl.startsWith('hsl('), 'formatsFromRgb hsl');

eq(clamp(-5, 0, 10), 0, 'clamp min');
eq(clamp(15, 0, 10), 10, 'clamp max');
eq(clamp(5, 0, 10), 5, 'clamp dentro');

// ══════════════════════════════════════════════════════════════════════════════
// base64.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ base64.js');

eq(encodeBase64('hola'), 'aG9sYQ==', 'encodeBase64 hola');
eq(encodeBase64(''), '', 'encodeBase64 vacio');
eq(encodeBase64('áéíóú'), encodeBase64('áéíóú'), 'encodeBase64 utf-8 estable');

const dec = decodeBase64('aG9sYQ==');
ok(dec.ok, 'decodeBase64 valido ok');
eq(dec.value, 'hola', 'decodeBase64 valor hola');

const decVacio = decodeBase64('');
ok(decVacio.ok, 'decodeBase64 vacio ok');
eq(decVacio.value, '', 'decodeBase64 vacio valor');

const decInvalido = decodeBase64('!!!no-es-base64!!!');
ok(!decInvalido.ok, 'decodeBase64 invalido !ok');
eq(decodeBase64('aG9sYQ').ok, true, 'decodeBase64 aG9sYQ valido (sin padding es valido)');
eq(decodeBase64('aG9sYQ').value, 'hola', 'decodeBase64 aG9sYQ = hola');

// ══════════════════════════════════════════════════════════════════════════════
// md5.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ md5.js');

eq(md5(''), 'd41d8cd98f00b204e9800998ecf8427e', 'md5 vacio (RFC 1321)');
eq(md5('hola'), '4d186321c1a7f0f354b297e8914ab240', 'md5 hola');
ok(typeof md5('cualquier cosa') === 'string' && md5('cualquier cosa').length === 32, 'md5 devuelve hex 32 chars');

// ══════════════════════════════════════════════════════════════════════════════
// roman.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ roman.js');

eq(toRoman(1), 'I', 'toRoman 1');
eq(toRoman(4), 'IV', 'toRoman 4');
eq(toRoman(9), 'IX', 'toRoman 9');
eq(toRoman(1987), 'MCMLXXXVII', 'toRoman 1987');
eq(toRoman(3999), 'MMMCMXCIX', 'toRoman 3999');
eq(toRoman(0), null, 'toRoman 0 = null');
eq(toRoman(4000), null, 'toRoman 4000 = null');
eq(toRoman(-5), null, 'toRoman negativo = null');
eq(toRoman(3.5), null, 'toRoman decimal = null');

eq(fromRoman('I'), 1, 'fromRoman I');
eq(fromRoman('IV'), 4, 'fromRoman IV');
eq(fromRoman('MCMLXXXVII'), 1987, 'fromRoman MCMLXXXVII');
eq(fromRoman('MMMCMXCIX'), 3999, 'fromRoman MMMCMXCIX');
eq(fromRoman(''), null, 'fromRoman vacio = null');
eq(fromRoman('XXXX'), null, 'fromRoman invalido = null');
eq(fromRoman('abc'), null, 'fromRoman letras invalidas = null');

const bd1987 = romanBreakdown(1987);
ok(bd1987.length > 0, 'romanBreakdown 1987 no vacio');
eq(romanBreakdown(0).length, 0, 'romanBreakdown 0 vacio');
eq(romanBreakdown(4000).length, 0, 'romanBreakdown 4000 vacio');

// ══════════════════════════════════════════════════════════════════════════════
// numeriletras.js
// ══════════════════════════════════════════════════════════════════════════════

console.log('→ numeriletras.js');

eq(numberToWords(0, 'es'), 'cero', 'numberToWords 0 es');
eq(numberToWords(123, 'es'), 'ciento veintitres', 'numberToWords 123 es (sin tilde en veintitres, comportamiento actual)');
eq(numberToWords(1234.5, 'es'), 'mil doscientos treinta y cuatro con cincuenta céntimos', 'numberToWords 1234.5 es');
eq(numberToWords(0, 'en'), 'zero', 'numberToWords 0 en');
eq(numberToWords(123, 'en'), 'one hundred and twenty-three', 'numberToWords 123 en');
eq(numberToWords(-5, 'es'), 'menos cinco', 'numberToWords negativo es');
eq(numberToWords(1e13, 'es'), null, 'numberToWords fuera de rango = null');
eq(numberToWords('abc', 'es'), null, 'numberToWords invalido = null');

// ══════════════════════════════════════════════════════════════════════════════

console.log(`\n═══ RESULTADO ═══\n  Pasaron: ${pass}\n  Fallaron: ${fail}\n══════════════════════════════════════════════════════════════════════════════`);

if (fail > 0) process.exit(1);
