/**
 * Guías originales y específicas por herramienta.
 * Solo contienen información verificable a partir de las fórmulas y métodos
 * implementados en src/lib/ y en los propios widgets. No se han inventado
 * fuentes, autores ni credenciales.
 */
export const TOOL_GUIDES = {
  imc: {
    es: {
      how: `El IMC se calcula dividiendo el peso en kilogramos entre la altura en metros al cuadrado (kg/m²). La herramienta aplica esa fórmula y compara el resultado con los rangos de la OMS.`,
      example: `Con 70 kg y 1,75 m: 70 ÷ (1,75 × 1,75) = 22,9 kg/m², dentro del rango considerado normal.`,
      interpret: `Referencias de la OMS: bajo peso <18,5; normal 18,5–24,9; sobrepeso 25–29,9; obesidad ≥30. Es un indicador de cribado.`,
      limits: `No distingue masa muscular de grasa y no considera edad, sexo ni etnia. En deportistas o personas mayores puede ser engañoso.`,
    },
    en: {
      how: `BMI is calculated by dividing weight in kilograms by height in metres squared (kg/m²). The tool applies that formula and compares the result with WHO ranges.`,
      example: `With 70 kg and 1.75 m: 70 ÷ (1.75 × 1.75) = 22.9 kg/m², within the range considered normal.`,
      interpret: `WHO references: underweight <18.5; normal 18.5–24.9; overweight 25–29.9; obesity ≥30. It is a screening indicator.`,
      limits: `It does not distinguish muscle from fat and ignores age, sex and ethnicity. It can be misleading for athletes or older adults.`,
    },
  },
  'grasa-corporal': {
    es: {
      how: `Usa el método de la Marina de EE. UU. (US Navy): ecuaciones que combinan la altura con las circunferencias de cuello, cintura y, en mujeres, cadera.`,
      example: `Con 180 cm de altura, 40 cm de cuello y 85 cm de cintura, la herramienta devuelve un porcentaje orientativo. Repite la medición con la misma técnica para comparar.`,
      interpret: `El resultado se clasifica como esencial, deportista, en forma, promedio u obesidad según el sexo. Son categorías de referencia, no diagnósticos.`,
      limits: `La precisión depende de medir siempre en el mismo punto y con la cinta a la misma tensión. No sustituye métodos clínicos.`,
    },
    en: {
      how: `It uses the US Navy method: equations combining height with neck, waist and, for women, hip circumferences.`,
      example: `With 180 cm height, 40 cm neck and 85 cm waist, the tool returns an indicative percentage. Repeat the measurement the same way to compare.`,
      interpret: `The result is classified as essential, athlete, fitness, average or obese depending on sex. These are reference categories, not diagnoses.`,
      limits: `Accuracy depends on measuring at the same point with the same tape tension. It does not replace clinical methods.`,
    },
  },
  agua: {
    es: {
      how: `Aplica una referencia de unos 33 ml por kilogramo de peso al día y añade unos 350 ml por cada 30 minutos de ejercicio intenso.`,
      example: `Con 70 kg y sin ejercicio: ≈2,3 litros al día. Con 30 minutos de actividad intensa: ≈2,65 litros.`,
      interpret: `Es una guía general para adultos. Las necesidades cambian con el clima, la fiebre, el embarazo o ciertas patologías.`,
      limits: `No sustituye la recomendación médica en insuficiencia renal o cardíaca, ni durante el embarazo.`,
    },
    en: {
      how: `It applies a reference of about 33 ml per kilogram of body weight per day and adds roughly 350 ml for every 30 minutes of intense exercise.`,
      example: `At 70 kg with no exercise: ≈2.3 litres per day. With 30 minutes of intense activity: ≈2.65 litres.`,
      interpret: `It is a general guide for adults. Needs change with climate, fever, pregnancy or certain conditions.`,
      limits: `It does not replace medical advice in kidney or heart failure, or during pregnancy.`,
    },
  },
  'frecuencia-cardiaca': {
    es: {
      how: `Calcula la frecuencia máxima como 220 menos la edad. Si indicas la frecuencia en reposo, aplica Karvonen: reposo + porcentaje × (máxima − reposo).`,
      example: `A los 30 años la FC máxima estimada es 190 lpm. Al 70 % sin reposo: 133 lpm; con reposo de 60 lpm: 151 lpm.`,
      interpret: `Las cinco zonas van de recuperación (Z1) a VO₂máx (Z5) y sirven para dosificar el entrenamiento.`,
      limits: `220 − edad es una estimación con desviación individual. Consulta a un profesional si tienes cardiopatía o tomas betabloqueantes.`,
    },
    en: {
      how: `It estimates maximum heart rate as 220 minus age. If you enter resting heart rate, it uses Karvonen: resting + percentage × (maximum − resting).`,
      example: `At age 30 the estimated maximum is 190 bpm. At 70% without resting rate: 133 bpm; with a resting rate of 60 bpm: 151 bpm.`,
      interpret: `The five zones range from recovery (Z1) to VO₂max (Z5) and help you pace training.`,
      limits: `220 − age is an estimate with individual variation. Consult a professional if you have heart disease or take beta-blockers.`,
    },
  },
  sueno: {
    es: {
      how: `Parte de la hora de despertar y resta ciclos completos de 90 minutos, más unos 15 minutos para conciliar el sueño.`,
      example: `Para despertar a las 7:00 con 5 ciclos, la hora sugerida para acostarse es sobre las 22:15.`,
      interpret: `Los adultos suelen necesitar de 7 a 9 horas (5–6 ciclos). La herramienta muestra cada opción de ciclo.`,
      limits: `Es una orientación basada en ciclos promedio; no tiene en cuenta el cronotipo ni los trastornos del sueño.`,
    },
    en: {
      how: `It starts from your wake-up time and subtracts full 90-minute cycles, plus about 15 minutes to fall asleep.`,
      example: `To wake at 7:00 with 5 cycles, the suggested bedtime is around 22:15.`,
      interpret: `Adults usually need 7–9 hours (5–6 cycles). The tool shows an option for each cycle count.`,
      limits: `It is a guide based on average cycles; it does not account for chronotype or sleep disorders.`,
    },
  },
  'calorias-quemadas': {
    es: {
      how: `Usa el método MET: kcal = MET × peso (kg) × duración (horas). Cada actividad tiene un coeficiente distinto.`,
      example: `Con 70 kg, caminar rápido (MET 4,3) durante 30 minutos da unas 150 kcal.`,
      interpret: `Es una estimación del gasto por actividad, no del gasto energético total del día.`,
      limits: `La intensidad real varía entre personas y la fórmula no considera fitness ni eficiencia mecánica.`,
    },
    en: {
      how: `It uses the MET method: kcal = MET × weight (kg) × duration (hours). Each activity has its own coefficient.`,
      example: `At 70 kg, brisk walking (MET 4.3) for 30 minutes burns about 150 kcal.`,
      interpret: `It estimates expenditure for that activity, not your total daily energy expenditure.`,
      limits: `Real intensity varies between people and the formula does not account for fitness or mechanical efficiency.`,
    },
  },
  'peso-ideal': {
    es: {
      how: `Aplica cuatro fórmulas clásicas —Robinson, Miller, Devine y Hamwi— a la altura con ajuste por sexo y muestra los cuatro resultados.`,
      example: `Para una mujer de 165 cm, cada fórmula devuelve un peso algo distinto; compáralos en lugar de quedarte con uno.`,
      interpret: `Úsalos como rango de referencia: la composición corporal importa más que una cifra concreta de la balanza.`,
      limits: `Son fórmulas para adultos publicadas entre 1964 y 1983; no aplican a menores, embarazo ni masa muscular atípica.`,
    },
    en: {
      how: `It applies four classic formulas —Robinson, Miller, Devine and Hamwi— to height with a sex adjustment and shows all four results.`,
      example: `For a 165 cm woman, each formula returns a slightly different weight; compare them instead of picking just one.`,
      interpret: `Use them as a reference range: body composition matters more than a single number on the scale.`,
      limits: `These are adult formulas published between 1964 and 1983; they do not apply to children, pregnancy or unusual muscle mass.`,
    },
  },
  'macros-calculator': {
    es: {
      how: `Primero estima el metabolismo basal con Mifflin-St Jeor y el gasto total según actividad; después aplica el objetivo y reparte las calorías entre proteína, carbohidratos y grasa.`,
      example: `Con 70 kg, 175 cm, 30 años, actividad moderada y objetivo mantener, verás las calorías objetivo y los gramos de cada macro.`,
      interpret: `Los porcentajes deben sumar 100 %. Los presets (equilibrado, alto en proteína, keto…) son puntos de partida, no prescripciones.`,
      limits: `No adapta el reparto a enfermedad renal, deporte de alto rendimiento ni preferencias alimentarias. Consulta a un profesional.`,
    },
    en: {
      how: `It first estimates basal metabolic rate with Mifflin-St Jeor and total expenditure from activity, then applies your goal and splits calories into protein, carbs and fat.`,
      example: `At 70 kg, 175 cm, age 30, moderate activity and a maintenance goal, you will see target calories and grams of each macro.`,
      interpret: `Percentages must add up to 100%. Presets (balanced, high protein, keto...) are starting points, not prescriptions.`,
      limits: `It does not adapt the split to kidney disease, high-performance sport or dietary preferences. Consult a professional.`,
    },
  },
  unidades: {
    es: {
      how: `Convierte entre unidades de longitud, masa, temperatura y volumen con factores exactos; la temperatura usa sus fórmulas específicas.`,
      example: `20 °C equivalen a 68 °F; 1 libra a 0,45359237 kg; 1 km a 0,621371 millas.`,
      interpret: `El resultado se muestra con la unidad de destino para no mezclar sistemas métrico e imperial.`,
      limits: `Solo cubre las unidades listadas; no distingue variantes contextuales como la tonelada corta frente a la larga.`,
    },
    en: {
      how: `It converts length, mass, temperature and volume using exact factors; temperature uses its own formulas.`,
      example: `20 °C equals 68 °F; 1 pound equals 0.45359237 kg; 1 km equals 0.621371 miles.`,
      interpret: `The result is labelled with the target unit so you do not mix metric and imperial systems.`,
      limits: `It only covers the listed units and does not distinguish contextual variants such as short versus long ton.`,
    },
  },
  divisas: {
    es: {
      how: `Multiplica el importe por una tasa de referencia orientativa para el par de divisas seleccionado.`,
      example: `100 EUR con una tasa de referencia de 1,10 USD/EUR dan unos 110 USD antes de comisiones.`,
      interpret: `Es una estimación útil para viajes o compras, no el tipo que aplicará tu banco.`,
      limits: `No incluye comisiones ni diferenciales y no es una tasa en tiempo real; no sirve para operaciones financieras.`,
    },
    en: {
      how: `It multiplies the amount by an indicative reference rate for the selected currency pair.`,
      example: `100 EUR at a reference rate of 1.10 USD/EUR gives about 110 USD before fees.`,
      interpret: `It is an estimate useful for travel or shopping, not the rate your bank will apply.`,
      limits: `It excludes fees and spreads and is not a live rate; it is not suitable for financial transactions.`,
    },
  },
  color: {
    es: {
      how: `Convierte entre HEX, RGB y HSL mediante equivalencias matemáticas entre modelos de color.`,
      example: `#3498db equivale a rgb(52, 152, 219) y aproximadamente a hsl(204, 70 %, 53 %).`,
      interpret: `HEX es cómodo en CSS, RGB describe pantallas y HSL facilita ajustar tono, saturación y luminosidad.`,
      limits: `No convierte a CMYK ni garantiza que el color se vea igual en pantalla y en impresión.`,
    },
    en: {
      how: `It converts between HEX, RGB and HSL using mathematical equivalences between colour models.`,
      example: `#3498db is equivalent to rgb(52, 152, 219) and approximately hsl(204, 70%, 53%).`,
      interpret: `HEX is handy in CSS, RGB describes screens and HSL makes it easier to adjust hue, saturation and lightness.`,
      limits: `It does not convert to CMYK and cannot guarantee that a colour looks the same on screen and in print.`,
    },
  },
  velocidad: {
    es: {
      how: `Convierte entre m/s, km/h, mph, nudos, pies/s y Mach con factores estándar.`,
      example: `100 km/h equivalen a unas 62,14 mph y 53,99 nudos.`,
      interpret: `Útil para comparar límites de circulación, marcas deportivas o datos meteorológicos.`,
      limits: `Mach depende de la velocidad del sonido (temperatura y altitud); se usa un valor estándar de referencia.`,
    },
    en: {
      how: `It converts between m/s, km/h, mph, knots, ft/s and Mach using standard factors.`,
      example: `100 km/h is about 62.14 mph and 53.99 knots.`,
      interpret: `Useful for comparing speed limits, sports performance or weather data.`,
      limits: `Mach depends on the speed of sound (temperature and altitude); a standard reference value is used.`,
    },
  },
  almacenamiento: {
    es: {
      how: `Distingue las unidades decimales (KB, MB, GB, base 1000) de las binarias (KiB, MiB, GiB, base 1024).`,
      example: `1 GiB son 1024 MiB y 1.073.741.824 bytes; 1 GB son 1000 MB y 1.000.000.000 bytes.`,
      interpret: `Esta diferencia explica por qué un disco de 1 TB aparece con menos capacidad en el sistema operativo.`,
      limits: `No cambia bits a bytes salvo que selecciones explícitamente otra unidad; revisa siempre la unidad de destino.`,
    },
    en: {
      how: `It distinguishes decimal units (KB, MB, GB, base 1000) from binary ones (KiB, MiB, GiB, base 1024).`,
      example: `1 GiB is 1024 MiB and 1,073,741,824 bytes; 1 GB is 1000 MB and 1,000,000,000 bytes.`,
      interpret: `This difference explains why a 1 TB drive shows less capacity in the operating system.`,
      limits: `It does not convert bits to bytes unless you explicitly choose another unit; always check the target unit.`,
    },
  },
  tiempo: {
    es: {
      how: `Convierte entre milisegundos, segundos, minutos, horas, días, semanas, meses y años.`,
      example: `2 horas son 7200 segundos; 1 semana son 168 horas.`,
      interpret: `Meses y años usan una equivalencia aproximada (30 y 365 días) porque su duración real varía.`,
      limits: `No gestiona zonas horarias ni horario de verano; para fechas concretas usa la diferencia de fechas.`,
    },
    en: {
      how: `It converts between milliseconds, seconds, minutes, hours, days, weeks, months and years.`,
      example: `2 hours are 7200 seconds; 1 week is 168 hours.`,
      interpret: `Months and years use an approximate equivalence (30 and 365 days) because their real length varies.`,
      limits: `It does not handle time zones or daylight saving; use the date difference tool for specific dates.`,
    },
  },
  uuid: {
    es: {
      how: `Genera identificadores UUID versión 4 con la Web Crypto API: 128 bits aleatorios con la versión y la variante marcadas.`,
      example: `Un resultado típico es 550e8400-e29b-41d4-a716-446655440000, con guiones en posiciones fijas.`,
      interpret: `Sirve como clave identificadora en bases de datos o sistemas distribuidos; no es un secreto.`,
      limits: `La aleatoriedad depende del navegador; no lo uses como token de seguridad ni como contraseña.`,
    },
    en: {
      how: `It generates version 4 UUIDs with the Web Crypto API: 128 random bits with the version and variant bits set.`,
      example: `A typical result is 550e8400-e29b-41d4-a716-446655440000, with hyphens in fixed positions.`,
      interpret: `It works as an identifier in databases or distributed systems; it is not a secret.`,
      limits: `Randomness depends on the browser; do not use it as a security token or password.`,
    },
  },
  iva: {
    es: {
      how: `Para añadir IVA multiplica la base por (1 + tipo); para quitarlo divide el total entre (1 + tipo). Tipos de España: 21 %, 10 %, 4 % y 0 %.`,
      example: `100 € netos con 21 % de IVA dan 21 € de cuota y 121 € de total. Al revés, 121 € dan 100 € de base.`,
      interpret: `La base imponible es el importe sin impuesto; la cuota es el IVA y el total es base más cuota.`,
      limits: `Los importes se redondean a céntimos. No cubre regímenes especiales ni los tipos de otros países.`,
    },
    en: {
      how: `To add VAT multiply the net amount by (1 + rate); to remove it divide the total by (1 + rate). Spanish rates: 21%, 10%, 4% and 0%.`,
      example: `€100 net at 21% VAT gives €21 tax and €121 total. In reverse, €121 gives €100 net.`,
      interpret: `The net amount excludes tax, the tax amount is the VAT and the gross amount is net plus VAT.`,
      limits: `Amounts are rounded to cents. It does not cover special schemes or rates from other countries.`,
    },
  },
  'interes-compuesto': {
    es: {
      how: `Aplica capital × (1 + tasa)^años y suma las aportaciones periódicas con su propia capitalización.`,
      example: `1000 € al 5 % durante 10 años dan un montante superior al capital inicial; las aportaciones mensuales aceleran el crecimiento.`,
      interpret: `La herramienta separa lo que aportaste de los intereses generados para que veas el efecto de la capitalización.`,
      limits: `Supone una tasa constante y capitalización periódica; no incluye comisiones ni impuestos.`,
    },
    en: {
      how: `It applies principal × (1 + rate)^years and adds periodic contributions with their own compounding.`,
      example: `€1,000 at 5% for 10 years grows above the initial capital; monthly contributions speed up growth.`,
      interpret: `The tool separates what you contributed from the interest earned so you can see the compounding effect.`,
      limits: `It assumes a constant rate and periodic compounding; it excludes fees and taxes.`,
    },
  },
  'numeros-romanos': {
    es: {
      how: `Suma el valor de las letras aplicando la regla sustractiva (IV, IX, XL, XC…) y hace la conversión inversa desde decimal.`,
      example: `1987 se escribe MCMLXXXVII: 1000 + 900 + 80 + 7.`,
      interpret: `Muestra el desglose para que puedas comprobar cada bloque del número.`,
      limits: `El rango admitido va de 1 a 3999; el sistema no tiene cero ni fracciones.`,
    },
    en: {
      how: `It adds letter values applying the subtractive rule (IV, IX, XL, XC...) and converts back from decimal.`,
      example: `1987 is written MCMLXXXVII: 1000 + 900 + 80 + 7.`,
      interpret: `It shows the breakdown so you can check every block of the number.`,
      limits: `The supported range is 1–3999; the system has no zero or fractions.`,
    },
  },
  base64: {
    es: {
      how: `Codifica cada tres bytes en cuatro caracteres del alfabeto Base64; al decodificar invierte el proceso y valida el formato.`,
      example: `«hola» se codifica como aG9sYQ==. Los signos «=» indican cuántos bytes faltaban para completar el grupo.`,
      interpret: `Base64 no cifra: cualquiera puede decodificarlo. Sirve para transportar datos binarios como texto.`,
      limits: `No es adecuado para secretos y asume UTF-8; para proteger información usa cifrado.`,
    },
    en: {
      how: `It encodes every three bytes into four Base64 alphabet characters; decoding reverses the process and validates the format.`,
      example: `“hello” encodes to aGVsbG8=. The “=” padding shows how many bytes were missing to complete the group.`,
      interpret: `Base64 is not encryption: anyone can decode it. It transports binary data as text.`,
      limits: `It is not suitable for secrets and assumes UTF-8; use encryption to protect information.`,
    },
  },
  'diferencia-fechas': {
    es: {
      how: `Resta dos fechas y muestra días totales, desglose en años, meses y días, y días laborables de lunes a viernes con ambos extremos incluidos.`,
      example: `Del 1 al 10 de enero hay 9 días de diferencia; el recuento laborable depende de qué día caiga cada extremo.`,
      interpret: `El desglose y el total de días se muestran por separado porque responden a preguntas distintas.`,
      limits: `No contempla festivos nacionales ni locales: solo cuenta de lunes a viernes.`,
    },
    en: {
      how: `It subtracts two dates and shows total days, a years/months/days breakdown and business days from Monday to Friday, including both ends.`,
      example: `From 1 to 10 January there are 9 days of difference; the business-day count depends on which weekdays the endpoints fall on.`,
      interpret: `The breakdown and the total days are shown separately because they answer different questions.`,
      limits: `It does not account for national or local holidays: it only counts Monday to Friday.`,
    },
  },
  'numeros-en-letras': {
    es: {
      how: `Descompone el número en bloques de miles, millones y parte decimal, y convierte cada bloque a palabras.`,
      example: `1234,50 se escribe «mil doscientos treinta y cuatro con cincuenta céntimos».`,
      interpret: `Es útil en cheques, facturas y documentos formales donde conviene evitar ambigüedades.`,
      limits: `Admite hasta 999.999.999.999,99 con dos decimales; la forma en letras sigue la convención del conversor.`,
    },
    en: {
      how: `It splits the number into thousands, millions and a decimal part, then converts each block into words.`,
      example: `1234.50 becomes “one thousand two hundred thirty-four and 50/100”.`,
      interpret: `It is useful for cheques, invoices and formal documents where ambiguity should be avoided.`,
      limits: `It accepts up to 999,999,999,999.99 with two decimals; the wording follows the converter's convention.`,
    },
  },
  'bases-numericas': {
    es: {
      how: `Convierte el número a decimal como paso intermedio y después lo escribe en la base de destino (2, 8, 10 o 16).`,
      example: `11111111 en binario equivale a 255 en decimal y a FF en hexadecimal.`,
      interpret: `Muestra el valor decimal para que puedas verificar la equivalencia entre bases.`,
      limits: `Solo acepta enteros positivos; no trata signo, decimales ni notación exponencial.`,
    },
    en: {
      how: `It converts the number to decimal as an intermediate step and then writes it in the target base (2, 8, 10 or 16).`,
      example: `11111111 in binary equals 255 in decimal and FF in hexadecimal.`,
      interpret: `It shows the decimal value so you can verify the equivalence between bases.`,
      limits: `It only accepts positive integers; it does not handle signs, decimals or scientific notation.`,
    },
  },
  'calcular-edad': {
    es: {
      how: `Compara la fecha de nacimiento con la fecha de referencia (hoy por defecto) y calcula años, meses y días cumplidos, además de totales.`,
      example: `Nacido el 1 de enero de 2000, a 1 de enero de 2026 tiene 26 años exactos.`,
      interpret: `Los totales de semanas, meses y días son equivalentes aproximados del periodo transcurrido.`,
      limits: `No considera la hora ni admite fechas futuras; la fecha de referencia es opcional para cálculos retrospectivos.`,
    },
    en: {
      how: `It compares the date of birth with the reference date (today by default) and calculates completed years, months and days plus totals.`,
      example: `Born on 1 January 2000, on 1 January 2026 the person is exactly 26 years old.`,
      interpret: `Total weeks, months and days are approximate equivalents of the elapsed period.`,
      limits: `It ignores the time of day and rejects future dates; the reference date is optional for past calculations.`,
    },
  },
  'contador-caracteres': {
    es: {
      how: `Recorre el texto y cuenta caracteres con y sin espacios, palabras, letras, dígitos, signos y líneas.`,
      example: `Un texto con 140 caracteres contando espacios puede superar el límite de una publicación si solo miras los caracteres sin espacios.`,
      interpret: `Revisa la cifra que necesitas: no es lo mismo el recuento total que el de palabras.`,
      limits: `Cuenta caracteres Unicode como los interpreta el navegador; no replica las reglas de cada plataforma.`,
    },
    en: {
      how: `It scans the text and counts characters with and without spaces, words, letters, digits, punctuation and lines.`,
      example: `A text with 140 characters including spaces may exceed a post limit if you only count characters without spaces.`,
      interpret: `Check the figure you need: total characters and word count are not the same.`,
      limits: `It counts Unicode characters as the browser interprets them; it does not replicate each platform's rules.`,
    },
  },
  timestamp: {
    es: {
      how: `Interpreta el valor como segundos o milisegundos Unix (lo detecta por su magnitud) y lo convierte a fecha y hora locales, o hace el proceso inverso.`,
      example: `1700000000 corresponde al 14 de noviembre de 2023 en hora UTC; en tu navegador se muestra tu hora local.`,
      interpret: `Un mismo timestamp corresponde a horas distintas según la zona horaria.`,
      limits: `Usa la zona horaria del navegador y no permite elegir otra ni aplicar horario de verano histórico.`,
    },
    en: {
      how: `It reads the value as Unix seconds or milliseconds (detected by magnitude) and converts it to local date and time, or does the reverse.`,
      example: `1700000000 corresponds to 14 November 2023 in UTC; your browser shows it in your local time.`,
      interpret: `The same timestamp maps to different clock times depending on the time zone.`,
      limits: `It uses the browser's time zone and cannot select another or apply historical daylight saving rules.`,
    },
  },
  porcentaje: {
    es: {
      how: `Resuelve tres casos: cuánto es el X % de Y, qué porcentaje es A de B y la variación porcentual entre A y B.`,
      example: `El 25 % de 80 es 20; 30 es el 20 % de 150; pasar de 100 a 125 es un incremento del 25 %.`,
      interpret: `Junto al resultado se muestra la operación realizada para que puedas comprobarlo.`,
      limits: `Si el valor inicial es cero no se puede calcular la variación porcentual; la herramienta lo advierte.`,
    },
    en: {
      how: `It solves three cases: what X% of Y is, what percentage A is of B and the percentage change from A to B.`,
      example: `25% of 80 is 20; 30 is 20% of 150; going from 100 to 125 is a 25% increase.`,
      interpret: `The operation is shown alongside the result so you can check it.`,
      limits: `If the starting value is zero, percentage change cannot be calculated; the tool warns you.`,
    },
  },
  propina: {
    es: {
      how: `Aplica el porcentaje de propina al total de la cuenta, lo suma y divide el resultado entre el número de personas.`,
      example: `Cuenta de 80 €, 10 % de propina y 4 personas: 88 € en total y 22 € por persona.`,
      interpret: `Muestra la propina total y el pago por comensal para repartir sin ambigüedades.`,
      limits: `No redondea a monedas concretas; comprueba el resultado si necesitas importes exactos en efectivo.`,
    },
    en: {
      how: `It applies the tip percentage to the bill, adds it and divides the total by the number of people.`,
      example: `An €80 bill, a 10% tip and 4 people: €88 total and €22 per person.`,
      interpret: `It shows the total tip and the amount per person so you can split the bill unambiguously.`,
      limits: `It does not round to specific coins; check the result if you need exact cash amounts.`,
    },
  },
  'interes-simple': {
    es: {
      how: `Aplica la fórmula I = capital × tipo × tiempo. El monto final es capital más intereses, sin capitalización.`,
      example: `1000 € al 5 % anual durante 3 años generan 150 € de intereses y un monto final de 1150 €.`,
      interpret: `El interés se calcula siempre sobre el capital inicial, por lo que crece de forma lineal.`,
      limits: `No incluye comisiones ni impuestos y supone un tipo constante durante todo el plazo.`,
    },
    en: {
      how: `It applies I = principal × rate × time. The final amount is principal plus interest, with no compounding.`,
      example: `€1,000 at 5% per year for 3 years earns €150 in interest and a final amount of €1,150.`,
      interpret: `Interest is always calculated on the initial principal, so it grows linearly.`,
      limits: `It excludes fees and taxes and assumes a constant rate throughout the term.`,
    },
  },
  'numeros-aleatorios': {
    es: {
      how: `Genera números enteros dentro del rango indicado con la Web Crypto API. La opción «sin repetir» descarta duplicados.`,
      example: `Un sorteo del 1 al 100 sin repetir y con 5 números devuelve cinco valores distintos de ese intervalo.`,
      interpret: `Cada generación es independiente: un resultado no influye en el siguiente.`,
      limits: `Si pides más números únicos de los que caben en el rango, la herramienta muestra un error.`,
    },
    en: {
      how: `It generates integers within the chosen range using the Web Crypto API. The “no repeats” option discards duplicates.`,
      example: `A draw from 1 to 100 with no repeats and 5 numbers returns five distinct values from that range.`,
      interpret: `Each generation is independent: one result does not influence the next.`,
      limits: `If you request more unique numbers than the range allows, the tool shows an error.`,
    },
  },
  'codigo-barras': {
    es: {
      how: `Codifica los caracteres permitidos —A–Z, 0–9 y algunos símbolos— en barras y espacios con el formato Code 39.`,
      example: `ABC-123 se convierte en una serie de barras que puedes descargar como PNG.`,
      interpret: `Bajo las barras se muestra el texto original para verificar que la codificación es correcta.`,
      limits: `Code 39 no admite minúsculas ni todos los símbolos; respeta el juego de caracteres indicado.`,
    },
    en: {
      how: `It encodes the allowed characters —A–Z, 0–9 and some symbols— into bars and spaces using Code 39.`,
      example: `ABC-123 becomes a set of bars you can download as a PNG.`,
      interpret: `The original text appears under the bars so you can verify the encoding.`,
      limits: `Code 39 does not support lowercase letters or every symbol; stick to the listed character set.`,
    },
  },
  'lorem-ipsum': {
    es: {
      how: `Ensambla párrafos a partir del texto clásico de relleno, con opción de empezar por «Lorem ipsum dolor sit amet».`,
      example: `Tres párrafos y sesenta palabras generan bloques listos para probar una maqueta.`,
      interpret: `Es texto de relleno: no aporta contenido semántico y debe sustituirse antes de publicar.`,
      limits: `No genera texto con sentido en español; sirve solo para diseño y pruebas de maquetación.`,
    },
    en: {
      how: `It assembles paragraphs from the classic placeholder text, with the option to start with “Lorem ipsum dolor sit amet”.`,
      example: `Three paragraphs and sixty words produce blocks ready for testing a layout.`,
      interpret: `It is filler text: it carries no semantic content and must be replaced before publishing.`,
      limits: `It does not generate meaningful Spanish text; it is only for design and layout testing.`,
    },
  },
  'prestamo-amortizacion': {
    es: {
      how: `Calcula la cuota y la tabla de amortización con el sistema elegido: francés (cuota fija), alemán (capital constante) o americano (intereses y capital al final).`,
      example: `100.000 € al 4 % a 20 años con sistema francés dan una cuota mensual fija; la tabla detalla capital e intereses de cada mes.`,
      interpret: `Compara el total pagado y los intereses de cada sistema antes de decidir.`,
      limits: `Excluye comisiones, seguros e impuestos; los importes son orientativos.`,
    },
    en: {
      how: `It calculates the payment and amortization schedule with the chosen system: French (fixed payment), German (constant principal) or American (interest-only with a final payment).`,
      example: `€100,000 at 4% over 20 years with the French system gives a fixed monthly payment; the schedule details principal and interest each month.`,
      interpret: `Compare the total paid and the interest of each system before deciding.`,
      limits: `It excludes fees, insurance and taxes; amounts are indicative.`,
    },
  },
  'jwt-generator': {
    es: {
      how: `Codifica el header y el payload en Base64URL, calcula la firma HMAC con la clave indicada y une las tres partes con puntos. Al decodificar muestra header y payload.`,
      example: `Un header {"alg":"HS256","typ":"JWT"} y un payload con sub y exp producen un token con forma xxx.yyy.zzz.`,
      interpret: `Decodificar permite leer el contenido, pero no verificar la firma: un token legible no es necesariamente válido.`,
      limits: `No comprueba caducidad ni emisor; valida los tokens en el servidor con la librería de tu lenguaje.`,
    },
    en: {
      how: `It encodes the header and payload in Base64URL, computes the HMAC signature with your key and joins the three parts with dots. Decoding shows header and payload.`,
      example: `A {"alg":"HS256","typ":"JWT"} header and a payload with sub and exp produce a token shaped xxx.yyy.zzz.`,
      interpret: `Decoding lets you read the content but does not verify the signature: a readable token is not necessarily valid.`,
      limits: `It does not check expiry or issuer; validate tokens on the server with your language's library.`,
    },
  },
  'json-formatter': {
    es: {
      how: `Analiza el JSON, señala errores de sintaxis y permite indentarlo, minificarlo, validarlo u ordenar las claves.`,
      example: `{"b":1,"a":2} con ordenar claves y dos espacios de indentación queda con «a» antes que «b».`,
      interpret: `El validador indica la posición aproximada del error para corregir comas o comillas.`,
      limits: `No admite comentarios y el orden de claves duplicadas no es fiable; todo se procesa en el navegador.`,
    },
    en: {
      how: `It parses JSON, flags syntax errors and can indent, minify, validate or sort keys.`,
      example: `{"b":1,"a":2} with sorted keys and two-space indentation places “a” before “b”.`,
      interpret: `The validator points to the approximate error position so you can fix commas or quotes.`,
      limits: `It does not accept comments and duplicate key order is unreliable; everything runs in the browser.`,
    },
  },
  'regex-tester': {
    es: {
      how: `Aplica la expresión regular y las flags elegidas al texto de prueba, mostrando coincidencias, grupos capturados y una explicación por tokens.`,
      example: `El patrón \\d{3}-\\d{2} con la flag global encuentra todas las secuencias del tipo 123-45 en el texto.`,
      interpret: `Los grupos se numeran desde 1; el grupo 0 es la coincidencia completa.`,
      limits: `Usa el motor del navegador, cuya sintaxis puede diferir de otros lenguajes o versiones.`,
    },
    en: {
      how: `It applies the regular expression and chosen flags to the test string, showing matches, captured groups and a token-by-token explanation.`,
      example: `The pattern \\d{3}-\\d{2} with the global flag finds every 123-45 sequence in the text.`,
      interpret: `Groups are numbered from 1; group 0 is the full match.`,
      limits: `It uses the browser's engine, whose syntax may differ from other languages or versions.`,
    },
  },
  'date-format-converter': {
    es: {
      how: `Detecta el formato de entrada —ISO, timestamp Unix, fechas EU/US y otros— y lo reescribe en el formato elegido.`,
      example: `1700000000 (Unix) se convierte en 2023-11-14 en formato ISO, según la zona horaria.`,
      interpret: `Muestra la fecha interpretada para que compruebes que se ha leído como esperabas.`,
      limits: `Las fechas ambiguas como 03/04/2026 pueden leerse de dos formas: elige el patrón adecuado.`,
    },
    en: {
      how: `It detects the input format —ISO, Unix timestamp, EU/US dates and others— and rewrites it in the chosen format.`,
      example: `1700000000 (Unix) becomes 2023-11-14 in ISO format, depending on the time zone.`,
      interpret: `It shows the interpreted date so you can check it was read as intended.`,
      limits: `Ambiguous dates such as 03/04/2026 can be read two ways: choose the correct pattern.`,
    },
  },
  'inflation-calculator': {
    es: {
      how: `Aplica una tasa anual —personalizada o de referencia INE, BCE, BLS y ONS— durante los años indicados, hacia adelante, hacia atrás o de forma acumulada.`,
      example: `1000 € y una tasa media del 3 % durante cinco años dan un valor nominal mayor, pero menor poder adquisitivo.`,
      interpret: `Compara la cifra nominal con el poder adquisitivo para ver cuánto vale realmente el dinero.`,
      limits: `Usa tasas medias de referencia, no el IPC real de cada año ni el de tu municipio.`,
    },
    en: {
      how: `It applies an annual rate —custom or reference INE, ECB, BLS and ONS— over the chosen number of years, forwards, backwards or cumulatively.`,
      example: `€1,000 at an average 3% rate for five years give a higher nominal value but lower purchasing power.`,
      interpret: `Compare the nominal figure with purchasing power to see what the money is really worth.`,
      limits: `It uses average reference rates, not the actual CPI for each year or for your city.`,
    },
  },
  descuento: {
    es: {
      how: `Calcula el descuento como precio original × porcentaje ÷ 100. El precio final es la diferencia y el ahorro coincide con el descuento.`,
      example: `100 € con 25 % de descuento: 25 € de ahorro y 75 € de precio final.`,
      interpret: `Comprueba si el porcentaje se aplica sobre el precio original y no sobre uno ya rebajado.`,
      limits: `No contempla redondeos comerciales, impuestos incluidos ni descuentos sucesivos.`,
    },
    en: {
      how: `It calculates the discount as original price × percentage ÷ 100. The final price is the difference and the saving equals the discount.`,
      example: `€100 with a 25% discount: €25 saved and €75 final price.`,
      interpret: `Check whether the percentage applies to the original price rather than an already reduced one.`,
      limits: `It does not account for commercial rounding, included taxes or successive discounts.`,
    },
  },
  contrasenas: {
    es: {
      how: `Genera caracteres aleatorios con la Web Crypto API según la longitud y los juegos de caracteres marcados, y calcula una estimación de fortaleza.`,
      example: `Una contraseña de 16 caracteres con mayúsculas, minúsculas, números y símbolos produce un valor distinto en cada generación.`,
      interpret: `La fortaleza crece con la longitud y con el tamaño del alfabeto; una frase de paso larga puede ser tan segura como una contraseña corta llena de símbolos.`,
      limits: `No reutilices contraseñas entre servicios y guárdalas en un gestor. La herramienta no conserva lo generado.`,
    },
    en: {
      how: `It generates random characters with the Web Crypto API according to the chosen length and character sets, and estimates strength.`,
      example: `A 16-character password using uppercase, lowercase, numbers and symbols produces a different value on every generation.`,
      interpret: `Strength grows with length and alphabet size; a long passphrase can be as secure as a short symbol-heavy password.`,
      limits: `Do not reuse passwords across services and store them in a manager. The tool does not keep what it generates.`,
    },
  },
  qr: {
    es: {
      how: `Convierte el texto o enlace en una matriz de módulos con corrección de errores; puedes ajustar tamaño, color y margen.`,
      example: `Pega una URL como https://ejemplo.com/ofertas, genera el código y descárgalo en SVG para imprimirlo.`,
      interpret: `Cuanto más contenido tiene el QR, mayor es su versión y más densa la matriz. Un contraste bajo entre color y fondo dificulta la lectura.`,
      limits: `La capacidad depende del nivel de corrección y del contenido. No codifiques datos sensibles: cualquier lector puede verlos.`,
    },
    en: {
      how: `It turns text or a link into a module matrix with error correction; you can adjust size, colour and margin.`,
      example: `Paste a URL such as https://example.com/offers, generate the code and download it as SVG for printing.`,
      interpret: `The more content a QR holds, the higher its version and the denser the matrix. Low contrast between colour and background makes scanning harder.`,
      limits: `Capacity depends on the error-correction level and content. Do not encode sensitive data: any scanner can read it.`,
    },
  },
  hash: {
    es: {
      how: `Calcula un resumen de longitud fija del texto con SHA-256 o MD5, según el algoritmo; ambos se obtienen localmente en el navegador.`,
      example: `La palabra «hola» produce un SHA-256 de 64 caracteres hexadecimales y un MD5 de 32.`,
      interpret: `Un cambio mínimo en el texto altera por completo el resumen, por lo que sirve para comparar si dos contenidos son idénticos.`,
      limits: `Un hash no se puede revertir y MD5 no es seguro para contraseñas. Para integridad usa SHA-256.`,
    },
    en: {
      how: `It computes a fixed-length digest of the text with SHA-256 or MD5, depending on the algorithm; both are obtained locally in the browser.`,
      example: `The word “hello” produces a 64-character hexadecimal SHA-256 and a 32-character MD5.`,
      interpret: `A tiny change in the text completely alters the digest, so it is useful for checking whether two contents are identical.`,
      limits: `A hash cannot be reversed and MD5 is not secure for passwords. Use SHA-256 for integrity checks.`,
    },
  },
};
