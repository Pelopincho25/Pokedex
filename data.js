// Datos extraídos del Tema 3 – Etiología de la enfermedad periodontal (Periodoncia 25-26)
window.COMPLEJOS = {
  rojo:     {nombre:"Complejo rojo",     color:"#d93636", desc:"El más patógeno. Colonizadores tardíos. Predomina en bolsas profundas y placa subgingival."},
  naranja:  {nombre:"Complejo naranja",  color:"#ee8a1c", desc:"Puente entre colonizadores iniciales y complejo rojo. Su crecimiento precede al rojo."},
  verde:    {nombre:"Complejo verde",    color:"#3a9d4a", desc:"Colonizador inicial. Capnocytophaga, A.a. serotipo a, E. corrodens, C. concisus."},
  amarillo: {nombre:"Complejo amarillo", color:"#d4b40f", desc:"Colonizador inicial. Streptococcus."},
  violeta:  {nombre:"Complejo violeta",  color:"#8b44b5", desc:"Colonizador inicial. V. parvula y A. odontolyticus."},
  actino:   {nombre:"Actinomyces",       color:"#5c8a3c", desc:"Colonizadores iniciales (grupo asociado al amarillo)."},
  ninguno:  {nombre:"Sin complejo",      color:"#7b8790", desc:"No incluido en los complejos de Socransky (1998)."}
};

window.EVIDENCIA = {
  fuerte:  {nombre:"Evidencia fuerte",  estrellas:"★★★", nota:"World Workshop 1996: designados Periodontopatógenos"},
  moderada:{nombre:"Evidencia moderada",estrellas:"★★☆", nota:"World Workshop 1996"},
  inicial: {nombre:"Evidencia inicial", estrellas:"★☆☆", nota:"World Workshop 1996"},
  na:      {nombre:"No patógeno / comensal", estrellas:"☆☆☆", nota:"Colonizador inicial o especie de interés ecológico"}
};

window.BACTERIAS = [
{
  id:1, nombre:"Aggregatibacter actinomycetemcomitans", alias:"A.a. · antes Actinobacillus",
  complejo:"verde", evidencia:"fuerte", gram:"neg", forma:"Bacilo de extremos redondeados", o2:"Capnofílico", mov:"Inmóvil", meta:"Sacarolítico",
  emoji:"⭐",
  unico:"Colonias con centro en forma de ESTRELLA en agar sangre. Produce LEUCOTOXINA. Es el patógeno de la Periodontitis Agresiva Localizada (PAL): presente en ~95 % de las lesiones.",
  cultivo:"Colonias convexas pequeñas con centro estrellado en agar sangre. Descubierto su papel por Jørgen Slots (1980) con un medio selectivo creado por él.",
  asociacion:["~95 % de lesiones en PAL (Gillespie & Hawkey 2006).","También en periodontitis crónica, pero menos frecuente y en menor cantidad.","6 serotipos (a–f): el 'b' predomina en PAL (EE. UU.), el 'a' en periodontitis crónica.","Más concentración en lesiones de progresión rápida.","Baja en salud, gingivitis y sitios desdentados."],
  eliminacion:"Si se elimina → éxito del tratamiento. Si recidiva, se vuelve a encontrar A.a. El fracaso se asocia a no poder reducirlo.",
  huesped:"Respuesta de anticuerpos séricos ENORMEMENTE elevada en PAL; síntesis local de anticuerpos (suero y saliva) en PAL y PC.",
  virulencia:["Leucotoxina","Colagenasas","Endotoxinas","Epiteliotoxinas","Factor inhibidor de fibroblastos","Factor de reabsorción ósea","Induce citoquinas en macrófagos y altera la función neutrófila","Invade células epiteliales gingivales, endoteliales y epiteliales bucales in vivo"],
  animales:"Induce enfermedad en ratas gnotobióticas.",
  extra:"Colonización: se une al epitelio bucal → placa subgingival → diente mediante fimbrias, o coagregación con otras bacterias. S. sanguis, S. uberis y A. naeslundii (genoespecie 2) lo inhiben con H₂O₂; A.a. los inhibe a ellos con una bacteriocina. Su serotipo 'a' pertenece al complejo verde."
},
{
  id:2, nombre:"Porphyromonas gingivalis", alias:"P.g. · 2.º patógeno periodontal",
  complejo:"rojo", evidencia:"fuerte", gram:"neg", forma:"Cocoide a bacilar corta", o2:"Anaerobio estricto", mov:"Inmóvil", meta:"ASACAROLÍTICO",
  emoji:"🖤",
  unico:"Bacteroides de pigmentación NEGRA y ASACAROLÍTICO (no fermenta carbohidratos). Produce GINGIPAÍNA. Relación positiva fuerte con la profundidad de bolsa. Hasta 160× más resistente al metronidazol dentro del biofilm.",
  cultivo:"Colonias pardo-negras en agar sangre. Grupo inicialmente llamado Bacterium melaninogenicus (Burdon 1928). A finales de los 70 se separaron: asacarolíticos (P. gingivalis), fermentación intermedia (P. intermedia) y muy sacarolíticos (P. melaninogenica).",
  asociacion:["Poco frecuente y escaso en salud y gingivitis; frecuente en formas destructivas.","Aumenta en sitios deteriorados o en progresión (Albandar 1997).","Relación positiva fuerte con profundidad de bolsa (Socransky & Haffajee 2005).","Su presencia indica riesgo aumentado de pérdida ósea y de inserción."],
  eliminacion:"Si se elimina → éxito. Se reduce en sitios curados; persiste en recidivas y bolsas profundas residuales (Mombelli 2000).",
  huesped:"Respuestas inmunitarias locales y sistémicas intensas. ~5 % de las células plasmáticas de lesiones avanzadas forman anticuerpos contra sus FIMBRIAS (Ogawa 1989).",
  virulencia:["Gingipaína","Colagenasa","Proteasas (incluidas las que destruyen inmunoglobulinas)","Hemolisinas","Endotoxinas","Ácidos grasos, amoníaco, sulfuro de hidrógeno, indol","Vesículas extracelulares → pérdida de receptores CD14 de macrófagos","Polisacárido capsular (afecta a PMN, induce citoquinas)","Inhibe la migración de PMN a través del epitelio","Invade células epiteliales bucales y endoteliales; adherencia mediada por fimbrias"],
  animales:"Fuerte relación con periodontitis natural o inducida por ligaduras en perros, ovejas y monos.",
  extra:"Colonizador tardío (último) de la placa. F. nucleatum es decisivo para su supervivencia en el biofilm. Miembro del complejo rojo junto a T. forsythia y T. denticola."
},
{
  id:3, nombre:"Tannerella forsythia", alias:"antes Bacteroides forsythus · 3.er patógeno",
  complejo:"rojo", evidencia:"fuerte", gram:"neg", forma:"Fusiforme muy pleomorfo", o2:"Anaerobio", mov:"Inmóvil", meta:"—",
  emoji:"🐌",
  unico:"MUY DIFÍCIL DE CULTIVAR: necesita 7–14 días para formar colonias diminutas y crece mejor en cocultivo con F. nucleatum. Especie más frecuente en pacientes REFRACTARIOS. Posee CAPA S de dos glucoproteínas.",
  cultivo:"Descrito primero como un Bacteroides fusiforme. Colonias diminutas tras 7–14 días; mejora con F. nucleatum (Socransky 1988).",
  asociacion:["Mayor recuento, proporción y prevalencia en periodontitis que en salud.","Más en destrucción activa y abscesos que en gingivitis.","Más en lesiones en progresión que inactivas (Dzink 1988).","Riesgo 5,3× de perder inserción en al menos un sitio si persiste (Tran 2001).","Especie más frecuente en refractarios (Listgarten 1993)."],
  eliminacion:"Disminuye tras raspado y alisado, cirugía o antibiótico sistémico. Las lesiones recurrentes la contienen.",
  huesped:"Anticuerpo elevado en periodontitis; EXTREMADAMENTE elevado en un subgrupo de periodontitis refractaria.",
  virulencia:["Endotoxinas","Capa S (dos glucoproteínas)","Induce citoquinas","Actividad proteolítica tipo tripsina","Metilglioxal","Induce apoptosis","Invade células epiteliales in vitro e in vivo","Especie más detectada en la superficie o interior de células epiteliales de bolsas (Dibart 1998)"],
  animales:"Media la formación de abscesos subcutáneos en ratas. Aislada también en gatos, monos y perros.",
  extra:"Miembro del complejo rojo."
},
{
  id:4, nombre:"Treponema denticola y espiroquetas", alias:"Espiroquetas orales",
  complejo:"rojo", evidencia:"moderada", gram:"neg", forma:"Helicoidal", o2:"Anaerobio", mov:"MÓVIL", meta:"—",
  emoji:"🌀",
  unico:"Forma HELICOIDAL y MÓVIL. Implicadas en la GINGIVITIS ULCERONECROSANTE (GUN). Producen DENTILISINA (proteasa de la familia subtilisina). T. denticola es la única del complejo rojo con evidencia moderada.",
  cultivo:"Muy difíciles de cultivar → en estudios antiguos su patogenicidad pudo pasar inadvertida al mezclarse con espiroquetas no patógenas.",
  asociacion:["Escasas o nulas en salud; bajas-moderadas en gingivitis; abundantes en bolsas profundas.","Abundantes en biopsias de GUN (Listgarten & Socransky 1964).","Aumentan el riesgo de gingivitis y periodontitis en un sitio.","T. denticola: más en enfermedad y en placa subgingival que supragingival."],
  eliminacion:"T. denticola disminuye en sitios tratados con éxito; no cambia o aumenta en los que no responden (Simonson 1992).",
  huesped:"Su localización junto al epitelio de la bolsa facilita adherencia e invasión de tejidos adyacentes.",
  virulencia:["Dentilisina (subtilisina): degrada fibronectina, laminina y fibrinógeno","Puede prolongar el remodelado tisular y retrasar la cicatrización tras el tratamiento"],
  animales:"—",
  extra:"Últimos colonizadores de la placa junto con P. gingivalis y bacilos móviles gramnegativos. Localizadas en la zona apical de la bolsa, débilmente adheridas y separadas del epitelio por leucocitos."
},
{
  id:5, nombre:"Prevotella intermedia / P. nigrescens", alias:"Bacteroides pigmentados de negro",
  complejo:"naranja", evidencia:"moderada", gram:"neg", forma:"Bacilo", o2:"Anaerobio", mov:"Inmóvil", meta:"Sacarolítico moderado",
  emoji:"👯",
  unico:"DOS especies INDISTINGUIBLES fenotípicamente pero diferentes en el ADN. Colonias negras. Sacarolíticas MODERADAS (a diferencia de P. gingivalis, asacarolítica). Inducen liberación de MMP-8 y MMP-9.",
  cultivo:"Colonias negras en agar sangre.",
  asociacion:["Frecuencia alta en GUN (Loesche 1982).","Ciertas formas de periodontitis y sitios en progresión de periodontitis crónica.","En espacios intercelulares de biopsias de bolsas en periodontitis agresiva (Hillman 1998)."],
  eliminacion:"—",
  huesped:"—",
  virulencia:["Mayor liberación de MMP-8 y MMP-9 en bolsas","Invade células epiteliales in vitro","Factores de virulencia parecidos a P. gingivalis"],
  animales:"Induce pérdida ósea en ratas.",
  extra:"P. intermedia es uno de los gramnegativos que se coagregan en la fase IV de formación de placa. P. nigrescens depende de F. nucleatum para sobrevivir en el biofilm."
},
{
  id:6, nombre:"Fusobacterium nucleatum", alias:"El 'puente' del biofilm",
  complejo:"naranja", evidencia:"moderada", gram:"neg", forma:"Bacilo fusiforme", o2:"Anaerobio", mov:"Inmóvil", meta:"—",
  emoji:"🌉",
  unico:"Su función principal es FACILITAR LA COAGREGACIÓN entre especies: se une a facultativas y anaerobias y REDUCE el potencial redox, creando el nicho para P. gingivalis y P. nigrescens. T. forsythia crece mejor con él.",
  cultivo:"Bacilo gramnegativo fusiforme anaerobio.",
  asociacion:["Prevalece en periodontitis (Papapanou 2000) y abscesos periodontales (Herrera 2000).","Disminuye tras el tratamiento (Haffajee 2006b)."],
  eliminacion:"Disminuye tras el tratamiento.",
  huesped:"Títulos séricos de IgG e IgM contra sus lipopolisacáridos superiores en periodontitis.",
  virulencia:["Induce apoptosis de células mononucleares y PMN","Induce colagenasa 3 en células epiteliales","Libera citocinas, elastasa y radicales de oxígeno desde leucocitos","Produce una proteasa"],
  animales:"—",
  extra:"Decisivo para la supervivencia de anaerobios en el biofilm (heterogeneidad fisiológica). Identificado en periimplantitis."
},
{
  id:7, nombre:"Campylobacter rectus", alias:"El vibrión",
  complejo:"naranja", evidencia:"moderada", gram:"neg", forma:"VIBRIÓN corto", o2:"Anaerobio", mov:"MÓVIL", meta:"Usa H₂ o formato",
  emoji:"⚡",
  unico:"Forma de VIBRIÓN MÓVIL. Inusual porque usa HIDRÓGENO o FORMATO como fuente de energía. Capa S paracristalina. Abundante en NIÑOS (dentición primaria, mixta y permanente).",
  cultivo:"Vibrión móvil gramnegativo anaerobio corto.",
  asociacion:["Abundante en sitios subgingivales de niños (Hayashi 2006).","Más en periodontitis agresiva que en otras formas (Gajardo 2005).","Menor cantidad tras tratamiento exitoso (Colombo 2005)."],
  eliminacion:"Disminuye tras el tratamiento periodontal exitoso.",
  huesped:"Incrementa la expresión de citocinas proinflamatorias en el inicio de la periodontitis; la capa S modera esa reacción y facilita su supervivencia.",
  virulencia:["Capa S (proteína en red paracristalina)","Leucotoxina","Estimula fibroblastos gingivales a producir IL-6 e IL-8"],
  animales:"—",
  extra:"Comparte capa S con T. forsythia y leucotoxina con A.a."
},
{
  id:8, nombre:"Micromonas micros", alias:"antes Peptostreptococcus micros",
  complejo:"naranja", evidencia:"moderada", gram:"pos", forma:"Coco pequeño", o2:"Anaerobio", mov:"Inmóvil", meta:"Asacarolítico",
  emoji:"🔵",
  unico:"El ÚNICO COCO GRAMPOSITIVO entre los periodontopatógenos. Dos genotipos: LISO y RUGOSO; el LISO se asocia más a periodontitis.",
  cultivo:"Coco grampositivo anaerobio pequeño y asacarolítico.",
  asociacion:["Más en sitios con destrucción periodontal que en gingivitis o salud (Papapanou 2000).","En sitios activos de destrucción (Dzink 1988)."],
  eliminacion:"Disminuye tras el tratamiento exitoso (Haffajee 1988).",
  huesped:"—",
  virulencia:["Proteasas (Grenier & Bouclin 2006)"],
  animales:"—",
  extra:"Identificado en periimplantitis."
},
{
  id:9, nombre:"Eubacterium nodatum", alias:"Eubacterium",
  complejo:"naranja", evidencia:"moderada", gram:"pos", forma:"Bacilo", o2:"Anaerobio", mov:"—", meta:"—",
  emoji:"🌿",
  unico:"Grampositivo del complejo naranja con evidencia moderada. Citado en 'Otras' especies.",
  cultivo:"—", asociacion:["Evidencia moderada (World Workshop 1996).","Miembro del complejo naranja."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:""
},
{
  id:10, nombre:"Streptococcus 'milleri'", alias:"S. intermedius, S. constellatus, S. anginosus",
  complejo:"naranja", evidencia:"moderada", gram:"pos", forma:"Coco", o2:"Anaerobio facultativo", mov:"Inmóvil", meta:"Sacarolítico",
  emoji:"🔗",
  unico:"S. intermedius: evidencia moderada. S. constellatus: miembro del complejo naranja. Grupo 'milleri'.",
  cultivo:"—", asociacion:["S. intermedius en lista de evidencia moderada.","S. constellatus en complejo naranja."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:""
},
{
  id:11, nombre:"Eikenella corrodens", alias:"E. corrodens",
  complejo:"verde", evidencia:"inicial", gram:"neg", forma:"Bacilo", o2:"Capnofílico", mov:"Inmóvil", meta:"—",
  emoji:"🟢",
  unico:"Evidencia INICIAL y miembro del complejo VERDE (colonizador inicial).",
  cultivo:"—", asociacion:["Evidencia inicial (1996).","Complejo verde."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:""
},
{
  id:12, nombre:"Capnocytophaga spp.", alias:"Capnocytophaga",
  complejo:"verde", evidencia:"na", gram:"neg", forma:"Bacilo", o2:"Capnofílico", mov:"Deslizante", meta:"—",
  emoji:"🧲",
  unico:"En el medio subgingival puede unirse DIRECTAMENTE AL CEMENTO y crear una base distinta para la sucesión bacteriana.",
  cultivo:"—", asociacion:["Colonizador gramnegativo de la fase IV (coagregación secundaria).","Complejo verde."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:""
},
{
  id:13, nombre:"Veillonella parvula", alias:"Veillonella",
  complejo:"violeta", evidencia:"na", gram:"neg", forma:"Coco", o2:"Anaerobio", mov:"Inmóvil", meta:"Usa ácido láctico",
  emoji:"🍇",
  unico:"Anaerobio que utiliza el ÁCIDO LÁCTICO producido por bacterias acidogénicas como fuente de energía (alimentación cruzada), aumentando su patogenicidad.",
  cultivo:"—", asociacion:["Gramnegativo de la fase IV de formación de placa.","Complejo violeta junto a A. odontolyticus."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:""
},
{
  id:14, nombre:"Actinomyces spp.", alias:"A. israelii, A. viscosus, A. naeslundii, A. odontolyticus",
  complejo:"actino", evidencia:"na", gram:"pos", forma:"Bacilo", o2:"Anaerobio facultativo", mov:"Inmóvil", meta:"Sacarolítico",
  emoji:"🌱",
  unico:"En GINGIVITIS el cambio predominante de la placa SUPRAGINGIVAL es el AUMENTO de A. israelii y A. viscosus con disminución de cocos grampositivos. A. naeslundii (genoespecie 2) inhibe a A.a. con H₂O₂.",
  cultivo:"—", asociacion:["Bacilos grampositivos que superan a los estreptococos en la fase II.","A. odontolyticus: complejo violeta. Resto: complejo amarillo/Actinomyces.","Dominan la placa subgingival adherida al diente."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:"Se adhieren a la película mediante adhesinas y sirven de receptores para gramnegativos."
},
{
  id:15, nombre:"Streptococcus sanguis", alias:"S. sanguis · colonizador pionero",
  complejo:"amarillo", evidencia:"na", gram:"pos", forma:"Coco", o2:"Anaerobio facultativo", mov:"Inmóvil", meta:"Sacarolítico",
  emoji:"🥇",
  unico:"Es el MÁS PREDOMINANTE en la placa de 24 HORAS. Junto a S. uberis inhibe a A.a. mediante PERÓXIDO DE HIDRÓGENO; A.a. le responde con una bacteriocina.",
  cultivo:"—", asociacion:["Colonización inicial dominada por cocos facultativos grampositivos.","Complejo amarillo."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:"Ejemplo clave de cómo la flora residente puede PREVENIR el establecimiento de patógenos."
},
{
  id:16, nombre:"Bacilos entéricos y otros", alias:"Pseudomonas, Klebsiella, Enterobacter, Selenomonas, Staphylococcus, hongos",
  complejo:"ninguno", evidencia:"inicial", gram:"neg", forma:"Variable", o2:"Variable", mov:"Variable", meta:"—",
  emoji:"❔",
  unico:"Grupo de EVIDENCIA INICIAL: E. cloacae, E. agglomerans, K. pneumoniae, K. oxytoca, P. aeruginosa, Selenomonas, Staphylococcus y hongos.",
  cultivo:"—", asociacion:["Evidencia inicial (1996)."],
  eliminacion:"—", huesped:"—", virulencia:[], animales:"—", extra:"Virus con posible papel modificando la respuesta del huésped: Epstein-Barr, citomegalovirus, papilomavirus y herpes simple (Slots 2005)."
}
];

window.TEMAS = [
{ titulo:"Formación de la placa (Egelberg 1965)", items:[
  ["Fase I","Película adquirida: glucoproteínas salivales (mucinas) y anticuerpos sobre la hidroxiapatita (carga −). Protege, lubrica, evita desecación y sirve de sustrato."],
  ["Fase II","Adhesión de colonizadores iniciales: cocos facultativos grampositivos (24 h: S. sanguis predominante). Después bacilos grampositivos (Actinomyces) superan a los estreptococos. Se unen con ADHESINAS."],
  ["Fase III","Multiplicación bacteriana."],
  ["Fase IV","Coagregación secundaria y maduración: Veillonella, fusobacterias, Capnocytophaga, P. intermedia. Últimos: P. gingivalis, bacilos móviles gramnegativos y espiroquetas."]
]},
{ titulo:"Biofilm (Costerton 1978; Serrano 2005)", items:[
  ["Composición","Bacterias 15–20 % del volumen; matriz/glicocálix 75–80 %. Torres o setas separadas por microcanales de agua."],
  ["Heterogeneidad fisiológica","Micronichos distintos (O₂, CO₂, pH, nutrientes) a solo 10 µm. F. nucleatum reduce el redox y permite anaerobios."],
  ["Fenotipo sésil","Más resistente a antimicrobianos. P. gingivalis: hasta 160× más resistente al metronidazol en biofilm. Hay que desorganizarlo mecánicamente."],
  ["Quorum sensing","Expresión génica regulada por densidad bacteriana: factores de virulencia, resistencia antibiótica, estructura del biofilm."],
  ["Capacidad adaptativa","Puede involucionar y rebrotar. Ventajas: protección, captación de nutrientes, alimentación cruzada."]
]},
{ titulo:"Placa supragingival vs subgingival", items:[
  ["Supragingival","Poca en salud. En gingivitis ↑ A. israelii y A. viscosus, ↓ cocos grampositivos. Expuesta a la saliva (defensa intensa)."],
  ["Subgingival: 3 zonas","1) Adherida al diente: bacilos grampositivos (igual que supra; Capnocytophaga puede unirse al cemento). 2) Asociada al epitelio. 3) Apical: bacilos gramnegativos y espiroquetas débilmente adheridos, separados del epitelio por leucocitos."],
  ["Por qué anaerobia","Los aerobios agotan el O₂ → cae el redox → predominan anaerobios. Nutrientes extra: células destruidas y metabolitos cruzados (lactato → Veillonella). Defensa menos eficaz (líquido gingival)."],
  ["Periimplantaria","Pasa de cocos grampositivos a anaerobios gramnegativos. Igual que la periodontal: A.a., P.g., T. forsythia, P. intermedia, M. micros, F. nucleatum. Colonizan implantes en 6 meses."]
]},
{ titulo:"Cálculo = placa mineralizada", items:[
  ["Cristales","Brushita, octofosfato de calcio, hidroxiapatita y whitlockita."],
  ["Supragingival","Blanco-amarillo, dureza moderada, por capas heterogéneas. Mineral medio 37 % (16–51 %). Octofosfato externo, hidroxiapatita interno, brushita en cálculos <2 semanas. Junto a conductos salivales: lingual anteroinferiores y vestibular 1.os molares superiores."],
  ["Subgingival","Más oscuro y duro (líquido crevicular + sangre; capas homogéneas). Mineral medio 58 % (32–78 %). Predomina WHITLOCKITA. Se detecta por tacto; radiografía solo si es grande."],
  ["Papel","Hasta 1955 se creía causa. Es placa mineralizada siempre cubierta de placa; no contacta con la encía. Factor etiológico SECUNDARIO (modificador local): el factor retentivo de placa más importante."]
]},
{ titulo:"Hipótesis y criterios de patogenicidad", items:[
  ["Placa no específica (años 50)","Cualquier acúmulo produce inflamación; la cantidad basta."],
  ["Placa específica","Solo cierta placa es patógena: depende de microorganismos específicos. Origen de los periodontopatógenos."],
  ["Postulados de Koch (3)","1) Aislado de cada caso. 2) No cultivado en otras formas o en sanos. 3) Induce enfermedad en animales tras cultivo puro."],
  ["Postulados de Socransky (6)","1) Asociación. 2) Eliminación. 3) Respuesta del huésped. 4) Factores de virulencia. 5) Estudios en animales. 6) Evaluación del riesgo (DNA-DNA checkerboard, PCR). Los 5 primeros son los más usados."],
  ["World Workshop 1996","Fuerte: A.a., P. gingivalis, T. forsythia. Moderada: P. intermedia/nigrescens, C. rectus, E. nodatum, F. nucleatum, M. micros, S. intermedius, T. denticola y espiroquetas. Inicial: E. corrodens, entéricos, Pseudomonas, Selenomonas, Staphylococcus, hongos."]
]},
{ titulo:"Requisitos para iniciar/progresar la enfermedad", items:[
  ["1. Patógeno virulento","No todos los clones son igual de virulentos; necesita todos los elementos genéticos, estar en la localización correcta (zona apical) y en número suficiente."],
  ["2. Medio local","Interacciones: S. sanguis/S. uberis/A. naeslundii g.2 inhiben a A.a. (H₂O₂); A.a. los inhibe (bacteriocina). Temperatura, osmolaridad, hierro, Mg, Ca modulan la virulencia."],
  ["3. Huésped susceptible","Factores ambientales y del huésped (sistémicos y locales)."],
  ["Mecanismos de daño","Toxinas, enzimas (colagenasa, proteasa), antígenos, desechos (amoníaco, H₂S) e invasión tisular."],
  ["Defensa local","Epitelio intacto, queratinización, líquido crevicular (anticuerpos, lavado), saliva, músculos y lengua."]
]}
];

window.QUIZ = [
  {q:"¿Qué bacteria forma colonias con centro en forma de estrella en agar sangre?", a:"Aggregatibacter actinomycetemcomitans", opts:["Porphyromonas gingivalis","Tannerella forsythia","Campylobacter rectus"]},
  {q:"¿Cuáles son las TRES especies del complejo rojo?", a:"P. gingivalis, T. forsythia y T. denticola", opts:["P. gingivalis, A.a. y F. nucleatum","P. intermedia, F. nucleatum y C. rectus","A.a., E. corrodens y Capnocytophaga"]},
  {q:"¿Qué patógeno es asacarolítico y de pigmentación negra?", a:"Porphyromonas gingivalis", opts:["Prevotella intermedia","Prevotella melaninogenica","Fusobacterium nucleatum"]},
  {q:"¿Qué bacteria tarda 7–14 días en formar colonias diminutas?", a:"Tannerella forsythia", opts:["Treponema denticola","Micromonas micros","Eubacterium nodatum"]},
  {q:"¿Qué microorganismo usa hidrógeno o formato como fuente de energía?", a:"Campylobacter rectus", opts:["Veillonella parvula","Fusobacterium nucleatum","Capnocytophaga"]},
  {q:"¿Cuál es el único coco grampositivo entre los periodontopatógenos?", a:"Micromonas micros", opts:["Streptococcus sanguis","Veillonella parvula","Eubacterium nodatum"]},
  {q:"¿Qué proteasa producen las espiroquetas?", a:"Dentilisina", opts:["Gingipaína","Leucotoxina","Colagenasa 3"]},
  {q:"¿Qué función principal tiene F. nucleatum en el biofilm?", a:"Facilitar la coagregación entre especies", opts:["Producir leucotoxina","Mineralizar la placa","Degradar inmunoglobulinas"]},
  {q:"¿Cuántas veces más resistente al metronidazol es P. gingivalis dentro del biofilm?", a:"Hasta 160 veces", opts:["Hasta 16 veces","Hasta 5,3 veces","Hasta 95 veces"]},
  {q:"¿En qué porcentaje de lesiones de PAL está presente A.a.?", a:"~95 %", opts:["~58 %","~37 %","~5 %"]},
  {q:"¿Qué serotipo de A.a. predomina en la periodontitis agresiva localizada (EE. UU.)?", a:"Serotipo b", opts:["Serotipo a","Serotipo c","Serotipo f"]},
  {q:"¿Qué mineral predomina en el cálculo subgingival?", a:"Whitlockita", opts:["Brushita","Octofosfato de calcio","Hidroxiapatita"]},
  {q:"¿Cuántos criterios tienen los postulados de Socransky?", a:"Seis", opts:["Tres","Cuatro","Cinco"]},
  {q:"¿Cuál es el estreptococo más predominante en la placa de 24 horas?", a:"Streptococcus sanguis", opts:["Streptococcus intermedius","Streptococcus constellatus","Streptococcus anginosus"]},
  {q:"¿Qué especie es la más frecuente en pacientes refractarios (Listgarten 1993)?", a:"Tannerella forsythia", opts:["Porphyromonas gingivalis","A. actinomycetemcomitans","Treponema denticola"]},
  {q:"¿Qué especies son indistinguibles fenotípicamente pero distintas en el ADN?", a:"P. intermedia y P. nigrescens", opts:["P. gingivalis y P. melaninogenica","T. forsythia y F. nucleatum","M. micros liso y rugoso"]},
  {q:"¿Qué porcentaje del volumen del biofilm ocupa la matriz?", a:"75–80 %", opts:["15–20 %","37 %","58 %"]},
  {q:"¿Cómo inhibe S. sanguis a A.a.?", a:"Produciendo peróxido de hidrógeno", opts:["Produciendo una bacteriocina","Produciendo leucotoxina","Reduciendo el potencial redox"]},
  {q:"¿Qué bacteria puede unirse directamente al cemento en el medio subgingival?", a:"Capnocytophaga", opts:["Actinomyces viscosus","Veillonella parvula","Eikenella corrodens"]},
  {q:"¿Qué bacteria se encuentra abundante en sitios subgingivales de niños?", a:"Campylobacter rectus", opts:["Porphyromonas gingivalis","Tannerella forsythia","Micromonas micros"]}
];
