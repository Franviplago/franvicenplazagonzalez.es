var D_=Object.defineProperty;var I_=(r,e,t)=>e in r?D_(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Ge=(r,e,t)=>I_(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Gr={name:"Francisco Vicente Plaza González",short:"F. PLAZA",roleLine:"Automation Software Engineer × AI Integration",email:"franvi@hotmail.com",web:"https://franvicenplazagonzalez.es",photo:"img/fran-portrait.jpg",linkedin:"https://www.linkedin.com/in/francisco-vicente-plaza-gonzalez-13a93b105",countries:{europe:["ES","PT","DE","CH","AT","GB","GR","TR"],americas:["US","MX","PA","BR","AR"],asia:["IN","CN","ID"],oceania:["FJ"]},geo:{ES:[40.4,-3.7],PT:[38.7,-9.1],DE:[49,8.4],CH:[46.9,7.4],AT:[48.2,16.4],GB:[55.9,-3.2],GR:[37.98,23.7],TR:[39.9,32.9],US:[39.8,-98.6],MX:[19.4,-99.1],PA:[8.98,-79.5],BR:[-15.8,-47.9],AR:[-34.6,-58.4],IN:[19.1,72.9],CN:[31.2,121.5],ID:[-6.2,106.8],FJ:[-18.1,178.4]},jobs:[{id:"insece",from:"11/2026",to:null,org:"Insece S.L.",place:"Albacete"},{id:"romaco",from:"01/2015",to:"10/2026",org:"Romaco Pharmatechnik GmbH",place:"Karlsruhe"},{id:"edinburgh",from:"2013",to:"2014",org:"Edinburgh",place:"UK"},{id:"teacher",from:"11/2008",to:"06/2012",org:"Consejería de Educación CLM",place:"Albacete"},{id:"site",from:"02/2008",to:"11/2008",org:"SEMI-MAESSA",place:"Madrid"},{id:"tunnel",from:"10/2007",to:"02/2008",org:"ACCIONA",place:"Albacete"}],education:[{id:"ai-master",from:"2026",to:"06/2027",org:"Visual Business School · UTAMED"},{id:"med",from:"2010",to:"2011",org:"UCLM"},{id:"eng",from:"2005",to:"2008",org:"Universitat Politècnica de València"},{id:"ts",from:"2003",to:"2005",org:"CIPFP José Viguer · Valencia"}],machines:{blister:["N 760","N 920","N 921","N 950","N 960","Unity"],sealing:["HM 230","HM 350","HM 500","HM 600","HM 750"]},languages:[{id:"es",level:"native"},{id:"en",level:"fluent"},{id:"de",level:"B2"}],stack:{automation:["Schneider Machine Expert","LMC Motion","SoMachine","CODESYS","TIA Portal","Panasonic FPWIN","Lenze i500"],hmi:["zenon SCADA","Beijer X2 · iX Developer","Web HMI"],field:["Modbus TCP","Industrial Ethernet","VFD","Solar inverters","Irrigation pivots"],ai:["AI agents","Process automation"]}},N_={ch1:"FORMEN",ch2:"FÜLLEN",ch3:"SIEGELN",nav_contact:"Kontakt",hero_sub:"Elf Jahre Programmierung und Inbetriebnahme von Pharma-Verpackungsmaschinen in siebzehn Ländern. Heute bringe ich künstliche Intelligenz aufs Feld und in die Industrie.",hero_hint:"Scrollen, um die Linie zu starten",btn_start:"Start",btn_stop:"Stop",btn_story:"▶ Meine Geschichte in 1 Minute",story_close:"Schließen",btn_recruiter:"Lebenslauf in 30 Sekunden",drag_hint:"Ziehen, um die Maschine zu drehen",f_p1:"Aufgewachsen bin ich in einem Dorf in der Mancha. Dort habe ich gelernt, was ich seitdem an jeder Maschine anwende: beobachten, verstehen, wie sie funktioniert, und mit dem reparieren, was zur Hand ist.",f_p2:"Abitur und eine pragmatische Entscheidung: zuerst ein Handwerk. Staatlich geprüfter Techniker für Elektroinstallationen, danach das Ingenieurstudium.",f_p3:"Seitdem passe ich mich schnell an, was auch kommt, im Leben wie im Beruf: neue Sprache, neues Land, neue Technologie. Und ich gehe erst, wenn es läuft.",l_p1:"Elektrotechnik an der Polytechnischen Universität Valencia. Um es zu finanzieren, Elektriker-Geselle im Tunnel der Hochgeschwindigkeitsbahn: tagsüber Kabel, nachts die Abschlussarbeit.",l_p2:"Bauleiter in Madrid. Berufsschullehrer für angehende Elektriker. Als die Krise kam, Edinburgh: ein Jahr arbeiten, was es gab, und Englisch lernen.",l_p3:"Dann Deutschland. Ich kam ohne Deutschkenntnisse und fast ohne Praxis in der Automatisierung. Ich lernte beides gleichzeitig: morgens Maschinen, abends die Sprache.",l_p4:"Elf Jahre bei Romaco Pharmatechnik: Software für Blister- und Siegelmaschinen, Neuanlagen und SPS-Upgrades, Inbetriebnahmen auf vier Kontinenten. Jede Maschine lief, als ich ging.",st_years:"Jahre Automatisierung von Pharma-Verpackung",st_countries:"Länder mit Inbetriebnahmen",st_continents:"Kontinente",st_running:"Maschinen stillstehend hinterlassen",globe_title:"Siebzehn Länder. Tippe jedes an, um es zu versiegeln.",globe_hint:"Ziehen zum Drehen · Punkt antippen",globe_count:"versiegelt",cc_clients:"Kunden",cc_none:"Inbetriebnahmen und Service",cc_hint:"Nochmals tippen, um das Siegel zu entfernen",g_skip:"Überspringen",g_done:"Nächste Station ↓",g_title1:"Baue die Formstation zusammen",g_help1:"Ziehe jedes Teil an seinen Platz oder tippe es an und dann den Platz.",g1_heater:"Heizplatte",g1_die:"Formwerkzeug",g1_servo:"Hubservo",g1_sensor:"Temperatursensor",g_ok1:"Station montiert · Formen OK",g_title2:"Fülle den Blister",g_help2:"Ziehe die Tabletten in die Näpfe oder tippe jeden Napf an.",g_ok2:"10/10 · Füllen OK",g_title3:"Siegle den Blister",g_help3:"Ziehe die Alufolie über den Blister und halte „Siegeln“ gedrückt.",g_press:"Zum Siegeln halten",g_ok3:"Siegeln OK · 180 °C",g_foil:"Alu-Deckfolie",g_place:"Folie auflegen",ct_europe:"Europa",ct_americas:"Amerika",ct_asia:"Asien",ct_oceania:"Ozeanien",m_title:"Die Maschinen, die ich programmiert habe",m_blister:"Blistermaschinen",m_sealing:"Siegelmaschinen",m_note:"Neuanlagen und SPS-Upgrades: aktuelle Software auf Hardware früherer Generationen zum Laufen bringen.",cab:"Qualifiziert für Arbeiten an Schaltschränken, was ein reines Software-Profil nicht bieten kann.",fo_label:"PROJECT_FILES / DO_NOT_OPEN",fo_open:"Öffnen",fo_close:"Schließen",fo_title:"Zwischenzeugnis · Romaco Pharmatechnik GmbH · 03/2026",fo_q1:"Seine Arbeitsmoral und Einsatzbereitschaft sind immer herausragend.",fo_q2:"Auch schwierigste Sachverhalte kann er jederzeit vollständig erfassen und immer zutreffend lösen.",fo_q3:"Herr Plaza hat Projekte in zahlreichen Ländern und auf verschiedenen Kontinenten erfolgreich abgewickelt.",fo_tr:"Originalwortlaut",s_p1:"Heute koordiniere ich bei Insece S.L. die Engineering-Abteilung und entwickle neue Anwendungen. Bewässerungsautomation rund um Albacete und La Roda: Kreisberegnung, Sektoren, Pumpen, Frequenzumrichter, Solarfelder und Wechselrichter sowie webbasierte Bewässerungs- und Anbausteuerung.",s_p2:"Parallel absolviere ich den Master in angewandter KI und Optimierung von Produktionsprozessen. Wieder neues Terrain. Wie immer.",s_seek:"Ich suche eine Position als Automation Software Engineer oder für KI-Integration in industriellen Prozessen. Europa, Vereinigtes Königreich oder USA.",sk_title:"Bedienfeld",sk_auto:"SPS & Motion",sk_hmi:"HMI & SCADA",sk_field:"Feld & Energie",sk_ai:"Künstliche Intelligenz",sk_cab:"Schaltschränke",fin_seal:"Released · 2026 · Status: Available",contact_title:"Sprechen wir.",contact_text:"Ich antworte auf Deutsch, Englisch oder Spanisch.",btn_email:"E-Mail senden",btn_copy:"E-Mail kopieren",copied:"Kopiert",btn_linkedin:"LinkedIn",hmi_booting:"HOCHFAHREN",hmi_idle:"BEREIT",hmi_running:"IN BETRIEB",hmi_estop:"NOT-AUS",hmi_countries:"Länder",hmi_status:"Status",hmi_available:"VERFÜGBAR",es_label:"Not-Aus",es_title:"Not-Aus ausgelöst",es_text:"Alles steht. Wie in der Produktion: Nichts bewegt sich bis zur Quittierung.",es_reset:"Quittieren",rc_summary:"Profil",rc_skills:"Kenntnisse",rc_machines:"Maschinen",rc_countries:"Länder & Kunden",rc_blister:"Blistermaschinen",rc_sealing:"Siegelmaschinen",rc_loc:"Villarta (Cuenca), Spanien",rc_profile:"Automatisierungsingenieur mit über elf Jahren Erfahrung in Programmierung und Inbetriebnahme pharmazeutischer Verpackungsmaschinen (Blister- und Siegelmaschinen) in 17 Ländern. Verbindet SPS und Motion, HMI/SCADA und Schaltschränke mit der Integration von KI in Produktionsprozesse. Derzeit Koordination von Engineering und F&E bei Insece.",jd_edinburgh:"Arbeit in Schottland, um mein Englisch auf professionelles Niveau zu bringen.",jd_teacher:"Unterricht in Elektroinstallation und Automatisierung: Schaltschränke, SPS und Normen.",jd_site:"Bauleitung Elektroinstallationen: Planung, Teams und Subunternehmer.",jd_tunnel:"Elektroinstallation im Hochgeschwindigkeits-Bahntunnel parallel zum Ingenieurstudium.",rc_title:"Lebenslauf in 30 Sekunden",rc_close:"Schließen",rc_exp:"Erfahrung",rc_edu:"Ausbildung",rc_lang:"Sprachen",rc_contact:"Kontakt",rc_print:"Drucken / PDF",rc_now:"heute",jt_insece:"Koordination Engineering & F&E",jt_romaco:"Automation Engineer",jt_edinburgh:"Arbeits- und Sprachjahr",jt_teacher:"Berufsschullehrer Elektroinstallation",jt_site:"Bauleiter",jt_tunnel:"Elektriker-Geselle, Tunnel der Hochgeschwindigkeitsbahn",jd_insece:"Bewässerungs- und Solarautomation (Panasonic FPWIN, Beijer X2 / iX Developer, Websteuerung). KI-Anwendungen.",jd_romaco:"Software für Blister- und Siegelmaschinen (Schneider Machine Expert / LMC, CODESYS, zenon). SPS-Upgrades, Inbetriebnahme und Schulung in 17 Ländern.",e_ai:"Master in angewandter KI und Optimierung von Produktionsprozessen",e_ai_to:"Abschluss 06/2027",e_med:"Master of Education (Sekundarstufe & Berufsbildung)",e_eng:"Elektrotechnik (Ingeniería Técnica)",e_ts:"Staatlich geprüfter Techniker für Elektroinstallationen",lg_es:"Spanisch",lg_en:"Englisch",lg_de:"Deutsch",lv_native:"Muttersprache",lv_fluent:"fließend",lv_b2:"B2, sichere Konversation",pl_hello:"Hola · Hallo · Hello",pl_sound:"Mit Ton starten",pl_mute:"Ohne Ton starten",pl_ready:"Linie bereit",foot:"Entworfen und gebaut wie eine Maschine: damit sie läuft."},U_={ch1:"FORMING",ch2:"FILLING",ch3:"SEALING",nav_contact:"Contact",hero_sub:"Eleven years programming and commissioning pharmaceutical packaging machines in seventeen countries. Now I bring artificial intelligence to farms and factories.",hero_hint:"Scroll to start the line",btn_start:"Start",btn_stop:"Stop",btn_story:"▶ My story in 1 minute",story_close:"Close",btn_recruiter:"CV in 30 seconds",drag_hint:"Drag to rotate the machine",f_p1:"I grew up in a village in La Mancha. That is where I learned what I have since applied to every machine: observe, understand how it works and fix it with whatever is at hand.",f_p2:"Sixth form and a practical decision: learn a trade first. Higher Technician in Electrical Installations, then engineering.",f_p3:"Ever since, I adapt quickly to whatever comes, in life and at work: a new language, a new country, a new technology. And I don't leave until it runs.",l_p1:"Electrical Engineering at the Polytechnic University of Valencia. To pay for it, qualified electrician in the high-speed rail tunnel: cable by day, thesis by night.",l_p2:"Site manager in Madrid. Vocational teacher training new electricians. When the crisis hit, Edinburgh: a year working whatever came along and learning English.",l_p3:"Then Germany. I arrived without speaking German and with almost no hands-on automation experience. I learned both at once: machines in the morning, language in the evening.",l_p4:"Eleven years at Romaco Pharmatechnik: software for blister and sealing machines, new builds and PLC upgrades, commissioning on four continents. Every machine was left running.",st_years:"years automating pharma packaging",st_countries:"countries commissioned",st_continents:"continents",st_running:"machines left stopped",globe_title:"Seventeen countries. Tap each one to seal it.",globe_hint:"Drag to spin · tap a point",globe_count:"sealed",cc_clients:"Clients",cc_none:"Commissioning and service",cc_hint:"Tap again to remove the seal",g_skip:"Skip",g_done:"Next station ↓",g_title1:"Assemble the forming station",g_help1:"Drag each part into its slot, or tap it and then tap the slot.",g1_heater:"Heating plate",g1_die:"Forming die",g1_servo:"Lift servo",g1_sensor:"Temperature sensor",g_ok1:"Station assembled · Forming OK",g_title2:"Fill the blister",g_help2:"Drag the tablets into the cavities, or tap each cavity.",g_ok2:"10/10 · Filling OK",g_title3:"Seal the blister",g_help3:"Drag the aluminium foil over the blister and hold “Seal”.",g_press:"Hold to seal",g_ok3:"Sealing OK · 180 °C",g_foil:"Aluminium foil",g_place:"Place foil",ct_europe:"Europe",ct_americas:"Americas",ct_asia:"Asia",ct_oceania:"Oceania",m_title:"The machines I programmed",m_blister:"Blister machines",m_sealing:"Sealing machines",m_note:"New machines and PLC upgrades: making today's software run on previous-generation hardware.",cab:"Qualified to work on electrical control cabinets, something a pure software profile cannot offer.",fo_label:"PROJECT_FILES / DO_NOT_OPEN",fo_open:"Open",fo_close:"Close",fo_title:"Interim reference · Romaco Pharmatechnik GmbH · 03/2026",fo_q1:"His work ethic and commitment are always outstanding.",fo_q2:"He fully grasps even the most difficult matters at any time and always solves them correctly.",fo_q3:"He has successfully completed projects in numerous countries and on different continents.",fo_tr:"Translated from the German original",s_p1:"Today, at Insece S.L., I coordinate the engineering department and develop new applications. Irrigation automation around Albacete and La Roda: pivots, sectors, pumps, drives, solar fields and inverters, plus web-based irrigation and crop control.",s_p2:"At the same time I am studying a Master's in Applied AI and Production Process Optimisation. New ground again. As always.",s_seek:"Looking for an Automation Software Engineer role or AI integration in industrial processes. Europe, the UK or the US.",sk_title:"Control panel",sk_auto:"PLC & motion",sk_hmi:"HMI & SCADA",sk_field:"Field & energy",sk_ai:"Artificial intelligence",sk_cab:"Control cabinets",fin_seal:"Released · 2026 · Status: Available",contact_title:"Let's talk.",contact_text:"I answer in English, German or Spanish.",btn_email:"Send email",btn_copy:"Copy email",copied:"Copied",btn_linkedin:"LinkedIn",hmi_booting:"BOOTING",hmi_idle:"READY",hmi_running:"RUNNING",hmi_estop:"EMERGENCY STOP",hmi_countries:"Countries",hmi_status:"Status",hmi_available:"AVAILABLE",es_label:"Emergency stop",es_title:"Emergency stop activated",es_text:"Everything halted. Just like on the shop floor: nothing moves until reset.",es_reset:"Reset",rc_summary:"Profile",rc_skills:"Skills",rc_machines:"Machines",rc_countries:"Countries & clients",rc_blister:"Blister machines",rc_sealing:"Sealing machines",rc_loc:"Villarta (Cuenca), Spain",rc_profile:"Automation engineer with more than eleven years programming and commissioning pharmaceutical packaging machinery (blister and sealing machines) in 17 countries. Combines PLC and motion, HMI/SCADA and control cabinets with AI integration in production processes. Currently coordinating engineering and R&D at Insece.",jd_edinburgh:"Worked in Scotland to bring my English to a professional level.",jd_teacher:"Taught electrical installations and automation: control cabinets, PLC and regulations.",jd_site:"Site management of electrical installations: planning, crews and subcontractors.",jd_tunnel:"Electrical installation in the high-speed rail tunnel while finishing my engineering degree.",rc_title:"CV in 30 seconds",rc_close:"Close",rc_exp:"Experience",rc_edu:"Education",rc_lang:"Languages",rc_contact:"Contact",rc_print:"Print / PDF",rc_now:"now",jt_insece:"Engineering coordination & R&D",jt_romaco:"Automation Engineer",jt_edinburgh:"Work & English year",jt_teacher:"Vocational teacher, electrical installations",jt_site:"Site manager",jt_tunnel:"Qualified electrician, high-speed rail tunnel",jd_insece:"Irrigation and solar automation (Panasonic FPWIN, Beijer X2 / iX Developer, web control). AI applications.",jd_romaco:"Software for blister and sealing machines (Schneider Machine Expert / LMC, CODESYS, zenon). PLC upgrades, commissioning and training in 17 countries.",e_ai:"Master's in Applied AI and Production Process Optimisation",e_ai_to:"completing 06/2027",e_med:"Master of Education (secondary & vocational)",e_eng:"Electrical Engineering (Ingeniería Técnica)",e_ts:"Higher Technician in Electrical Installations",lg_es:"Spanish",lg_en:"English",lg_de:"German",lv_native:"native",lv_fluent:"fluent",lv_b2:"B2, fluent conversation",pl_hello:"Hola · Hallo · Hello",pl_sound:"Enter with sound",pl_mute:"Enter without sound",pl_ready:"Line ready",foot:"Designed and built like a machine: to keep running."},O_={ch1:"FORMADO",ch2:"LLENADO",ch3:"SELLADO",nav_contact:"Contacto",hero_sub:"Once años programando y poniendo en marcha máquinas de packaging farmacéutico en diecisiete países. Ahora llevo la inteligencia artificial al campo y a la industria.",hero_hint:"Haz scroll para arrancar la línea",btn_start:"Start",btn_stop:"Stop",btn_story:"▶ Mi historia en 1 minuto",story_close:"Cerrar",btn_recruiter:"CV en 30 segundos",drag_hint:"Arrastra para girar la máquina",f_p1:"Crecí en un pueblo de La Mancha. Allí aprendí lo que después he aplicado en cada máquina: observar, entender cómo funciona y arreglarlo con lo que tienes a mano.",f_p2:"Bachillerato y una decisión práctica: aprender primero un oficio. Técnico Superior en Instalaciones Electrotécnicas, y después la ingeniería.",f_p3:"Desde entonces me adapto rápido a lo que venga, en la vida y en el trabajo: idioma nuevo, país nuevo, tecnología nueva. Y no me voy hasta que funciona.",l_p1:"Ingeniería Técnica en Electricidad en la UPV. Para pagarla, oficial de primera electricista en el túnel del AVE: de día cable, de noche el proyecto.",l_p2:"Jefe de obra en Madrid. Profesor de FP formando a nuevos electricistas. Cuando llegó la crisis, Edimburgo: un año trabajando de lo que hubiera y aprendiendo inglés.",l_p3:"Después, Alemania. Llegué sin hablar alemán y casi sin experiencia en automatización. Aprendí las dos cosas a la vez: máquinas por la mañana, idioma por la tarde.",l_p4:"Once años en Romaco Pharmatechnik: software de blisteras y selladoras, máquinas nuevas y PLC upgrades, puestas en marcha en cuatro continentes. Todas las máquinas se quedaron funcionando.",st_years:"años automatizando packaging farmacéutico",st_countries:"países con puestas en marcha",st_continents:"continentes",st_running:"máquinas paradas al irme",globe_title:"Diecisiete países. Toca cada uno para sellarlo.",globe_hint:"Arrastra para girar · toca un punto",globe_count:"sellados",cc_clients:"Clientes",cc_none:"Puestas en marcha y servicio",cc_hint:"Toca de nuevo para quitar el sello",g_skip:"Saltar",g_done:"Siguiente estación ↓",g_title1:"Monta la estación de formado",g_help1:"Arrastra cada pieza a su hueco, o tócala y después toca el hueco.",g1_heater:"Placa calefactora",g1_die:"Molde de formado",g1_servo:"Servo de elevación",g1_sensor:"Sensor de temperatura",g_ok1:"Estación montada · Formado OK",g_title2:"Llena el blíster",g_help2:"Arrastra las tabletas a los alvéolos, o toca cada alvéolo.",g_ok2:"10/10 · Llenado OK",g_title3:"Sella el blíster",g_help3:"Arrastra la lámina de aluminio encima del blíster y mantén pulsado «Sellar».",g_press:"Mantén para sellar",g_ok3:"Sellado OK · 180 °C",g_foil:"Lámina de aluminio",g_place:"Colocar lámina",ct_europe:"Europa",ct_americas:"América",ct_asia:"Asia",ct_oceania:"Oceanía",m_title:"Las máquinas que he programado",m_blister:"Blisteras",m_sealing:"Selladoras",m_note:"Máquinas nuevas y PLC upgrades: hacer que el software actual funcione en hardware de generaciones anteriores.",cab:"Cualificado para actuar sobre cuadros eléctricos, algo que un perfil solo de software no puede ofrecer.",fo_label:"PROJECT_FILES / DO_NOT_OPEN",fo_open:"Abrir",fo_close:"Cerrar",fo_title:"Zwischenzeugnis · Romaco Pharmatechnik GmbH · 03/2026",fo_q1:"Su ética de trabajo y su compromiso son siempre sobresalientes.",fo_q2:"Comprende por completo incluso las cuestiones más difíciles y siempre las resuelve correctamente.",fo_q3:"Ha completado con éxito proyectos en numerosos países y en distintos continentes.",fo_tr:"Traducción del original alemán",s_p1:"Hoy, en Insece S.L., coordino el departamento de ingeniería y desarrollo nuevas aplicaciones. Automatización de riego en Albacete y La Roda: pivots, sectores, bombas, variadores, campos solares e inversores, y control de riego y cultivos por web.",s_p2:"Al mismo tiempo curso el Máster en IA Aplicada y Optimización de Procesos Productivos. Un terreno nuevo otra vez. Como siempre.",s_seek:"Busco un puesto de Automation Software Engineer o de integración de IA en procesos industriales. Europa, Reino Unido o EE. UU.",sk_title:"Cuadro de mando",sk_auto:"PLC y Motion",sk_hmi:"HMI y SCADA",sk_field:"Campo y energía",sk_ai:"Inteligencia artificial",sk_cab:"Cuadros eléctricos",fin_seal:"Released · 2026 · Status: Available",contact_title:"Hablemos.",contact_text:"Respondo en español, alemán o inglés.",btn_email:"Enviar email",btn_copy:"Copiar email",copied:"Copiado",btn_linkedin:"LinkedIn",hmi_booting:"ARRANCANDO",hmi_idle:"PREPARADA",hmi_running:"EN MARCHA",hmi_estop:"PARADA DE EMERGENCIA",hmi_countries:"Países",hmi_status:"Estado",hmi_available:"DISPONIBLE",es_label:"Parada de emergencia",es_title:"Parada de emergencia activada",es_text:"Todo detenido. Como en planta: nada se mueve hasta rearmar.",es_reset:"Rearmar",rc_summary:"Perfil",rc_skills:"Competencias",rc_machines:"Máquinas",rc_countries:"Países y clientes",rc_blister:"Blisteras",rc_sealing:"Selladoras",rc_loc:"Villarta (Cuenca), España",rc_profile:"Ingeniero de automatización con más de once años programando y poniendo en marcha maquinaria farmacéutica de packaging (blisteras y selladoras) en 17 países. Une PLC y Motion, HMI/SCADA y cuadros eléctricos con la integración de IA en procesos productivos. Hoy coordina ingeniería e I+D+i en Insece.",jd_edinburgh:"Trabajo en Escocia para llevar el inglés a nivel profesional.",jd_teacher:"Docencia en instalaciones eléctricas y automatismos: cuadros, PLC y normativa.",jd_site:"Jefatura de obra de instalaciones eléctricas: planificación, equipos y subcontratas.",jd_tunnel:"Instalación eléctrica en el túnel del AVE mientras terminaba la ingeniería.",rc_title:"CV en 30 segundos",rc_close:"Cerrar",rc_exp:"Experiencia",rc_edu:"Formación",rc_lang:"Idiomas",rc_contact:"Contacto",rc_print:"Imprimir / PDF",rc_now:"hoy",jt_insece:"Coordinación de ingeniería e I+D+i",jt_romaco:"Automation Engineer",jt_edinburgh:"Año de trabajo e inglés",jt_teacher:"Profesor de FP, instalaciones eléctricas",jt_site:"Jefe de obra",jt_tunnel:"Oficial 1ª electricista, túnel del AVE",jd_insece:"Automatización de riego y energía solar (Panasonic FPWIN, Beijer X2 / iX Developer, control web). Aplicaciones de IA.",jd_romaco:"Software de blisteras y selladoras (Schneider Machine Expert / LMC, CODESYS, zenon). PLC upgrades, puestas en marcha y formación en 17 países.",e_ai:"Máster en IA Aplicada y Optimización de Procesos Productivos",e_ai_to:"finaliza 06/2027",e_med:"Máster en Educación Secundaria y FP",e_eng:"Ingeniería Técnica en Electricidad",e_ts:"Técnico Superior en Instalaciones Electrotécnicas",lg_es:"Español",lg_en:"Inglés",lg_de:"Alemán",lv_native:"nativo",lv_fluent:"fluido",lv_b2:"B2, conversación fluida",pl_hello:"Hola · Hallo · Hello",pl_sound:"Entrar con sonido",pl_mute:"Entrar sin sonido",pl_ready:"Línea lista",foot:"Diseñado y programado como una máquina: para seguir funcionando."},Wl={de:N_,en:U_,es:O_},F_=["de","en","es"],wc=r=>F_.includes(r)?r:null;function B_({hash:r,stored:e,nav:t}={}){return wc((r||"").replace("#",""))||wc(e)||wc((t||"").slice(0,2).toLowerCase())||"en"}function Ti(r,e){var t;return((t=Wl[r])==null?void 0:t[e])??Wl.en[e]??e}function z_(r,e=document){const t=Wl[r]||Wl.en;e.documentElement&&(e.documentElement.lang=r),e.querySelectorAll("[data-i18n]").forEach(n=>{const i=t[n.dataset.i18n];i!=null&&(n.textContent=i)}),e.querySelectorAll("[data-i18n-aria]").forEach(n=>{const i=t[n.dataset.i18nAria];i!=null&&n.setAttribute("aria-label",i)})}const mn=r=>`<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}<path d="M6 74h108" opacity=".35"/></svg>`,_n={windmill:mn('<path d="M52 74l4-40h8l4 40z"/><path d="M50 34h20l-10-10z"/><path d="M60 30L36 12M60 30l22-20M60 30l20 22M60 30L40 50"/><circle cx="60" cy="30" r="3"/><path d="M57 74v-10h6v10"/>'),tram:mn('<rect x="34" y="28" width="52" height="34" rx="6"/><path d="M34 44h52M46 28v16M60 28v16M74 28v16"/><path d="M60 28V14M52 14h16"/><circle cx="46" cy="66" r="4"/><circle cx="74" cy="66" r="4"/>'),gate:mn('<path d="M24 30h72M28 30v44M40 30v44M54 30v44M66 30v44M80 30v44M92 30v44"/><path d="M22 24h76v6H22z"/><path d="M50 24l6-10h8l6 10"/><path d="M56 14l4-4 4 4"/>'),matterhorn:mn('<path d="M14 74l30-34 10 8 16-36 34 62"/><path d="M62 30l6 6 6-4" opacity=".7"/><path d="M8 74l20-18 10 8"/>'),wheel:mn('<circle cx="60" cy="38" r="26"/><circle cx="60" cy="38" r="3"/><path d="M60 12v52M34 38h52M42 20l36 36M78 20L42 56"/><path d="M50 64l10 10 10-10"/>'),castle:mn('<path d="M10 74c10-14 22-18 38-18h28c16 0 26 6 34 18"/><path d="M38 56V38h12v-6h6v6h8v-6h6v6h12v18"/><path d="M38 38v-6h4v6M76 38v-6h4v6"/><path d="M58 56v-8h4v8"/>'),parthenon:mn('<path d="M20 30l40-16 40 16z"/><path d="M18 30h84v5H18z"/><path d="M26 35v32M38 35v32M50 35v32M62 35v32M74 35v32M86 35v32M98 35v32" opacity=".9"/><path d="M16 67h88v7H16z"/>'),balloon:mn('<path d="M60 12c14 0 22 10 22 22 0 12-12 20-16 26h-12c-4-6-16-14-16-26 0-12 8-22 22-22z"/><path d="M54 60v8h12v-8"/><path d="M60 12c-6 8-6 40 0 48M60 12c6 8 6 40 0 48"/><circle cx="26" cy="30" r="7"/><path d="M24 37v6h4v-6"/><circle cx="96" cy="22" r="6"/><path d="M94 28v5h4v-5"/>'),liberty:mn('<path d="M60 74V58"/><path d="M48 74l4-16h16l4 16"/><path d="M54 58l2-22h8l2 22"/><circle cx="60" cy="30" r="5"/><path d="M52 24l8-8 8 8M56 22l4-10 4 10"/><path d="M64 34l10-14"/><path d="M72 14l4 4-4 4-4-4z"/>'),pyramid:mn('<path d="M16 74l14-12h60l14 12"/><path d="M30 62l10-12h40l10 12"/><path d="M40 50l8-12h24l8 12"/><path d="M48 38v-10h24v10"/><path d="M56 74V40h8v34" opacity=".8"/>'),canal:mn('<path d="M8 60h104"/><path d="M8 68c8 4 16 4 24 0s16-4 24 0 16 4 24 0 16-4 24 0"/><path d="M28 60l6-12h48l6 12"/><path d="M40 48v-10h28v10M50 38v-8h10"/><path d="M8 40v20M112 40v20"/>'),sugarloaf:mn('<path d="M10 74c6-20 14-34 24-34 10 0 12 34 12 34"/><path d="M46 74c4-30 14-52 30-52 16 0 24 30 28 52"/><path d="M34 40L76 22"/><rect x="52" y="30" width="6" height="5" rx="1"/>'),obelisk:mn('<path d="M54 74l2-54 4-8 4 8 2 54z"/><path d="M48 74h24"/><path d="M57 40h6" opacity=".6"/><path d="M20 74V54h12v20M88 74V50h12v24" opacity=".6"/>'),wall:mn('<path d="M4 58c14-10 22-20 36-20s20 14 34 14 24-14 42-20"/><path d="M4 66c14-10 22-20 36-20s20 14 34 14 24-14 42-20"/><path d="M38 38v-6h6v6M76 52v-6h6v6M100 36v-6h6v6"/>'),stupa:mn('<path d="M18 74h84M24 74v-8h72v8M32 66v-8h56v8M40 58v-8h40v8"/><path d="M46 50c0-10 6-16 14-16s14 6 14 16"/><path d="M60 34V20"/><circle cx="60" cy="18" r="2"/>'),taj:mn('<path d="M40 74V44h40v30"/><path d="M44 44c0-12 7-20 16-26 9 6 16 14 16 26"/><path d="M60 18v-6"/><circle cx="60" cy="11" r="1.5"/><path d="M54 74V58c0-4 3-7 6-7s6 3 6 7v16"/><path d="M22 74V34M98 74V34"/><path d="M19 34h6M95 34h6M22 34c0-4 1-6 0-8M98 34c0-4-1-6 0-8" opacity=".8"/><path d="M32 74V52h8M88 74V52h-8"/>'),palm:mn('<path d="M60 74c2-14 4-28 2-44"/><path d="M62 30c-8-8-20-8-28-2M62 30c8-10 20-10 28-4M62 30c-2-10-10-16-18-16M62 30c4-10 14-14 22-12"/><path d="M20 74c10-6 24-8 40-8s30 2 40 8"/><circle cx="60" cy="34" r="2.5"/>')},Qp={ES:{landmark:"Molinos de La Mancha",icon:_n.windmill,clients:["Alter","Cinfa"]},PT:{landmark:"Elétrico de Lisboa",icon:_n.tram,clients:["Bial"]},DE:{landmark:"Brandenburger Tor",icon:_n.gate,clients:["Kukident","Bayer"]},CH:{landmark:"Matterhorn",icon:_n.matterhorn,clients:["Ferring","Konnapharma"]},AT:{landmark:"Wiener Riesenrad",icon:_n.wheel,clients:["Sandoz"]},GB:{landmark:"Edinburgh Castle",icon:_n.castle,clients:["Aspar"]},GR:{landmark:"Parthenon",icon:_n.parthenon,clients:["Elpen","Rontis"]},TR:{landmark:"Kapadokya",icon:_n.balloon,clients:["Sanofi"]},US:{landmark:"Statue of Liberty",icon:_n.liberty,clients:["GSK"]},MX:{landmark:"Chichén Itzá",icon:_n.pyramid,clients:["Bayer","Progela","Takeda"]},PA:{landmark:"Canal de Panamá",icon:_n.canal,clients:["GSK"]},BR:{landmark:"Pão de Açúcar",icon:_n.sugarloaf,clients:["Brainfarma"]},AR:{landmark:"Obelisco de Buenos Aires",icon:_n.obelisk,clients:["Bagó","Bernabó"]},IN:{landmark:"Taj Mahal",icon:_n.taj,clients:["Ajanta"]},CN:{landmark:"长城 · Great Wall",icon:_n.wall,clients:["Chengde"]},ID:{landmark:"Borobudur",icon:_n.stupa,clients:["Konimex","Supra"]},FJ:{landmark:"Fiji Islands",icon:_n.palm,clients:["Douglas"]}},ft=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),k_=(r,e)=>{try{return new Intl.DisplayNames([e],{type:"region"}).of(r)}catch{return r}};function V_(r,e){const t=h=>ft(Ti(e,h)),n=r.jobs.map(h=>`
    <li data-job="${ft(h.id)}"><span class="rc-when">${ft(h.from)} – ${h.to?ft(h.to):t("rc_now")}</span>
      <div><b>${t("jt_"+h.id)}</b><span class="rc-org">${ft(h.org)} · ${ft(h.place)}</span>
      <p class="rc-desc">${t("jd_"+h.id)}</p></div></li>`).join(""),i=r.education.map(h=>`
    <li><span class="rc-when">${h.id==="ai-master"?t("e_ai_to"):ft(h.from)+" – "+ft(h.to)}</span>
      <div><b>${t("e_"+h.id.replace("-master",""))}</b><span class="rc-org">${ft(h.org)}</span></div></li>`).join(""),s={native:"lv_native",fluent:"lv_fluent",B2:"lv_b2"},o=r.languages.map(h=>`<li><b>${t("lg_"+h.id)}</b> · ${t(s[h.level])}</li>`).join(""),a=[["auto","automation"],["hmi","hmi"],["field","field"],["ai","ai"]].map(([h,d])=>`<li><b>${t("sk_"+h)}</b> ${r.stack[d].map(ft).join(" · ")}</li>`).join(""),l=Object.values(r.countries).flat().map(h=>{var f;const d=((f=Qp[h])==null?void 0:f.clients)||[];return`<li><b>${ft(k_(h,e))}</b>${d.length?" · "+d.map(ft).join(", "):""}</li>`}).join(""),c=ft(r.web||""),u=ft((r.web||"").replace(/^https?:\/\//,""));return`
  <header class="rc-head">
    ${r.photo?`<img class="rc-photo" src="${ft(r.photo)}" alt="${ft(r.name)}" width="120" height="144">`:""}
    <div class="rc-id"><h2>${ft(r.name)}</h2><p class="rc-role">${ft(r.roleLine)}</p>
      <ul class="rc-contact">
        <li>${t("rc_loc")}</li>
        <li><a href="mailto:${ft(r.email)}">${ft(r.email)}</a></li>
        ${c?`<li><a href="${c}">${u}</a></li>`:""}
        <li><a href="${ft(r.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
      </ul></div>
  </header>
  <section class="rc-summary"><h3>${t("rc_summary")}</h3><p>${t("rc_profile")}</p></section>
  <div class="rc-grid">
    <div>
      <section><h3>${t("rc_exp")}</h3><ul class="rc-list">${n}</ul></section>
      <section><h3>${t("rc_edu")}</h3><ul class="rc-list">${i}</ul></section>
    </div>
    <aside>
      <section><h3>${t("rc_skills")}</h3><ul class="rc-tags">${a}</ul><p class="rc-cab"><b>${t("sk_cab")}.</b> ${t("cab")}</p></section>
      <section><h3>${t("rc_lang")}</h3><ul class="rc-langs">${o}</ul></section>
      <section><h3>${t("rc_machines")}</h3><ul class="rc-tags">
        <li><b>${t("rc_blister")}</b> ${r.machines.blister.map(ft).join(" · ")}</li>
        <li><b>${t("rc_sealing")}</b> ${r.machines.sealing.map(ft).join(" · ")}</li></ul></section>
      <section><h3>${t("rc_countries")}</h3><ul class="rc-countries">${l}</ul></section>
    </aside>
  </div>`}function H_(r,e){var s,o;const t=document.getElementById("recruiter"),n=document.getElementById("recruiter-body");if(!t||!n)return;const i=()=>{n.innerHTML=V_(e,r()),t.showModal?t.showModal():t.setAttribute("open","")};return document.querySelectorAll("[data-open-recruiter]").forEach(a=>a.addEventListener("click",i)),(s=document.getElementById("recruiter-close"))==null||s.addEventListener("click",()=>{var a;return(a=t.close)==null?void 0:a.call(t)}),(o=document.getElementById("recruiter-print"))==null||o.addEventListener("click",()=>{try{window.print()}catch{}}),t.addEventListener("click",a=>{var l;a.target===t&&((l=t.close)==null||l.call(t))}),{open:i}}const G_={es:"Español",en:"English",de:"Deutsch"};function W_(r){return`<video class="story-video" controls playsinline preload="metadata" poster="film/poster.jpg" width="1280" height="720">
    <source src="film/story.mp4" type="video/mp4">${Object.entries(G_).map(([t,n])=>`<track kind="subtitles" src="film/story.${t}.vtt" srclang="${t}" label="${n}"${t===r?" default":""}>`).join("")}</video>`}function X_(r,{onOpen:e=()=>{},onClose:t=()=>{}}={}){var a;const n=document.getElementById("story"),i=document.getElementById("story-body");if(!n||!i)return;const s=()=>{var l,c;(l=i.querySelector("video"))==null||l.pause(),(c=n.close)==null||c.call(n)},o=()=>{var c,u;i.innerHTML=W_(r()),n.showModal?n.showModal():n.setAttribute("open",""),e();const l=i.querySelector("video");try{const h=(c=l==null?void 0:l.play)==null?void 0:c.call(l);(u=h==null?void 0:h.catch)==null||u.call(h,()=>{})}catch{}};return document.querySelectorAll("[data-open-story]").forEach(l=>l.addEventListener("click",o)),(a=document.getElementById("story-close"))==null||a.addEventListener("click",s),n.addEventListener("click",l=>{l.target===n&&s()}),n.addEventListener("close",()=>{i.innerHTML="",t()}),{open:o,close:s}}function q_(){const r=[],e={state:"booting",prev:null,on(n){return r.push(n),()=>r.splice(r.indexOf(n),1)},start(){t("running")},stop(){t("idle")},estop(){e.state!=="estop"&&(e.prev=e.state,t("estop",!0))},reset(){if(e.state!=="estop")return;const n=e.prev||"idle";e.prev=null,t(n,!0)}};function t(n,i=!1){if(!i&&e.state==="estop"||n===e.state)return;const s=e.state;e.state=n,r.forEach(o=>o(n,s))}return e}function Y_(r){const e=document.getElementById("estop"),t=document.getElementById("estop-overlay"),n=document.getElementById("estop-reset");!e||!t||!n||(e.addEventListener("click",()=>r.estop()),n.addEventListener("click",()=>r.reset()),r.on(i=>{const s=i==="estop";document.documentElement.classList.toggle("is-estop",s),t.hidden=!s,e.setAttribute("aria-pressed",String(s)),s?n.focus():e.focus({preventScroll:!0})}))}function $_(r,e,t,n=17){const i=document.getElementById("hmi-led"),s=document.getElementById("hmi-state"),o=document.getElementById("hmi-count"),a=document.getElementById("hmi-clock"),l=()=>{s&&(s.textContent=Ti(t(),"hmi_"+r.state)),i&&(i.className="led "+r.state),o&&(o.textContent=`${e()}/${n}`)};if(r.on(l),l(),a){const c=()=>{a.textContent=new Date().toLocaleTimeString("de-DE",{hour12:!1})};c(),setInterval(()=>{r.state!=="estop"&&c()},1e3)}return{render:l}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ef="170",K_=0,Zf=1,j_=2,em=1,tm=2,ir=3,Wr=0,Wn=1,ci=2,Or=0,lo=1,Jf=2,Qf=3,ed=4,Z_=5,cs=100,J_=101,Q_=102,eg=103,tg=104,ng=200,ig=201,rg=202,sg=203,Ru=204,Pu=205,og=206,ag=207,lg=208,cg=209,ug=210,hg=211,fg=212,dg=213,pg=214,Lu=0,Du=1,Iu=2,yo=3,Nu=4,Uu=5,Ou=6,Fu=7,nm=0,mg=1,_g=2,Fr=0,gg=1,vg=2,xg=3,tf=4,yg=5,Mg=6,Sg=7,im=300,Mo=301,So=302,Bu=303,zu=304,fc=306,ku=1e3,hs=1001,Vu=1002,di=1003,Eg=1004,ka=1005,Hi=1006,Ac=1007,fs=1008,pr=1009,rm=1010,sm=1011,Ea=1012,nf=1013,Es=1014,Gi=1015,Fa=1016,rf=1017,sf=1018,Eo=1020,om=35902,am=1021,lm=1022,Oi=1023,cm=1024,um=1025,co=1026,bo=1027,of=1028,af=1029,hm=1030,lf=1031,cf=1033,Rl=33776,Pl=33777,Ll=33778,Dl=33779,Hu=35840,Gu=35841,Wu=35842,Xu=35843,qu=36196,Yu=37492,$u=37496,Ku=37808,ju=37809,Zu=37810,Ju=37811,Qu=37812,eh=37813,th=37814,nh=37815,ih=37816,rh=37817,sh=37818,oh=37819,ah=37820,lh=37821,Il=36492,ch=36494,uh=36495,fm=36283,hh=36284,fh=36285,dh=36286,bg=3200,Tg=3201,dm=0,wg=1,Pr="",xn="srgb",Do="srgb-linear",dc="linear",bt="srgb",Os=7680,td=519,Ag=512,Cg=513,Rg=514,pm=515,Pg=516,Lg=517,Dg=518,Ig=519,nd=35044,id="300 es",cr=2e3,Xl=2001;class Io{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=Math.PI/180,ph=180/Math.PI;function No(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function yn(r,e,t){return Math.max(e,Math.min(t,r))}function Ng(r,e){return(r%e+e)%e}function Rc(r,e,t){return(1-t)*r+t*e}function Bo(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Xn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,i,s,o,a,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],M=i[1],v=i[4],x=i[7],w=i[2],b=i[5],T=i[8];return s[0]=o*g+a*M+l*w,s[3]=o*m+a*v+l*b,s[6]=o*p+a*x+l*T,s[1]=c*g+u*M+h*w,s[4]=c*m+u*v+h*b,s[7]=c*p+u*x+h*T,s[2]=d*g+f*M+_*w,s[5]=d*m+f*v+_*b,s[8]=d*p+f*x+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pc=new nt;function mm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ql(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ug(){const r=ql("canvas");return r.style.display="block",r}const rd={};function Jo(r){r in rd||(rd[r]=!0,console.warn(r))}function Og(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Fg(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bg(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const _t={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?dc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function fr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function uo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const sd=[.64,.33,.3,.6,.15,.06],od=[.2126,.7152,.0722],ad=[.3127,.329],ld=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[Do]:{primaries:sd,whitePoint:ad,transfer:dc,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:od,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:sd,whitePoint:ad,transfer:bt,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:od,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});let Fs;class zg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=ql("canvas")),Fs.width=e.width,Fs.height=e.height;const n=Fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ql("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fr(t[n]/255)*255):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kg=0;class _m{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=No(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Lc(i[o].image)):s.push(Lc(i[o]))}else s=Lc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Lc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?zg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vg=0;class Rn extends Io{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=hs,i=hs,s=Hi,o=fs,a=Oi,l=pr,c=Rn.DEFAULT_ANISOTROPY,u=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=No(),this.name="",this.source=new _m(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ku:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case Vu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ku:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case Vu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=im;Rn.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,n=0,i=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,x=(f+1)/2,w=(p+1)/2,b=(u+d)/4,T=(h+g)/4,P=(_+m)/4;return v>x&&v>w?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=b/n,s=T/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=P/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=P/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(h-g)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hg extends Io{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new _m(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends Hg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gm extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=di,this.minFilter=di,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gg extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=di,this.minFilter=di,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==_){let m=1-a;const p=l*d+c*f+u*_+h*g,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),b=Math.atan2(w,p*M);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}const x=a*M;if(l=l*m+d*x,c=c*m+f*x,u=u*m+_*x,h=h*m+g*x,m===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],_=s[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dc=new F,ud=new Ts;class gr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Ha.subVectors(this.max,zo),Bs.subVectors(e.a,zo),zs.subVectors(e.b,zo),ks.subVectors(e.c,zo),yr.subVectors(zs,Bs),Mr.subVectors(ks,zs),Zr.subVectors(Bs,ks);let t=[0,-yr.z,yr.y,0,-Mr.z,Mr.y,0,-Zr.z,Zr.y,yr.z,0,-yr.x,Mr.z,0,-Mr.x,Zr.z,0,-Zr.x,-yr.y,yr.x,0,-Mr.y,Mr.x,0,-Zr.y,Zr.x,0];return!Ic(t,Bs,zs,ks,Ha)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,Bs,zs,ks,Ha))?!1:(Ga.crossVectors(yr,Mr),t=[Ga.x,Ga.y,Ga.z],Ic(t,Bs,zs,ks,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ji=[new F,new F,new F,new F,new F,new F,new F,new F],Ri=new F,Va=new gr,Bs=new F,zs=new F,ks=new F,yr=new F,Mr=new F,Zr=new F,zo=new F,Ha=new F,Ga=new F,Jr=new F;function Ic(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Jr.fromArray(r,s);const a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Wg=new gr,ko=new F,Nc=new F;class Is{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);const t=ko.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ko,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(Nc)),this.expandByPoint(ko.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qi=new F,Uc=new F,Wa=new F,Sr=new F,Oc=new F,Xa=new F,Fc=new F;class pc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Uc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Uc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=Sr.dot(this.direction),l=-Sr.dot(Wa),c=Sr.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Uc).addScaledVector(Wa,d),f}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);const n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,s){Oc.subVectors(t,e),Xa.subVectors(n,e),Fc.crossVectors(Oc,Xa);let o=this.direction.dot(Fc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sr.subVectors(this.origin,e);const l=a*this.direction.dot(Xa.crossVectors(Sr,Xa));if(l<0)return null;const c=a*this.direction.dot(Oc.cross(Sr));if(c<0||l+c>o)return null;const u=-a*Sr.dot(Fc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,qg)}lookAt(e,t,n){const i=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Er.crossVectors(n,ii),Er.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Er.crossVectors(n,ii)),Er.normalize(),qa.crossVectors(ii,Er),i[0]=Er.x,i[4]=qa.x,i[8]=ii.x,i[1]=Er.y,i[5]=qa.y,i[9]=ii.y,i[2]=Er.z,i[6]=qa.z,i[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],M=n[3],v=n[7],x=n[11],w=n[15],b=i[0],T=i[4],P=i[8],S=i[12],y=i[1],D=i[5],U=i[9],V=i[13],G=i[2],$=i[6],B=i[10],k=i[14],z=i[3],Y=i[7],I=i[11],ue=i[15];return s[0]=o*b+a*y+l*G+c*z,s[4]=o*T+a*D+l*$+c*Y,s[8]=o*P+a*U+l*B+c*I,s[12]=o*S+a*V+l*k+c*ue,s[1]=u*b+h*y+d*G+f*z,s[5]=u*T+h*D+d*$+f*Y,s[9]=u*P+h*U+d*B+f*I,s[13]=u*S+h*V+d*k+f*ue,s[2]=_*b+g*y+m*G+p*z,s[6]=_*T+g*D+m*$+p*Y,s[10]=_*P+g*U+m*B+p*I,s[14]=_*S+g*V+m*k+p*ue,s[3]=M*b+v*y+x*G+w*z,s[7]=M*T+v*D+x*$+w*Y,s[11]=M*P+v*U+x*B+w*I,s[15]=M*S+v*V+x*k+w*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+m*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],M=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,v=_*d*c-u*m*c-_*l*f+o*m*f+u*l*p-o*d*p,x=u*g*c-_*h*c+_*a*f-o*g*f-u*a*p+o*h*p,w=_*h*l-u*g*l-_*a*d+o*g*d+u*a*m-o*h*m,b=t*M+n*v+i*x+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=M*T,e[1]=(g*d*s-h*m*s-g*i*f+n*m*f+h*i*p-n*d*p)*T,e[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=v*T,e[5]=(u*m*s-_*d*s+_*i*f-t*m*f-u*i*p+t*d*p)*T,e[6]=(_*l*s-o*m*s-_*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=x*T,e[9]=(_*h*s-u*g*s-_*n*f+t*g*f+u*n*p-t*h*p)*T,e[10]=(o*g*s-_*a*s+_*n*c-t*g*c-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=w*T,e[13]=(u*g*i-_*h*i+_*n*d-t*g*d-u*n*m+t*h*m)*T,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,_=s*h,g=o*u,m=o*h,p=a*h,M=l*c,v=l*u,x=l*h,w=n.x,b=n.y,T=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+x)*w,i[2]=(_-v)*w,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+p))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(_+v)*T,i[9]=(m-M)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Vs.set(i[0],i[1],i[2]).length();const o=Vs.set(i[4],i[5],i[6]).length(),a=Vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Pi.copy(this);const c=1/s,u=1/o,h=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,t.setFromRotationMatrix(Pi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=cr){const l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===cr)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Xl)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=cr){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),d=(t+e)*c,f=(n+i)*u;let _,g;if(a===cr)_=(o+s)*h,g=-2*h;else if(a===Xl)_=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Vs=new F,Pi=new xt,Xg=new F(0,0,0),qg=new F(1,1,1),Er=new F,qa=new F,ii=new F,hd=new xt,fd=new Ts;class pi{constructor(e=0,t=0,n=0,i=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class uf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yg=0;const dd=new F,Hs=new Ts,er=new xt,Ya=new F,Vo=new F,$g=new F,Kg=new Ts,pd=new F(1,0,0),md=new F(0,1,0),_d=new F(0,0,1),gd={type:"added"},jg={type:"removed"},Gs={type:"childadded",child:null},Bc={type:"childremoved",child:null};class Qt extends Io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new F,t=new pi,n=new Ts,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new nt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Vo,Ya,this.up):er.lookAt(Ya,Vo,this.up),this.quaternion.setFromRotationMatrix(er),i&&(er.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(er),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Qt.DEFAULT_UP=new F(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new F,tr=new F,zc=new F,nr=new F,Ws=new F,Xs=new F,vd=new F,kc=new F,Vc=new F,Hc=new F,Gc=new Tt,Wc=new Tt,Xc=new Tt;class Ui{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Li.subVectors(e,t),i.cross(Li);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Li.subVectors(i,t),tr.subVectors(n,t),zc.subVectors(e,t);const o=Li.dot(Li),a=Li.dot(tr),l=Li.dot(zc),c=tr.dot(tr),u=tr.dot(zc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(a,nr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Gc,s.x),o.addScaledVector(Wc,s.y),o.addScaledVector(Xc,s.z),o}static isFrontFacing(e,t,n,i){return Li.subVectors(n,t),tr.subVectors(e,t),Li.cross(tr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Li.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ui.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Ws.subVectors(i,n),Xs.subVectors(s,n),kc.subVectors(e,n);const l=Ws.dot(kc),c=Xs.dot(kc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,i);const u=Ws.dot(Vc),h=Xs.dot(Vc);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ws,o);Hc.subVectors(e,s);const f=Ws.dot(Hc),_=Xs.dot(Hc);if(_>=0&&f<=_)return t.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Xs,a);const m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return vd.subVectors(s,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(vd,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},$a={h:0,s:0,l:0};function qc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=_t.workingColorSpace){if(e=Ng(e,1),t=yn(t,0,1),n=yn(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=qc(o,s,e+1/3),this.g=qc(o,s,e),this.b=qc(o,s,e-1/3)}return _t.toWorkingColorSpace(this,i),this}setStyle(e,t=xn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const n=vm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return _t.fromWorkingColorSpace(En.copy(this),e),Math.round(yn(En.r*255,0,255))*65536+Math.round(yn(En.g*255,0,255))*256+Math.round(yn(En.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(En.copy(this),t);const n=En.r,i=En.g,s=En.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=xn){_t.fromWorkingColorSpace(En.copy(this),e);const t=En.r,n=En.g,i=En.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL($a);const n=Rc(br.h,$a.h,t),i=Rc(br.s,$a.s,t),s=Rc(br.l,$a.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new ht;ht.NAMES=vm;let Zg=0;class Kr extends Io{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=No(),this.name="",this.blending=lo,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Pu,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(n.blending=this.blending),this.side!==Wr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ru&&(n.blendSrc=this.blendSrc),this.blendDst!==Pu&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yi extends Kr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=nm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new F,Ka=new ye;class Kn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),n=Xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),n=Xn(n,this.array),i=Xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),n=Xn(n,this.array),i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nd&&(e.usage=this.usage),e}}class xm extends Kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ym extends Kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wt extends Kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Jg=0;const vi=new xt,Yc=new Qt,qs=new F,ri=new gr,Ho=new gr,an=new F;class $t extends Io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?ym:xm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(ri.min,Ho.min),ri.expandByPoint(an),an.addVectors(ri.max,Ho.max),ri.expandByPoint(an)):(ri.expandByPoint(Ho.min),ri.expandByPoint(Ho.max))}ri.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),an.add(qs)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;const c=new F,u=new F,h=new F,d=new ye,f=new ye,_=new ye,g=new F,m=new F;function p(P,S,y){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,S),_.fromBufferAttribute(s,y),u.sub(c),h.sub(c),f.sub(d),_.sub(d);const D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(D),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(D),a[P].add(g),a[S].add(g),a[y].add(g),l[P].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,S=M.length;P<S;++P){const y=M[P],D=y.start,U=y.count;for(let V=D,G=D+U;V<G;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const v=new F,x=new F,w=new F,b=new F;function T(P){w.fromBufferAttribute(i,P),b.copy(w);const S=a[P];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(b,S);const D=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,S=M.length;P<S;++P){const y=M[P],D=y.start,U=y.count;for(let V=D,G=D+U;V<G;V+=3)T(e.getX(V+0)),T(e.getX(V+1)),T(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Kn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xd=new xt,Qr=new pc,ja=new Is,yd=new F,Za=new F,Ja=new F,Qa=new F,$c=new F,el=new F,Md=new F,tl=new F;class $e extends Qt{constructor(e=new $t,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){el.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&($c.fromBufferAttribute(h,e),o?el.addScaledVector($c,u):el.addScaledVector($c.sub(t),u))}t.add(el)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(ja.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(ja,yd)===null||Qr.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(xd.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,w=v;x<w;x+=3){const b=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);i=nl(this,p,e,n,c,u,h,b,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=nl(this,o,e,n,c,u,h,M,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,w=v;x<w;x+=3){const b=x,T=x+1,P=x+2;i=nl(this,p,e,n,c,u,h,b,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const M=m,v=m+1,x=m+2;i=nl(this,o,e,n,c,u,h,M,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Qg(r,e,t,n,i,s,o,a){let l;if(e.side===Wn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Wr,a),l===null)return null;tl.copy(a),tl.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:r}}function nl(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Za),r.getVertexPosition(l,Ja),r.getVertexPosition(c,Qa);const u=Qg(r,e,t,n,Za,Ja,Qa,Md);if(u){const h=new F;Ui.getBarycoord(Md,Za,Ja,Qa,h),i&&(u.uv=Ui.getInterpolatedAttribute(i,a,l,c,h,new ye)),s&&(u.uv1=Ui.getInterpolatedAttribute(s,a,l,c,h,new ye)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new F,materialIndex:0};Ui.getNormal(Za,Ja,Qa,d.normal),u.face=d,u.barycoord=h}return u}class fn extends $t{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function _(g,m,p,M,v,x,w,b,T,P,S){const y=x/T,D=w/P,U=x/2,V=w/2,G=b/2,$=T+1,B=P+1;let k=0,z=0;const Y=new F;for(let I=0;I<B;I++){const ue=I*D-V;for(let Le=0;Le<$;Le++){const ke=Le*y-U;Y[g]=ke*M,Y[m]=ue*v,Y[p]=G,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[p]=b>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(Le/T),h.push(1-I/P),k+=1}}for(let I=0;I<P;I++)for(let ue=0;ue<T;ue++){const Le=d+ue+$*I,ke=d+ue+$*(I+1),Z=d+(ue+1)+$*(I+1),oe=d+(ue+1)+$*I;l.push(Le,ke,oe),l.push(ke,Z,oe),z+=6}a.addGroup(f,z,S),f+=z,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function To(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Un(r){const e={};for(let t=0;t<r.length;t++){const n=To(r[t]);for(const i in n)e[i]=n[i]}return e}function ev(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Mm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const tv={clone:To,merge:Un};var nv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xr extends Kr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nv,this.fragmentShader=iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sm extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new F,Sd=new ye,Ed=new ye;class zn extends Sm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ph*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ph*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Ed),t.subVectors(Ed,Sd)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,$s=1;class rv extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zn(Ys,$s,e,t);i.layers=this.layers,this.add(i);const s=new zn(Ys,$s,e,t);s.layers=this.layers,this.add(s);const o=new zn(Ys,$s,e,t);o.layers=this.layers,this.add(o);const a=new zn(Ys,$s,e,t);a.layers=this.layers,this.add(a);const l=new zn(Ys,$s,e,t);l.layers=this.layers,this.add(l);const c=new zn(Ys,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===cr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Em extends Rn{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Mo,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sv extends bs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Em(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new fn(5,5,5),s=new Xr({name:"CubemapFromEquirect",uniforms:To(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Or});s.uniforms.tEquirect.value=t;const o=new $e(i,s),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=Hi),new rv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}const Kc=new F,ov=new F,av=new nt;class Rr{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Kc.subVectors(n,t).cross(ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Kc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||av.getNormalMatrix(e),i=this.coplanarPoint(Kc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Is,il=new F;class hf{constructor(e=new Rr,t=new Rr,n=new Rr,i=new Rr,s=new Rr,o=new Rr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cr){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],M=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-f,x-p).normalize(),n[1].setComponents(l+s,d+c,m+f,x+p).normalize(),n[2].setComponents(l+o,d+u,m+_,x+M).normalize(),n[3].setComponents(l-o,d-u,m-_,x-M).normalize(),n[4].setComponents(l-a,d-h,m-g,x-v).normalize(),t===cr)n[5].setComponents(l+a,d+h,m+g,x+v).normalize();else if(t===Xl)n[5].setComponents(a,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(il.x=i.normal.x>0?e.max.x:e.min.x,il.y=i.normal.y>0?e.max.y:e.min.y,il.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function lv(r){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Br extends $t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const M=p*d-o;for(let v=0;v<c;v++){const x=v*h-s;_.push(x,-M,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const v=M+c*p,x=M+c*(p+1),w=M+1+c*(p+1),b=M+1+c*p;f.push(v,x,b),f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.widthSegments,e.heightSegments)}}var cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ev=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Iv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ex=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,tx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ox=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ax=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ty=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,my=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ay=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Py=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ly=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Iy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ny=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,By=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ky=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:cv,alphahash_pars_fragment:uv,alphamap_fragment:hv,alphamap_pars_fragment:fv,alphatest_fragment:dv,alphatest_pars_fragment:pv,aomap_fragment:mv,aomap_pars_fragment:_v,batching_pars_vertex:gv,batching_vertex:vv,begin_vertex:xv,beginnormal_vertex:yv,bsdfs:Mv,iridescence_fragment:Sv,bumpmap_pars_fragment:Ev,clipping_planes_fragment:bv,clipping_planes_pars_fragment:Tv,clipping_planes_pars_vertex:wv,clipping_planes_vertex:Av,color_fragment:Cv,color_pars_fragment:Rv,color_pars_vertex:Pv,color_vertex:Lv,common:Dv,cube_uv_reflection_fragment:Iv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Uv,displacementmap_vertex:Ov,emissivemap_fragment:Fv,emissivemap_pars_fragment:Bv,colorspace_fragment:zv,colorspace_pars_fragment:kv,envmap_fragment:Vv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Gv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:tx,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:$v,fog_pars_fragment:Kv,gradientmap_pars_fragment:jv,lightmap_pars_fragment:Zv,lights_lambert_fragment:Jv,lights_lambert_pars_fragment:Qv,lights_pars_begin:ex,lights_toon_fragment:nx,lights_toon_pars_fragment:ix,lights_phong_fragment:rx,lights_phong_pars_fragment:sx,lights_physical_fragment:ox,lights_physical_pars_fragment:ax,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:ux,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:dx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:_x,map_particle_fragment:gx,map_particle_pars_fragment:vx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:yx,morphinstance_vertex:Mx,morphcolor_vertex:Sx,morphnormal_vertex:Ex,morphtarget_pars_vertex:bx,morphtarget_vertex:Tx,normal_fragment_begin:wx,normal_fragment_maps:Ax,normal_pars_fragment:Cx,normal_pars_vertex:Rx,normal_vertex:Px,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Ux,opaque_fragment:Ox,packing:Fx,premultiplied_alpha_fragment:Bx,project_vertex:zx,dithering_fragment:kx,dithering_pars_fragment:Vx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Xx,shadowmap_vertex:qx,shadowmask_pars_fragment:Yx,skinbase_vertex:$x,skinning_pars_vertex:Kx,skinning_vertex:jx,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:Qx,tonemapping_fragment:ey,tonemapping_pars_fragment:ty,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:ry,uv_pars_vertex:sy,uv_vertex:oy,worldpos_vertex:ay,background_vert:ly,background_frag:cy,backgroundCube_vert:uy,backgroundCube_frag:hy,cube_vert:fy,cube_frag:dy,depth_vert:py,depth_frag:my,distanceRGBA_vert:_y,distanceRGBA_frag:gy,equirect_vert:vy,equirect_frag:xy,linedashed_vert:yy,linedashed_frag:My,meshbasic_vert:Sy,meshbasic_frag:Ey,meshlambert_vert:by,meshlambert_frag:Ty,meshmatcap_vert:wy,meshmatcap_frag:Ay,meshnormal_vert:Cy,meshnormal_frag:Ry,meshphong_vert:Py,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Iy,meshtoon_vert:Ny,meshtoon_frag:Uy,points_vert:Oy,points_frag:Fy,shadow_vert:By,shadow_frag:zy,sprite_vert:ky,sprite_frag:Vy},we={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ki={basic:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Un([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Un([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Un([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Un([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Un([we.lights,we.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ki.physical={uniforms:Un([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const rl={r:0,b:0,g:0},ts=new pi,Hy=new xt;function Gy(r,e,t,n,i,s,o){const a=new ht(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function g(M){let v=!1;const x=_(M);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){const x=_(v);x&&(x.isCubeTexture||x.mapping===fc)?(u===void 0&&(u=new $e(new fn(1,1,1),new Xr({name:"BackgroundCubeMaterial",uniforms:To(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(ts)),u.material.toneMapped=_t.getTransfer(x.colorSpace)!==bt,(h!==x||d!==x.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $e(new Br(2,2),new Xr({name:"BackgroundMaterial",uniforms:To(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_t.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(rl,Mm(r)),n.buffers.color.setClear(rl.r,rl.g,rl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m}}function Wy(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(y,D,U,V,G){let $=!1;const B=h(V,U,D);s!==B&&(s=B,c(s.object)),$=f(y,V,U,G),$&&_(y,V,U,G),G!==null&&e.update(G,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(y,D,U,V),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function h(y,D,U){const V=U.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let $=G[D.id];$===void 0&&($={},G[D.id]=$);let B=$[V];return B===void 0&&(B=d(l()),$[V]=B),B}function d(y){const D=[],U=[],V=[];for(let G=0;G<t;G++)D[G]=0,U[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:V,object:y,attributes:{},index:null}}function f(y,D,U,V){const G=s.attributes,$=D.attributes;let B=0;const k=U.getAttributes();for(const z in k)if(k[z].location>=0){const I=G[z];let ue=$[z];if(ue===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),I===void 0||I.attribute!==ue||ue&&I.data!==ue.data)return!0;B++}return s.attributesNum!==B||s.index!==V}function _(y,D,U,V){const G={},$=D.attributes;let B=0;const k=U.getAttributes();for(const z in k)if(k[z].location>=0){let I=$[z];I===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(I=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(I=y.instanceColor));const ue={};ue.attribute=I,I&&I.data&&(ue.data=I.data),G[z]=ue,B++}s.attributes=G,s.attributesNum=B,s.index=V}function g(){const y=s.newAttributes;for(let D=0,U=y.length;D<U;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const U=s.newAttributes,V=s.enabledAttributes,G=s.attributeDivisors;U[y]=1,V[y]===0&&(r.enableVertexAttribArray(y),V[y]=1),G[y]!==D&&(r.vertexAttribDivisor(y,D),G[y]=D)}function M(){const y=s.newAttributes,D=s.enabledAttributes;for(let U=0,V=D.length;U<V;U++)D[U]!==y[U]&&(r.disableVertexAttribArray(U),D[U]=0)}function v(y,D,U,V,G,$,B){B===!0?r.vertexAttribIPointer(y,D,U,G,$):r.vertexAttribPointer(y,D,U,V,G,$)}function x(y,D,U,V){g();const G=V.attributes,$=U.getAttributes(),B=D.defaultAttributeValues;for(const k in $){const z=$[k];if(z.location>=0){let Y=G[k];if(Y===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){const I=Y.normalized,ue=Y.itemSize,Le=e.get(Y);if(Le===void 0)continue;const ke=Le.buffer,Z=Le.type,oe=Le.bytesPerElement,fe=Z===r.INT||Z===r.UNSIGNED_INT||Y.gpuType===nf;if(Y.isInterleavedBufferAttribute){const ce=Y.data,ve=ce.stride,De=Y.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<z.locationSize;Oe++)p(z.location+Oe,ce.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<z.locationSize;Oe++)m(z.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,ke);for(let Oe=0;Oe<z.locationSize;Oe++)v(z.location+Oe,ue/z.locationSize,Z,I,ve*oe,(De+ue/z.locationSize*Oe)*oe,fe)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)p(z.location+ce,Y.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce);r.bindBuffer(r.ARRAY_BUFFER,ke);for(let ce=0;ce<z.locationSize;ce++)v(z.location+ce,ue/z.locationSize,Z,I,ue*oe,ue/z.locationSize*ce*oe,fe)}}else if(B!==void 0){const I=B[k];if(I!==void 0)switch(I.length){case 2:r.vertexAttrib2fv(z.location,I);break;case 3:r.vertexAttrib3fv(z.location,I);break;case 4:r.vertexAttrib4fv(z.location,I);break;default:r.vertexAttrib1fv(z.location,I)}}}}M()}function w(){P();for(const y in n){const D=n[y];for(const U in D){const V=D[U];for(const G in V)u(V[G].object),delete V[G];delete D[U]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const U in D){const V=D[U];for(const G in V)u(V[G].object),delete V[G];delete D[U]}delete n[y.id]}function T(y){for(const D in n){const U=n[D];if(U[y.id]===void 0)continue;const V=U[y.id];for(const G in V)u(V[G].object),delete V[G];delete U[y.id]}}function P(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Xy(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qy(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Oi&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===Fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pr&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Gi&&!P)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:w,maxSamples:b}}function Yy(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Rr,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=r.get(h);if(!i||_===null||_.length===0||s&&!m)s?u(null):c();else{const M=s?0:n,v=M*4;let x=p.clippingState||null;l.value=x,x=u(_,d,v,f);for(let w=0;w!==v;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==g;++v,x+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function $y(r){let e=new WeakMap;function t(o,a){return a===Bu?o.mapping=Mo:a===zu&&(o.mapping=So),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bu||a===zu)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new sv(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class Tm extends Sm{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const io=4,bd=[.125,.215,.35,.446,.526,.582],us=20,jc=new Tm,Td=new ht;let Zc=null,Jc=0,Qc=0,eu=!1;const ss=(1+Math.sqrt(5))/2,Ks=1/ss,wd=[new F(-ss,Ks,0),new F(ss,Ks,0),new F(-Ks,0,ss),new F(Ks,0,ss),new F(0,ss,-Ks),new F(0,ss,Ks),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class mh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Jc,Qc),this._renderer.xr.enabled=eu,e.scissorTest=!1,sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mo||e.mapping===So?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:Fa,format:Oi,colorSpace:Do,depthBuffer:!1},i=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ky(s)),this._blurMaterial=jy(s,e,t)}return i}_compileMaterial(e){const t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,jc)}_sceneToCubeUV(e,t,n,i){const a=new zn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Td),u.toneMapping=Fr,u.autoClear=!1;const f=new yi({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),_=new $e(new fn,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Td),g=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const v=this._cubeSize;sl(i,M*v,p>2?v:0,v,v),u.setRenderTarget(i),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Mo||e.mapping===So;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cd());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;sl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,jc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wd[(i-s-1)%wd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new $e(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*us-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):us;m>us&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);const p=[];let M=0;for(let T=0;T<us;++T){const P=T/g,S=Math.exp(-P*P/2);p.push(S),T===0?M+=S:T<m&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;const x=this._sizeLods[i],w=3*x*(i>v-io?i-v+io:0),b=4*(this._cubeSize-x);sl(t,w,b,3*x,2*x),l.setRenderTarget(t),l.render(h,jc)}}function Ky(r){const e=[],t=[],n=[];let i=r;const s=r-io+1+bd.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-io?l=bd[o-r+io-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,m=2,p=1,M=new Float32Array(g*_*f),v=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,P=b>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];M.set(S,g*_*b),v.set(d,m*_*b);const y=[b,b,b,b,b,b];x.set(y,p*_*b)}const w=new $t;w.setAttribute("position",new Kn(M,g)),w.setAttribute("uv",new Kn(v,m)),w.setAttribute("faceIndex",new Kn(x,p)),e.push(w),i>io&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ad(r,e,t){const n=new bs(r,e,t);return n.texture.mapping=fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function jy(r,e,t){const n=new Float32Array(us),i=new F(0,1,0);return new Xr({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function Cd(){return new Xr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function Rd(){return new Xr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function ff(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zy(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Bu||l===zu,u=l===Mo||l===So;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new mh(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new mh(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jy(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qy(r,e,t,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const _ in d)e.update(d[_],r.ARRAY_BUFFER);const f=h.morphAttributes;for(const _ in f){const g=f[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],r.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,_=h.attributes.position;let g=0;if(f!==null){const M=f.array;g=f.version;for(let v=0,x=M.length;v<x;v+=3){const w=M[v+0],b=M[v+1],T=M[v+2];d.push(w,b,b,T,T,w)}}else if(_!==void 0){const M=_.array;g=_.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const w=v+0,b=v+1,T=v+2;d.push(w,b,b,T,T,w)}}else return;const m=new(mm(d)?ym:xm)(d,1);m.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function eM(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function h(d,f,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,_);let p=0;for(let M=0;M<_;M++)p+=f[M]*g[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function tM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nM(r,e,t){const n=new WeakMap,i=new Tt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let w=a.attributes.position.count*x,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*b*4*h),P=new gm(T,w,b,h);P.type=Gi,P.needsUpdate=!0;const S=x*4;for(let D=0;D<h;D++){const U=p[D],V=M[D],G=v[D],$=w*b*4*D;for(let B=0;B<U.count;B++){const k=B*S;_===!0&&(i.fromBufferAttribute(U,B),T[$+k+0]=i.x,T[$+k+1]=i.y,T[$+k+2]=i.z,T[$+k+3]=0),g===!0&&(i.fromBufferAttribute(V,B),T[$+k+4]=i.x,T[$+k+5]=i.y,T[$+k+6]=i.z,T[$+k+7]=0),m===!0&&(i.fromBufferAttribute(G,B),T[$+k+8]=i.x,T[$+k+9]=i.y,T[$+k+10]=i.z,T[$+k+11]=G.itemSize===4?i.w:1)}}d={count:h,texture:P,size:new ye(w,b)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function iM(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class wm extends Rn{constructor(e,t,n,i,s,o,a,l,c,u=co){if(u!==co&&u!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===co&&(n=Es),n===void 0&&u===bo&&(n=Eo),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:di,this.minFilter=l!==void 0?l:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Am=new Rn,Pd=new wm(1,1),Cm=new gm,Rm=new Gg,Pm=new Em,Ld=[],Dd=[],Id=new Float32Array(16),Nd=new Float32Array(9),Ud=new Float32Array(4);function Uo(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Ld[i];if(s===void 0&&(s=new Float32Array(i),Ld[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function sn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function mc(r,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function rM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function sM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function oM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function aM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function lM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Ud.set(n),r.uniformMatrix2fv(this.addr,!1,Ud),on(t,n)}}function cM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Nd.set(n),r.uniformMatrix3fv(this.addr,!1,Nd),on(t,n)}}function uM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Id.set(n),r.uniformMatrix4fv(this.addr,!1,Id),on(t,n)}}function hM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function fM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function dM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function pM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function mM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function _M(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function gM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function vM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function xM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Pd.compareFunction=pm,s=Pd):s=Am,t.setTexture2D(e||s,i)}function yM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rm,i)}function MM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pm,i)}function SM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cm,i)}function EM(r){switch(r){case 5126:return rM;case 35664:return sM;case 35665:return oM;case 35666:return aM;case 35674:return lM;case 35675:return cM;case 35676:return uM;case 5124:case 35670:return hM;case 35667:case 35671:return fM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return _M;case 36295:return gM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function bM(r,e){r.uniform1fv(this.addr,e)}function TM(r,e){const t=Uo(e,this.size,2);r.uniform2fv(this.addr,t)}function wM(r,e){const t=Uo(e,this.size,3);r.uniform3fv(this.addr,t)}function AM(r,e){const t=Uo(e,this.size,4);r.uniform4fv(this.addr,t)}function CM(r,e){const t=Uo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function RM(r,e){const t=Uo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function PM(r,e){const t=Uo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function LM(r,e){r.uniform1iv(this.addr,e)}function DM(r,e){r.uniform2iv(this.addr,e)}function IM(r,e){r.uniform3iv(this.addr,e)}function NM(r,e){r.uniform4iv(this.addr,e)}function UM(r,e){r.uniform1uiv(this.addr,e)}function OM(r,e){r.uniform2uiv(this.addr,e)}function FM(r,e){r.uniform3uiv(this.addr,e)}function BM(r,e){r.uniform4uiv(this.addr,e)}function zM(r,e,t){const n=this.cache,i=e.length,s=mc(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Am,s[o])}function kM(r,e,t){const n=this.cache,i=e.length,s=mc(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Rm,s[o])}function VM(r,e,t){const n=this.cache,i=e.length,s=mc(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Pm,s[o])}function HM(r,e,t){const n=this.cache,i=e.length,s=mc(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Cm,s[o])}function GM(r){switch(r){case 5126:return bM;case 35664:return TM;case 35665:return wM;case 35666:return AM;case 35674:return CM;case 35675:return RM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return DM;case 35668:case 35672:return IM;case 35669:case 35673:return NM;case 5125:return UM;case 36294:return OM;case 36295:return FM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return HM}}class WM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=EM(t.type)}}class XM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GM(t.type)}}class qM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const tu=/(\w+)(\])?(\[|\.)?/g;function Od(r,e){r.seq.push(e),r.map[e.id]=e}function YM(r,e,t){const n=r.name,i=n.length;for(tu.lastIndex=0;;){const s=tu.exec(n),o=tu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Od(t,c===void 0?new WM(a,r,e):new XM(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new qM(a),Od(t,h)),t=h}}}class Nl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);YM(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Fd(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const $M=37297;let KM=0;function jM(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bd=new nt;function ZM(r){_t._getMatrix(Bd,_t.workingColorSpace,r);const e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(r)){case dc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function zd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+jM(r.getShaderSource(e),o)}else return i}function JM(r,e){const t=ZM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function QM(r,e){let t;switch(e){case gg:t="Linear";break;case vg:t="Reinhard";break;case xg:t="Cineon";break;case tf:t="ACESFilmic";break;case Mg:t="AgX";break;case Sg:t="Neutral";break;case yg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ol=new F;function eS(){_t.getLuminanceCoefficients(ol);const r=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function nS(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iS(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Qo(r){return r!==""}function kd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rS=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(r){return r.replace(rS,oS)}const sS=new Map;function oS(r,e){let t=rt[e];if(t===void 0){const n=sS.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}const aS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(r){return r.replace(aS,lS)}function lS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Gd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cS(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===em?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function uS(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Mo:case So:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hS(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case So:e="ENVMAP_MODE_REFRACTION";break}return e}function fS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case nm:e="ENVMAP_BLENDING_MULTIPLY";break;case mg:e="ENVMAP_BLENDING_MIX";break;case _g:e="ENVMAP_BLENDING_ADD";break}return e}function dS(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function pS(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=cS(t),c=uS(t),u=hS(t),h=fS(t),d=dS(t),f=tS(t),_=nS(s),g=i.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(m=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?rt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?QM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,JM("linearToOutputTexel",t.outputColorSpace),eS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),o=_h(o),o=kd(o,t),o=Vd(o,t),a=_h(a),a=kd(a,t),a=Vd(a,t),o=Hd(o),a=Hd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,x=M+p+a,w=Fd(i,i.VERTEX_SHADER,v),b=Fd(i,i.FRAGMENT_SHADER,x);i.attachShader(g,w),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(D){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(g).trim(),V=i.getShaderInfoLog(w).trim(),G=i.getShaderInfoLog(b).trim();let $=!0,B=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,w,b);else{const k=zd(i,w,"vertex"),z=zd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+k+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||G==="")&&(B=!1);B&&(D.diagnostics={runnable:$,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(w),i.deleteShader(b),P=new Nl(i,g),S=iS(i,g)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,$M)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}let mS=0;class _S{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gS(e),t.set(e,n)),n}}class gS{constructor(e){this.id=mS++,this.code=e,this.usedTimes=0}}function vS(r,e,t,n,i,s,o){const a=new uf,l=new _S,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,U,V){const G=U.fog,$=V.geometry,B=S.isMeshStandardMaterial?U.environment:null,k=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),z=k&&k.mapping===fc?k.image.height:null,Y=_[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const I=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ue=I!==void 0?I.length:0;let Le=0;$.morphAttributes.position!==void 0&&(Le=1),$.morphAttributes.normal!==void 0&&(Le=2),$.morphAttributes.color!==void 0&&(Le=3);let ke,Z,oe,fe;if(Y){const Ae=ki[Y];ke=Ae.vertexShader,Z=Ae.fragmentShader}else ke=S.vertexShader,Z=S.fragmentShader,l.update(S),oe=l.getVertexShaderID(S),fe=l.getFragmentShaderID(S);const ce=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),De=V.isInstancedMesh===!0,Oe=V.isBatchedMesh===!0,Fe=!!S.map,se=!!S.matcap,N=!!k,L=!!S.aoMap,le=!!S.lightMap,te=!!S.bumpMap,C=!!S.normalMap,X=!!S.displacementMap,J=!!S.emissiveMap,Q=!!S.metalnessMap,A=!!S.roughnessMap,E=S.anisotropy>0,H=S.clearcoat>0,ee=S.dispersion>0,ie=S.iridescence>0,re=S.sheen>0,me=S.transmission>0,pe=E&&!!S.anisotropyMap,Se=H&&!!S.clearcoatMap,je=H&&!!S.clearcoatNormalMap,he=H&&!!S.clearcoatRoughnessMap,ge=ie&&!!S.iridescenceMap,He=ie&&!!S.iridescenceThicknessMap,Ve=re&&!!S.sheenColorMap,Re=re&&!!S.sheenRoughnessMap,et=!!S.specularMap,We=!!S.specularColorMap,mt=!!S.specularIntensityMap,O=me&&!!S.transmissionMap,Me=me&&!!S.thicknessMap,ne=!!S.gradientMap,ae=!!S.alphaMap,xe=S.alphaTest>0,Ee=!!S.alphaHash,qe=!!S.extensions;let gt=Fr;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(gt=r.toneMapping);const Ht={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:ke,fragmentShader:Z,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&V._colorsTexture!==null,instancing:De,instancingColor:De&&V.instanceColor!==null,instancingMorph:De&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Do,alphaToCoverage:!!S.alphaToCoverage,map:Fe,matcap:se,envMap:N,envMapMode:N&&k.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:le,bumpMap:te,normalMap:C,displacementMap:d&&X,emissiveMap:J,normalMapObjectSpace:C&&S.normalMapType===wg,normalMapTangentSpace:C&&S.normalMapType===dm,metalnessMap:Q,roughnessMap:A,anisotropy:E,anisotropyMap:pe,clearcoat:H,clearcoatMap:Se,clearcoatNormalMap:je,clearcoatRoughnessMap:he,dispersion:ee,iridescence:ie,iridescenceMap:ge,iridescenceThicknessMap:He,sheen:re,sheenColorMap:Ve,sheenRoughnessMap:Re,specularMap:et,specularColorMap:We,specularIntensityMap:mt,transmission:me,transmissionMap:O,thicknessMap:Me,gradientMap:ne,opaque:S.transparent===!1&&S.blending===lo&&S.alphaToCoverage===!1,alphaMap:ae,alphaTest:xe,alphaHash:Ee,combine:S.combine,mapUv:Fe&&g(S.map.channel),aoMapUv:L&&g(S.aoMap.channel),lightMapUv:le&&g(S.lightMap.channel),bumpMapUv:te&&g(S.bumpMap.channel),normalMapUv:C&&g(S.normalMap.channel),displacementMapUv:X&&g(S.displacementMap.channel),emissiveMapUv:J&&g(S.emissiveMap.channel),metalnessMapUv:Q&&g(S.metalnessMap.channel),roughnessMapUv:A&&g(S.roughnessMap.channel),anisotropyMapUv:pe&&g(S.anisotropyMap.channel),clearcoatMapUv:Se&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:je&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:He&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&g(S.sheenRoughnessMap.channel),specularMapUv:et&&g(S.specularMap.channel),specularColorMapUv:We&&g(S.specularColorMap.channel),specularIntensityMapUv:mt&&g(S.specularIntensityMap.channel),transmissionMapUv:O&&g(S.transmissionMap.channel),thicknessMapUv:Me&&g(S.thicknessMap.channel),alphaMapUv:ae&&g(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(C||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!$.attributes.uv&&(Fe||ae),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ve,skinning:V.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:gt,decodeVideoTexture:Fe&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:J&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ci,flipSided:S.side===Wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const y=_[S.type];let D;if(y){const U=ki[y];D=tv.clone(U.uniforms)}else D=S.uniforms;return D}function w(S,y){let D;for(let U=0,V=u.length;U<V;U++){const G=u[U];if(G.cacheKey===y){D=G,++D.usedTimes;break}}return D===void 0&&(D=new pS(r,y,S,s),u.push(D)),D}function b(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:P}}function xS(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function yS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xd(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,g,m){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},r[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||yS),n.length>1&&n.sort(d||Wd),i.length>1&&i.sort(d||Wd)}function u(){for(let h=e,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function MS(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Xd,r.set(n,[o])):i>=s.length?(o=new Xd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function SS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ht};break;case"SpotLight":t={position:new F,direction:new F,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function ES(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let bS=0;function TS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function wS(r){const e=new SS,t=ES(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const i=new F,s=new xt,o=new xt;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,M=0,v=0,x=0,w=0,b=0,T=0;c.sort(TS);for(let S=0,y=c.length;S<y;S++){const D=c[S],U=D.color,V=D.intensity,G=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*V,h+=U.g*V,d+=U.b*V;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],V);T++}else if(D.isDirectionalLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,z=t.get(D);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=B,f++}else if(D.isSpotLight){const B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(U).multiplyScalar(V),B.distance=G,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[g]=B;const k=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,k.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[g]=k.matrix,D.castShadow){const z=t.get(D);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=$,x++}g++}else if(D.isRectAreaLight){const B=e.get(D);B.color.copy(U).multiplyScalar(V),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=B,m++}else if(D.isPointLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const k=D.shadow,z=t.get(D);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=D.shadow.matrix,v++}n.point[_]=B,_++}else if(D.isHemisphereLight){const B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(V),B.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[p]=B,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,P.directionalLength=f,P.pointLength=_,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=T,n.version=bS++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function qd(r){const e=new wS(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function AS(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new qd(r),e.set(i,[a])):s>=o.length?(a=new qd(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class CS extends Kr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class RS extends Kr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function DS(r,e,t){let n=new hf;const i=new ye,s=new ye,o=new Tt,a=new CS({depthPacking:Tg}),l=new RS,c={},u=t.maxTextureSize,h={[Wr]:Wn,[Wn]:Wr,[ci]:ci},d=new Xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:PS,fragmentShader:LS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new $t;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $e(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=em;let p=this.type;this.render=function(b,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=r.getRenderTarget(),y=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Or),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=p!==ir&&this.type===ir,G=p===ir&&this.type!==ir;for(let $=0,B=b.length;$<B;$++){const k=b[$],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Y=z.getFrameExtents();if(i.multiply(Y),s.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/Y.x),i.x=s.x*Y.x,z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/Y.y),i.y=s.y*Y.y,z.mapSize.y=s.y)),z.map===null||V===!0||G===!0){const ue=this.type!==ir?{minFilter:di,magFilter:di}:{};z.map!==null&&z.map.dispose(),z.map=new bs(i.x,i.y,ue),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const I=z.getViewportCount();for(let ue=0;ue<I;ue++){const Le=z.getViewport(ue);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),U.viewport(o),z.updateMatrices(k,ue),n=z.getFrustum(),x(T,P,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===ir&&M(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,y,D)};function M(b,T){const P=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bs(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,P,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,P,f,g,null)}function v(b,T,P,S){let y=null;const D=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)y=D;else if(y=P.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=y.uuid,V=T.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let $=G[V];$===void 0&&($=y.clone(),G[V]=$,T.addEventListener("dispose",w)),y=$}if(y.visible=T.visible,y.wireframe=T.wireframe,S===ir?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=r.properties.get(y);U.light=P}return y}function x(b,T,P,S,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===ir)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const V=e.update(b),G=b.material;if(Array.isArray(G)){const $=V.groups;for(let B=0,k=$.length;B<k;B++){const z=$[B],Y=G[z.materialIndex];if(Y&&Y.visible){const I=v(b,Y,S,y);b.onBeforeShadow(r,b,T,P,V,I,z),r.renderBufferDirect(P,null,V,I,b,z),b.onAfterShadow(r,b,T,P,V,I,z)}}}else if(G.visible){const $=v(b,G,S,y);b.onBeforeShadow(r,b,T,P,V,$,null),r.renderBufferDirect(P,null,V,$,b,null),b.onAfterShadow(r,b,T,P,V,$,null)}}const U=b.children;for(let V=0,G=U.length;V<G;V++)x(U[V],T,P,S,y)}function w(b){b.target.removeEventListener("dispose",w);for(const P in c){const S=c[P],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const IS={[Lu]:Du,[Iu]:Ou,[Nu]:Fu,[yo]:Uu,[Du]:Lu,[Ou]:Iu,[Fu]:Nu,[Uu]:yo};function NS(r,e){function t(){let O=!1;const Me=new Tt;let ne=null;const ae=new Tt(0,0,0,0);return{setMask:function(xe){ne!==xe&&!O&&(r.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){O=xe},setClear:function(xe,Ee,qe,gt,Ht){Ht===!0&&(xe*=gt,Ee*=gt,qe*=gt),Me.set(xe,Ee,qe,gt),ae.equals(Me)===!1&&(r.clearColor(xe,Ee,qe,gt),ae.copy(Me))},reset:function(){O=!1,ne=null,ae.set(-1,0,0,0)}}}function n(){let O=!1,Me=!1,ne=null,ae=null,xe=null;return{setReversed:function(Ee){if(Me!==Ee){const qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const gt=xe;xe=null,this.setClear(gt)}Me=Ee},getReversed:function(){return Me},setTest:function(Ee){Ee?ce(r.DEPTH_TEST):ve(r.DEPTH_TEST)},setMask:function(Ee){ne!==Ee&&!O&&(r.depthMask(Ee),ne=Ee)},setFunc:function(Ee){if(Me&&(Ee=IS[Ee]),ae!==Ee){switch(Ee){case Lu:r.depthFunc(r.NEVER);break;case Du:r.depthFunc(r.ALWAYS);break;case Iu:r.depthFunc(r.LESS);break;case yo:r.depthFunc(r.LEQUAL);break;case Nu:r.depthFunc(r.EQUAL);break;case Uu:r.depthFunc(r.GEQUAL);break;case Ou:r.depthFunc(r.GREATER);break;case Fu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ae=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){xe!==Ee&&(Me&&(Ee=1-Ee),r.clearDepth(Ee),xe=Ee)},reset:function(){O=!1,ne=null,ae=null,xe=null,Me=!1}}}function i(){let O=!1,Me=null,ne=null,ae=null,xe=null,Ee=null,qe=null,gt=null,Ht=null;return{setTest:function(Ae){O||(Ae?ce(r.STENCIL_TEST):ve(r.STENCIL_TEST))},setMask:function(Ae){Me!==Ae&&!O&&(r.stencilMask(Ae),Me=Ae)},setFunc:function(Ae,Ue,tt){(ne!==Ae||ae!==Ue||xe!==tt)&&(r.stencilFunc(Ae,Ue,tt),ne=Ae,ae=Ue,xe=tt)},setOp:function(Ae,Ue,tt){(Ee!==Ae||qe!==Ue||gt!==tt)&&(r.stencilOp(Ae,Ue,tt),Ee=Ae,qe=Ue,gt=tt)},setLocked:function(Ae){O=Ae},setClear:function(Ae){Ht!==Ae&&(r.clearStencil(Ae),Ht=Ae)},reset:function(){O=!1,Me=null,ne=null,ae=null,xe=null,Ee=null,qe=null,gt=null,Ht=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,M=null,v=null,x=null,w=null,b=null,T=new ht(0,0,0),P=0,S=!1,y=null,D=null,U=null,V=null,G=null;const $=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,k=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=k>=2);let Y=null,I={};const ue=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),ke=new Tt().fromArray(ue),Z=new Tt().fromArray(Le);function oe(O,Me,ne,ae){const xe=new Uint8Array(4),Ee=r.createTexture();r.bindTexture(O,Ee),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qe=0;qe<ne;qe++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(Me,0,r.RGBA,1,1,ae,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(Me+qe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return Ee}const fe={};fe[r.TEXTURE_2D]=oe(r.TEXTURE_2D,r.TEXTURE_2D,1),fe[r.TEXTURE_CUBE_MAP]=oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[r.TEXTURE_2D_ARRAY]=oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),fe[r.TEXTURE_3D]=oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(r.DEPTH_TEST),o.setFunc(yo),te(!1),C(Zf),ce(r.CULL_FACE),L(Or);function ce(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function ve(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function De(O,Me){return h[O]!==Me?(r.bindFramebuffer(O,Me),h[O]=Me,O===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Me),O===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Me),!0):!1}function Oe(O,Me){let ne=f,ae=!1;if(O){ne=d.get(Me),ne===void 0&&(ne=[],d.set(Me,ne));const xe=O.textures;if(ne.length!==xe.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let Ee=0,qe=xe.length;Ee<qe;Ee++)ne[Ee]=r.COLOR_ATTACHMENT0+Ee;ne.length=xe.length,ae=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,ae=!0);ae&&r.drawBuffers(ne)}function Fe(O){return _!==O?(r.useProgram(O),_=O,!0):!1}const se={[cs]:r.FUNC_ADD,[J_]:r.FUNC_SUBTRACT,[Q_]:r.FUNC_REVERSE_SUBTRACT};se[eg]=r.MIN,se[tg]=r.MAX;const N={[ng]:r.ZERO,[ig]:r.ONE,[rg]:r.SRC_COLOR,[Ru]:r.SRC_ALPHA,[ug]:r.SRC_ALPHA_SATURATE,[lg]:r.DST_COLOR,[og]:r.DST_ALPHA,[sg]:r.ONE_MINUS_SRC_COLOR,[Pu]:r.ONE_MINUS_SRC_ALPHA,[cg]:r.ONE_MINUS_DST_COLOR,[ag]:r.ONE_MINUS_DST_ALPHA,[hg]:r.CONSTANT_COLOR,[fg]:r.ONE_MINUS_CONSTANT_COLOR,[dg]:r.CONSTANT_ALPHA,[pg]:r.ONE_MINUS_CONSTANT_ALPHA};function L(O,Me,ne,ae,xe,Ee,qe,gt,Ht,Ae){if(O===Or){g===!0&&(ve(r.BLEND),g=!1);return}if(g===!1&&(ce(r.BLEND),g=!0),O!==Z_){if(O!==m||Ae!==S){if((p!==cs||x!==cs)&&(r.blendEquation(r.FUNC_ADD),p=cs,x=cs),Ae)switch(O){case lo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jf:r.blendFunc(r.ONE,r.ONE);break;case Qf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ed:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case lo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jf:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Qf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ed:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,w=null,b=null,T.set(0,0,0),P=0,m=O,S=Ae}return}xe=xe||Me,Ee=Ee||ne,qe=qe||ae,(Me!==p||xe!==x)&&(r.blendEquationSeparate(se[Me],se[xe]),p=Me,x=xe),(ne!==M||ae!==v||Ee!==w||qe!==b)&&(r.blendFuncSeparate(N[ne],N[ae],N[Ee],N[qe]),M=ne,v=ae,w=Ee,b=qe),(gt.equals(T)===!1||Ht!==P)&&(r.blendColor(gt.r,gt.g,gt.b,Ht),T.copy(gt),P=Ht),m=O,S=!1}function le(O,Me){O.side===ci?ve(r.CULL_FACE):ce(r.CULL_FACE);let ne=O.side===Wn;Me&&(ne=!ne),te(ne),O.blending===lo&&O.transparent===!1?L(Or):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const ae=O.stencilWrite;a.setTest(ae),ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),J(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function te(O){y!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),y=O)}function C(O){O!==K_?(ce(r.CULL_FACE),O!==D&&(O===Zf?r.cullFace(r.BACK):O===j_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ve(r.CULL_FACE),D=O}function X(O){O!==U&&(B&&r.lineWidth(O),U=O)}function J(O,Me,ne){O?(ce(r.POLYGON_OFFSET_FILL),(V!==Me||G!==ne)&&(r.polygonOffset(Me,ne),V=Me,G=ne)):ve(r.POLYGON_OFFSET_FILL)}function Q(O){O?ce(r.SCISSOR_TEST):ve(r.SCISSOR_TEST)}function A(O){O===void 0&&(O=r.TEXTURE0+$-1),Y!==O&&(r.activeTexture(O),Y=O)}function E(O,Me,ne){ne===void 0&&(Y===null?ne=r.TEXTURE0+$-1:ne=Y);let ae=I[ne];ae===void 0&&(ae={type:void 0,texture:void 0},I[ne]=ae),(ae.type!==O||ae.texture!==Me)&&(Y!==ne&&(r.activeTexture(ne),Y=ne),r.bindTexture(O,Me||fe[O]),ae.type=O,ae.texture=Me)}function H(){const O=I[Y];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ee(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function je(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(O){ke.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),ke.copy(O))}function Re(O){Z.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function et(O,Me){let ne=c.get(Me);ne===void 0&&(ne=new WeakMap,c.set(Me,ne));let ae=ne.get(O);ae===void 0&&(ae=r.getUniformBlockIndex(Me,O.name),ne.set(O,ae))}function We(O,Me){const ae=c.get(Me).get(O);l.get(Me)!==ae&&(r.uniformBlockBinding(Me,ae,O.__bindingPointIndex),l.set(Me,ae))}function mt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},Y=null,I={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,M=null,v=null,x=null,w=null,b=null,T=new ht(0,0,0),P=0,S=!1,y=null,D=null,U=null,V=null,G=null,ke.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:ve,bindFramebuffer:De,drawBuffers:Oe,useProgram:Fe,setBlending:L,setMaterial:le,setFlipSided:te,setCullFace:C,setLineWidth:X,setPolygonOffset:J,setScissorTest:Q,activeTexture:A,bindTexture:E,unbindTexture:H,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:ge,texImage3D:He,updateUBOMapping:et,uniformBlockBinding:We,texStorage2D:je,texStorage3D:he,texSubImage2D:re,texSubImage3D:me,compressedTexSubImage2D:pe,compressedTexSubImage3D:Se,scissor:Ve,viewport:Re,reset:mt}}function Yd(r,e,t,n){const i=US(n);switch(t){case am:return r*e;case cm:return r*e;case um:return r*e*2;case of:return r*e/i.components*i.byteLength;case af:return r*e/i.components*i.byteLength;case hm:return r*e*2/i.components*i.byteLength;case lf:return r*e*2/i.components*i.byteLength;case lm:return r*e*3/i.components*i.byteLength;case Oi:return r*e*4/i.components*i.byteLength;case cf:return r*e*4/i.components*i.byteLength;case Rl:case Pl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Gu:case Xu:return Math.max(r,16)*Math.max(e,8)/4;case Hu:case Wu:return Math.max(r,8)*Math.max(e,8)/2;case qu:case Yu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $u:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Il:case ch:case uh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case fm:case hh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case fh:case dh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function US(r){switch(r){case pr:case rm:return{byteLength:1,components:1};case Ea:case sm:case Fa:return{byteLength:2,components:1};case rf:case sf:return{byteLength:2,components:4};case Es:case nf:case Gi:return{byteLength:4,components:1};case om:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function OS(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,E){return f?new OffscreenCanvas(A,E):ql("canvas")}function g(A,E,H){let ee=1;const ie=Q(A);if((ie.width>H||ie.height>H)&&(ee=H/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const re=Math.floor(ee*ie.width),me=Math.floor(ee*ie.height);h===void 0&&(h=_(re,me));const pe=E?_(re,me):h;return pe.width=re,pe.height=me,pe.getContext("2d").drawImage(A,0,0,re,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+re+"x"+me+")."),pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(A,E,H,ee,ie=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let re=E;if(E===r.RED&&(H===r.FLOAT&&(re=r.R32F),H===r.HALF_FLOAT&&(re=r.R16F),H===r.UNSIGNED_BYTE&&(re=r.R8)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(re=r.R8UI),H===r.UNSIGNED_SHORT&&(re=r.R16UI),H===r.UNSIGNED_INT&&(re=r.R32UI),H===r.BYTE&&(re=r.R8I),H===r.SHORT&&(re=r.R16I),H===r.INT&&(re=r.R32I)),E===r.RG&&(H===r.FLOAT&&(re=r.RG32F),H===r.HALF_FLOAT&&(re=r.RG16F),H===r.UNSIGNED_BYTE&&(re=r.RG8)),E===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(re=r.RG8UI),H===r.UNSIGNED_SHORT&&(re=r.RG16UI),H===r.UNSIGNED_INT&&(re=r.RG32UI),H===r.BYTE&&(re=r.RG8I),H===r.SHORT&&(re=r.RG16I),H===r.INT&&(re=r.RG32I)),E===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(re=r.RGB8UI),H===r.UNSIGNED_SHORT&&(re=r.RGB16UI),H===r.UNSIGNED_INT&&(re=r.RGB32UI),H===r.BYTE&&(re=r.RGB8I),H===r.SHORT&&(re=r.RGB16I),H===r.INT&&(re=r.RGB32I)),E===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(re=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(re=r.RGBA16UI),H===r.UNSIGNED_INT&&(re=r.RGBA32UI),H===r.BYTE&&(re=r.RGBA8I),H===r.SHORT&&(re=r.RGBA16I),H===r.INT&&(re=r.RGBA32I)),E===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(re=r.RGB9_E5),E===r.RGBA){const me=ie?dc:_t.getTransfer(ee);H===r.FLOAT&&(re=r.RGBA32F),H===r.HALF_FLOAT&&(re=r.RGBA16F),H===r.UNSIGNED_BYTE&&(re=me===bt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(re=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(re=r.RGB5_A1)}return(re===r.R16F||re===r.R32F||re===r.RG16F||re===r.RG32F||re===r.RGBA16F||re===r.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(A,E){let H;return A?E===null||E===Es||E===Eo?H=r.DEPTH24_STENCIL8:E===Gi?H=r.DEPTH32F_STENCIL8:E===Ea&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Es||E===Eo?H=r.DEPTH_COMPONENT24:E===Gi?H=r.DEPTH_COMPONENT32F:E===Ea&&(H=r.DEPTH_COMPONENT16),H}function w(A,E){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==di&&A.minFilter!==Hi?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function b(A){const E=A.target;E.removeEventListener("dispose",b),P(E),E.isVideoTexture&&u.delete(E)}function T(A){const E=A.target;E.removeEventListener("dispose",T),y(E)}function P(A){const E=n.get(A);if(E.__webglInit===void 0)return;const H=A.source,ee=d.get(H);if(ee){const ie=ee[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(A),Object.keys(ee).length===0&&d.delete(H)}n.remove(A)}function S(A){const E=n.get(A);r.deleteTexture(E.__webglTexture);const H=A.source,ee=d.get(H);delete ee[E.__cacheKey],o.memory.textures--}function y(A){const E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ie=0;ie<E.__webglFramebuffer[ee].length;ie++)r.deleteFramebuffer(E.__webglFramebuffer[ee][ie]);else r.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)r.deleteFramebuffer(E.__webglFramebuffer[ee]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=A.textures;for(let ee=0,ie=H.length;ee<ie;ee++){const re=n.get(H[ee]);re.__webglTexture&&(r.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(H[ee])}n.remove(A)}let D=0;function U(){D=0}function V(){const A=D;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),D+=1,A}function G(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function $(A,E){const H=n.get(A);if(A.isVideoTexture&&X(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,A,E);return}}t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}function B(A,E){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Z(H,A,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)}function k(A,E){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Z(H,A,E);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)}function z(A,E){const H=n.get(A);if(A.version>0&&H.__version!==A.version){oe(H,A,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)}const Y={[ku]:r.REPEAT,[hs]:r.CLAMP_TO_EDGE,[Vu]:r.MIRRORED_REPEAT},I={[di]:r.NEAREST,[Eg]:r.NEAREST_MIPMAP_NEAREST,[ka]:r.NEAREST_MIPMAP_LINEAR,[Hi]:r.LINEAR,[Ac]:r.LINEAR_MIPMAP_NEAREST,[fs]:r.LINEAR_MIPMAP_LINEAR},ue={[Ag]:r.NEVER,[Ig]:r.ALWAYS,[Cg]:r.LESS,[pm]:r.LEQUAL,[Rg]:r.EQUAL,[Dg]:r.GEQUAL,[Pg]:r.GREATER,[Lg]:r.NOTEQUAL};function Le(A,E){if(E.type===Gi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Hi||E.magFilter===Ac||E.magFilter===ka||E.magFilter===fs||E.minFilter===Hi||E.minFilter===Ac||E.minFilter===ka||E.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,Y[E.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Y[E.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Y[E.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,I[E.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,I[E.minFilter]),E.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===di||E.minFilter!==ka&&E.minFilter!==fs||E.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ke(A,E){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",b));const ee=E.source;let ie=d.get(ee);ie===void 0&&(ie={},d.set(ee,ie));const re=G(E);if(re!==A.__cacheKey){ie[re]===void 0&&(ie[re]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[re].usedTimes++;const me=ie[A.__cacheKey];me!==void 0&&(ie[A.__cacheKey].usedTimes--,me.usedTimes===0&&S(E)),A.__cacheKey=re,A.__webglTexture=ie[re].texture}return H}function Z(A,E,H){let ee=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=r.TEXTURE_3D);const ie=ke(A,E),re=E.source;t.bindTexture(ee,A.__webglTexture,r.TEXTURE0+H);const me=n.get(re);if(re.version!==me.__version||ie===!0){t.activeTexture(r.TEXTURE0+H);const pe=_t.getPrimaries(_t.workingColorSpace),Se=E.colorSpace===Pr?null:_t.getPrimaries(E.colorSpace),je=E.colorSpace===Pr||pe===Se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let he=g(E.image,!1,i.maxTextureSize);he=J(E,he);const ge=s.convert(E.format,E.colorSpace),He=s.convert(E.type);let Ve=v(E.internalFormat,ge,He,E.colorSpace,E.isVideoTexture);Le(ee,E);let Re;const et=E.mipmaps,We=E.isVideoTexture!==!0,mt=me.__version===void 0||ie===!0,O=re.dataReady,Me=w(E,he);if(E.isDepthTexture)Ve=x(E.format===bo,E.type),mt&&(We?t.texStorage2D(r.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(r.TEXTURE_2D,0,Ve,he.width,he.height,0,ge,He,null));else if(E.isDataTexture)if(et.length>0){We&&mt&&t.texStorage2D(r.TEXTURE_2D,Me,Ve,et[0].width,et[0].height);for(let ne=0,ae=et.length;ne<ae;ne++)Re=et[ne],We?O&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Re.width,Re.height,ge,He,Re.data):t.texImage2D(r.TEXTURE_2D,ne,Ve,Re.width,Re.height,0,ge,He,Re.data);E.generateMipmaps=!1}else We?(mt&&t.texStorage2D(r.TEXTURE_2D,Me,Ve,he.width,he.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he.width,he.height,ge,He,he.data)):t.texImage2D(r.TEXTURE_2D,0,Ve,he.width,he.height,0,ge,He,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){We&&mt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,Ve,et[0].width,et[0].height,he.depth);for(let ne=0,ae=et.length;ne<ae;ne++)if(Re=et[ne],E.format!==Oi)if(ge!==null)if(We){if(O)if(E.layerUpdates.size>0){const xe=Yd(Re.width,Re.height,E.format,E.type);for(const Ee of E.layerUpdates){const qe=Re.data.subarray(Ee*xe/Re.data.BYTES_PER_ELEMENT,(Ee+1)*xe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,Ee,Re.width,Re.height,1,ge,qe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,Re.width,Re.height,he.depth,ge,Re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ne,Ve,Re.width,Re.height,he.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,Re.width,Re.height,he.depth,ge,He,Re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ne,Ve,Re.width,Re.height,he.depth,0,ge,He,Re.data)}else{We&&mt&&t.texStorage2D(r.TEXTURE_2D,Me,Ve,et[0].width,et[0].height);for(let ne=0,ae=et.length;ne<ae;ne++)Re=et[ne],E.format!==Oi?ge!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,ne,0,0,Re.width,Re.height,ge,Re.data):t.compressedTexImage2D(r.TEXTURE_2D,ne,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?O&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Re.width,Re.height,ge,He,Re.data):t.texImage2D(r.TEXTURE_2D,ne,Ve,Re.width,Re.height,0,ge,He,Re.data)}else if(E.isDataArrayTexture)if(We){if(mt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,Ve,he.width,he.height,he.depth),O)if(E.layerUpdates.size>0){const ne=Yd(he.width,he.height,E.format,E.type);for(const ae of E.layerUpdates){const xe=he.data.subarray(ae*ne/he.data.BYTES_PER_ELEMENT,(ae+1)*ne/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,he.width,he.height,1,ge,He,xe)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ge,He,he.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,ge,He,he.data);else if(E.isData3DTexture)We?(mt&&t.texStorage3D(r.TEXTURE_3D,Me,Ve,he.width,he.height,he.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ge,He,he.data)):t.texImage3D(r.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,ge,He,he.data);else if(E.isFramebufferTexture){if(mt)if(We)t.texStorage2D(r.TEXTURE_2D,Me,Ve,he.width,he.height);else{let ne=he.width,ae=he.height;for(let xe=0;xe<Me;xe++)t.texImage2D(r.TEXTURE_2D,xe,Ve,ne,ae,0,ge,He,null),ne>>=1,ae>>=1}}else if(et.length>0){if(We&&mt){const ne=Q(et[0]);t.texStorage2D(r.TEXTURE_2D,Me,Ve,ne.width,ne.height)}for(let ne=0,ae=et.length;ne<ae;ne++)Re=et[ne],We?O&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,ge,He,Re):t.texImage2D(r.TEXTURE_2D,ne,Ve,ge,He,Re);E.generateMipmaps=!1}else if(We){if(mt){const ne=Q(he);t.texStorage2D(r.TEXTURE_2D,Me,Ve,ne.width,ne.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,He,he)}else t.texImage2D(r.TEXTURE_2D,0,Ve,ge,He,he);m(E)&&p(ee),me.__version=re.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function oe(A,E,H){if(E.image.length!==6)return;const ee=ke(A,E),ie=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+H);const re=n.get(ie);if(ie.version!==re.__version||ee===!0){t.activeTexture(r.TEXTURE0+H);const me=_t.getPrimaries(_t.workingColorSpace),pe=E.colorSpace===Pr?null:_t.getPrimaries(E.colorSpace),Se=E.colorSpace===Pr||me===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const je=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,ge=[];for(let ae=0;ae<6;ae++)!je&&!he?ge[ae]=g(E.image[ae],!0,i.maxCubemapSize):ge[ae]=he?E.image[ae].image:E.image[ae],ge[ae]=J(E,ge[ae]);const He=ge[0],Ve=s.convert(E.format,E.colorSpace),Re=s.convert(E.type),et=v(E.internalFormat,Ve,Re,E.colorSpace),We=E.isVideoTexture!==!0,mt=re.__version===void 0||ee===!0,O=ie.dataReady;let Me=w(E,He);Le(r.TEXTURE_CUBE_MAP,E);let ne;if(je){We&&mt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,et,He.width,He.height);for(let ae=0;ae<6;ae++){ne=ge[ae].mipmaps;for(let xe=0;xe<ne.length;xe++){const Ee=ne[xe];E.format!==Oi?Ve!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe,0,0,Ee.width,Ee.height,Ve,Ee.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe,et,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe,0,0,Ee.width,Ee.height,Ve,Re,Ee.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe,et,Ee.width,Ee.height,0,Ve,Re,Ee.data)}}}else{if(ne=E.mipmaps,We&&mt){ne.length>0&&Me++;const ae=Q(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,et,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(he){We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ge[ae].width,ge[ae].height,Ve,Re,ge[ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,et,ge[ae].width,ge[ae].height,0,Ve,Re,ge[ae].data);for(let xe=0;xe<ne.length;xe++){const qe=ne[xe].image[ae].image;We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe+1,0,0,qe.width,qe.height,Ve,Re,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe+1,et,qe.width,qe.height,0,Ve,Re,qe.data)}}else{We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ve,Re,ge[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,et,Ve,Re,ge[ae]);for(let xe=0;xe<ne.length;xe++){const Ee=ne[xe];We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe+1,0,0,Ve,Re,Ee.image[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe+1,et,Ve,Re,Ee.image[ae])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),re.__version=ie.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function fe(A,E,H,ee,ie,re){const me=s.convert(H.format,H.colorSpace),pe=s.convert(H.type),Se=v(H.internalFormat,me,pe,H.colorSpace),je=n.get(E),he=n.get(H);if(he.__renderTarget=E,!je.__hasExternalTextures){const ge=Math.max(1,E.width>>re),He=Math.max(1,E.height>>re);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,Se,ge,He,E.depth,0,me,pe,null):t.texImage2D(ie,re,Se,ge,He,0,me,pe,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),C(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ee,ie,he.__webglTexture,0,te(E)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ee,ie,he.__webglTexture,re),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(A,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),E.depthBuffer){const ee=E.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,re=x(E.stencilBuffer,ie),me=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=te(E);C(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe,re,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,re,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,re,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,A)}else{const ee=E.textures;for(let ie=0;ie<ee.length;ie++){const re=ee[ie],me=s.convert(re.format,re.colorSpace),pe=s.convert(re.type),Se=v(re.internalFormat,me,pe,re.colorSpace),je=te(E);H&&C(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,je,Se,E.width,E.height):C(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,je,Se,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Se,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(E.depthTexture);ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$(E.depthTexture,0);const ie=ee.__webglTexture,re=te(E);if(E.depthTexture.format===co)C(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0,re):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ie,0);else if(E.depthTexture.format===bo)C(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0,re):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function De(A){const E=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const ee=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=ee}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ve(E.__webglFramebuffer,A)}else if(H){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=r.createRenderbuffer(),ce(E.__webglDepthbuffer[ee],A,!1);else{const ie=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer[ee];r.bindRenderbuffer(r.RENDERBUFFER,re),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,re)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ce(E.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,ie)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(A,E,H){const ee=n.get(A);E!==void 0&&fe(ee.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&De(A)}function Fe(A){const E=A.texture,H=n.get(A),ee=n.get(E);A.addEventListener("dispose",T);const ie=A.textures,re=A.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture()),ee.__version=E.version,o.memory.textures++),re){H.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[pe]=[];for(let Se=0;Se<E.mipmaps.length;Se++)H.__webglFramebuffer[pe][Se]=r.createFramebuffer()}else H.__webglFramebuffer[pe]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let pe=0;pe<E.mipmaps.length;pe++)H.__webglFramebuffer[pe]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(me)for(let pe=0,Se=ie.length;pe<Se;pe++){const je=n.get(ie[pe]);je.__webglTexture===void 0&&(je.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&C(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){const Se=ie[pe];H.__webglColorRenderbuffer[pe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);const je=s.convert(Se.format,Se.colorSpace),he=s.convert(Se.type),ge=v(Se.internalFormat,je,he,Se.colorSpace,A.isXRRenderTarget===!0),He=te(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,He,ge,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,H.__webglColorRenderbuffer[pe])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),ce(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(re){t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture),Le(r.TEXTURE_CUBE_MAP,E);for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Se=0;Se<E.mipmaps.length;Se++)fe(H.__webglFramebuffer[pe][Se],A,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Se);else fe(H.__webglFramebuffer[pe],A,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(E)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let pe=0,Se=ie.length;pe<Se;pe++){const je=ie[pe],he=n.get(je);t.bindTexture(r.TEXTURE_2D,he.__webglTexture),Le(r.TEXTURE_2D,je),fe(H.__webglFramebuffer,A,je,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,0),m(je)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let pe=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(pe,ee.__webglTexture),Le(pe,E),E.mipmaps&&E.mipmaps.length>0)for(let Se=0;Se<E.mipmaps.length;Se++)fe(H.__webglFramebuffer[Se],A,E,r.COLOR_ATTACHMENT0,pe,Se);else fe(H.__webglFramebuffer,A,E,r.COLOR_ATTACHMENT0,pe,0);m(E)&&p(pe),t.unbindTexture()}A.depthBuffer&&De(A)}function se(A){const E=A.textures;for(let H=0,ee=E.length;H<ee;H++){const ie=E[H];if(m(ie)){const re=M(A),me=n.get(ie).__webglTexture;t.bindTexture(re,me),p(re),t.unbindTexture()}}}const N=[],L=[];function le(A){if(A.samples>0){if(C(A)===!1){const E=A.textures,H=A.width,ee=A.height;let ie=r.COLOR_BUFFER_BIT;const re=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=n.get(A),pe=E.length>1;if(pe)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),pe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[Se]);const je=n.get(E[Se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,je,0)}r.blitFramebuffer(0,0,H,ee,0,0,H,ee,ie,r.NEAREST),l===!0&&(N.length=0,L.length=0,N.push(r.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(N.push(re),L.push(re),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pe)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,me.__webglColorRenderbuffer[Se]);const je=n.get(E[Se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,je,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const E=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function te(A){return Math.min(i.maxSamples,A.samples)}function C(A){const E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function X(A){const E=o.render.frame;u.get(A)!==E&&(u.set(A,E),A.update())}function J(A,E){const H=A.colorSpace,ee=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Do&&H!==Pr&&(_t.getTransfer(H)===bt?(ee!==Oi||ie!==pr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=Oe,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=C}function FS(r,e){function t(n,i=Pr){let s;const o=_t.getTransfer(i);if(n===pr)return r.UNSIGNED_BYTE;if(n===rf)return r.UNSIGNED_SHORT_4_4_4_4;if(n===sf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===om)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===rm)return r.BYTE;if(n===sm)return r.SHORT;if(n===Ea)return r.UNSIGNED_SHORT;if(n===nf)return r.INT;if(n===Es)return r.UNSIGNED_INT;if(n===Gi)return r.FLOAT;if(n===Fa)return r.HALF_FLOAT;if(n===am)return r.ALPHA;if(n===lm)return r.RGB;if(n===Oi)return r.RGBA;if(n===cm)return r.LUMINANCE;if(n===um)return r.LUMINANCE_ALPHA;if(n===co)return r.DEPTH_COMPONENT;if(n===bo)return r.DEPTH_STENCIL;if(n===of)return r.RED;if(n===af)return r.RED_INTEGER;if(n===hm)return r.RG;if(n===lf)return r.RG_INTEGER;if(n===cf)return r.RGBA_INTEGER;if(n===Rl||n===Pl||n===Ll||n===Dl)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hu||n===Gu||n===Wu||n===Xu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qu||n===Yu||n===$u)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qu||n===Yu)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$u)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ku||n===ju||n===Zu||n===Ju||n===Qu||n===eh||n===th||n===nh||n===ih||n===rh||n===sh||n===oh||n===ah||n===lh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ku)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ju)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ju)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===ch||n===uh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Il)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fm||n===hh||n===fh||n===dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Il)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class BS extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class dn extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zS={type:"move"};class nu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class HS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Rn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xr({vertexShader:kS,fragmentShader:VS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GS extends Io{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=new HS,m=t.getContextAttributes();let p=null,M=null;const v=[],x=[],w=new ye;let b=null;const T=new zn;T.viewport=new Tt;const P=new zn;P.viewport=new Tt;const S=[T,P],y=new BS;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=v[Z];return oe===void 0&&(oe=new nu,v[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=v[Z];return oe===void 0&&(oe=new nu,v[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=v[Z];return oe===void 0&&(oe=new nu,v[Z]=oe),oe.getHandSpace()};function V(Z){const oe=x.indexOf(Z.inputSource);if(oe===-1)return;const fe=v[oe];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,c||o),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<v.length;Z++){const oe=x[Z];oe!==null&&(x[Z]=null,v[Z].disconnect(oe))}D=null,U=null,g.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0){const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bs(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:pr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,fe=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?bo:co,fe=m.stencil?Eo:Es);const ve={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new bs(d.textureWidth,d.textureHeight,{format:Oi,type:pr,depthTexture:new wm(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let oe=0;oe<Z.removed.length;oe++){const fe=Z.removed[oe],ce=x.indexOf(fe);ce>=0&&(x[ce]=null,v[ce].disconnect(fe))}for(let oe=0;oe<Z.added.length;oe++){const fe=Z.added[oe];let ce=x.indexOf(fe);if(ce===-1){for(let De=0;De<v.length;De++)if(De>=x.length){x.push(fe),ce=De;break}else if(x[De]===null){x[De]=fe,ce=De;break}if(ce===-1)break}const ve=v[ce];ve&&ve.connect(fe)}}const B=new F,k=new F;function z(Z,oe,fe){B.setFromMatrixPosition(oe.matrixWorld),k.setFromMatrixPosition(fe.matrixWorld);const ce=B.distanceTo(k),ve=oe.projectionMatrix.elements,De=fe.projectionMatrix.elements,Oe=ve[14]/(ve[10]-1),Fe=ve[14]/(ve[10]+1),se=(ve[9]+1)/ve[5],N=(ve[9]-1)/ve[5],L=(ve[8]-1)/ve[0],le=(De[8]+1)/De[0],te=Oe*L,C=Oe*le,X=ce/(-L+le),J=X*-L;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(J),Z.translateZ(X),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ve[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Q=Oe+X,A=Fe+X,E=te-J,H=C+(ce-J),ee=se*Fe/A*Q,ie=N*Fe/A*Q;Z.projectionMatrix.makePerspective(E,H,ee,ie,Q,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let oe=Z.near,fe=Z.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),y.near=P.near=T.near=oe,y.far=P.far=T.far=fe,(D!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,U=y.far),T.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,y.layers.mask=T.layers.mask|P.layers.mask;const ce=Z.parent,ve=y.cameras;Y(y,ce);for(let De=0;De<ve.length;De++)Y(ve[De],ce);ve.length===2?z(y,T,P):y.projectionMatrix.copy(T.projectionMatrix),I(Z,y,ce)};function I(Z,oe,fe){fe===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ph*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let ue=null;function Le(Z,oe){if(u=oe.getViewerPose(c||o),_=oe,u!==null){const fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let De=0;De<fe.length;De++){const Oe=fe[De];let Fe=null;if(f!==null)Fe=f.getViewport(Oe);else{const N=h.getViewSubImage(d,Oe);Fe=N.viewport,De===0&&(e.setRenderTargetTextures(M,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(M))}let se=S[De];se===void 0&&(se=new zn,se.layers.enable(De),se.viewport=new Tt,S[De]=se),se.matrix.fromArray(Oe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Oe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),De===0&&(y.matrix.copy(se.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ce===!0&&y.cameras.push(se)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")){const De=h.getDepthInformation(fe[0]);De&&De.isValid&&De.texture&&g.init(e,De,i.renderState)}}for(let fe=0;fe<v.length;fe++){const ce=x[fe],ve=v[fe];ce!==null&&ve!==void 0&&ve.update(ce,oe,c||o)}ue&&ue(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),_=null}const ke=new bm;ke.setAnimationLoop(Le),this.setAnimationLoop=function(Z){ue=Z},this.dispose=function(){}}}const ns=new pi,WS=new xt;function XS(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mm(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(WS.makeRotationFromEuler(ns)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function qS(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=i[M.id];x===void 0&&(_(M),x=u(M),i[M.id]=x,M.addEventListener("dispose",m));const w=v.program;n.updateUBOMapping(M,w);const b=e.render.frame;s[M.id]!==b&&(d(M),s[M.id]=b)}function u(M){const v=h();M.__bindingPointIndex=v;const x=r.createBuffer(),w=M.__size,b=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=i[M.id],x=M.uniforms,w=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let b=0,T=x.length;b<T;b++){const P=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,y=P.length;S<y;S++){const D=P[S];if(f(D,b,S,w)===!0){const U=D.__offset,V=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let $=0;$<V.length;$++){const B=V[$],k=g(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,U+G,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,G),G+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,x,w){const b=M.value,T=v+"_"+x;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const P=w[T];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return w[T]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function _(M){const v=M.uniforms;let x=0;const w=16;for(let T=0,P=v.length;T<P;T++){const S=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,D=S.length;y<D;y++){const U=S[y],V=Array.isArray(U.value)?U.value:[U.value];for(let G=0,$=V.length;G<$;G++){const B=V[G],k=g(B),z=x%w,Y=z%k.boundary,I=z+Y;x+=Y,I!==0&&w-I<k.storage&&(x+=w-I),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=k.storage}}}const b=x%w;return b>0&&(x+=w-b),M.__size=x,M.__cache={},this}function g(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class df{constructor(e={}){const{canvas:t=Ug(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=Fr,this.toneMappingExposure=1;const x=this;let w=!1,b=0,T=0,P=null,S=-1,y=null;const D=new Tt,U=new Tt;let V=null;const G=new ht(0);let $=0,B=t.width,k=t.height,z=1,Y=null,I=null;const ue=new Tt(0,0,B,k),Le=new Tt(0,0,B,k);let ke=!1;const Z=new hf;let oe=!1,fe=!1;const ce=new xt,ve=new xt,De=new F,Oe=new Tt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function N(){return P===null?z:1}let L=n;function le(R,W){return t.getContext(R,W)}try{const R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ef}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),L===null){const W="webgl2";if(L=le(W,R),L===null)throw le(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let te,C,X,J,Q,A,E,H,ee,ie,re,me,pe,Se,je,he,ge,He,Ve,Re,et,We,mt,O;function Me(){te=new Jy(L),te.init(),We=new FS(L,te),C=new qy(L,te,e,We),X=new NS(L,te),C.reverseDepthBuffer&&d&&X.buffers.depth.setReversed(!0),J=new tM(L),Q=new xS,A=new OS(L,te,X,Q,C,We,J),E=new $y(x),H=new Zy(x),ee=new lv(L),mt=new Wy(L,ee),ie=new Qy(L,ee,J,mt),re=new iM(L,ie,ee,J),Ve=new nM(L,C,A),he=new Yy(Q),me=new vS(x,E,H,te,C,mt,he),pe=new XS(x,Q),Se=new MS,je=new AS(te),He=new Gy(x,E,H,X,re,f,l),ge=new DS(x,re,C),O=new qS(L,J,C,X),Re=new Xy(L,te,J),et=new eM(L,te,J),J.programs=me.programs,x.capabilities=C,x.extensions=te,x.properties=Q,x.renderLists=Se,x.shadowMap=ge,x.state=X,x.info=J}Me();const ne=new GS(x,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(B,k,!1))},this.getSize=function(R){return R.set(B,k)},this.setSize=function(R,W,K=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,k=W,t.width=Math.floor(R*z),t.height=Math.floor(W*z),K===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(B*z,k*z).floor()},this.setDrawingBufferSize=function(R,W,K){B=R,k=W,z=K,t.width=Math.floor(R*K),t.height=Math.floor(W*K),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(ue)},this.setViewport=function(R,W,K,j){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,W,K,j),X.viewport(D.copy(ue).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Le)},this.setScissor=function(R,W,K,j){R.isVector4?Le.set(R.x,R.y,R.z,R.w):Le.set(R,W,K,j),X.scissor(U.copy(Le).multiplyScalar(z).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(R){X.setScissorTest(ke=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){I=R},this.getClearColor=function(R){return R.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(R=!0,W=!0,K=!0){let j=0;if(R){let q=!1;if(P!==null){const de=P.texture.format;q=de===cf||de===lf||de===af}if(q){const de=P.texture.type,_e=de===pr||de===Es||de===Ea||de===Eo||de===rf||de===sf,be=He.getClearColor(),Pe=He.getClearAlpha(),Ye=be.r,Je=be.g,Ne=be.b;_e?(_[0]=Ye,_[1]=Je,_[2]=Ne,_[3]=Pe,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Ye,g[1]=Je,g[2]=Ne,g[3]=Pe,L.clearBufferiv(L.COLOR,0,g))}else j|=L.COLOR_BUFFER_BIT}W&&(j|=L.DEPTH_BUFFER_BIT),K&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Se.dispose(),je.dispose(),Q.dispose(),E.dispose(),H.dispose(),re.dispose(),mt.dispose(),O.dispose(),me.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Te),ne.removeEventListener("sessionend",Ze),Be.stop()};function ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=J.autoReset,W=ge.enabled,K=ge.autoUpdate,j=ge.needsUpdate,q=ge.type;Me(),J.autoReset=R,ge.enabled=W,ge.autoUpdate=K,ge.needsUpdate=j,ge.type=q}function Ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qe(R){const W=R.target;W.removeEventListener("dispose",qe),gt(W)}function gt(R){Ht(R),Q.remove(R)}function Ht(R){const W=Q.get(R).programs;W!==void 0&&(W.forEach(function(K){me.releaseProgram(K)}),R.isShaderMaterial&&me.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,K,j,q,de){W===null&&(W=Fe);const _e=q.isMesh&&q.matrixWorld.determinant()<0,be=ti(R,W,K,j,q);X.setMaterial(j,_e);let Pe=K.index,Ye=1;if(j.wireframe===!0){if(Pe=ie.getWireframeAttribute(K),Pe===void 0)return;Ye=2}const Je=K.drawRange,Ne=K.attributes.position;let Qe=Je.start*Ye,vt=(Je.start+Je.count)*Ye;de!==null&&(Qe=Math.max(Qe,de.start*Ye),vt=Math.min(vt,(de.start+de.count)*Ye)),Pe!==null?(Qe=Math.max(Qe,0),vt=Math.min(vt,Pe.count)):Ne!=null&&(Qe=Math.max(Qe,0),vt=Math.min(vt,Ne.count));const Mt=vt-Qe;if(Mt<0||Mt===1/0)return;mt.setup(q,j,be,K,Pe);let Kt,St=Re;if(Pe!==null&&(Kt=ee.get(Pe),St=et,St.setIndex(Kt)),q.isMesh)j.wireframe===!0?(X.setLineWidth(j.wireframeLinewidth*N()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(q.isLine){let ze=j.linewidth;ze===void 0&&(ze=1),X.setLineWidth(ze*N()),q.isLineSegments?St.setMode(L.LINES):q.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else q.isPoints?St.setMode(L.POINTS):q.isSprite&&St.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)St.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))St.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ze=q._multiDrawStarts,Zi=q._multiDrawCounts,Et=q._multiDrawCount,Ci=Pe?ee.get(Pe).bytesPerElement:1,Us=Q.get(j).currentProgram.getUniforms();for(let ni=0;ni<Et;ni++)Us.setValue(L,"_gl_DrawID",ni),St.render(ze[ni]/Ci,Zi[ni])}else if(q.isInstancedMesh)St.renderInstances(Qe,Mt,q.count);else if(K.isInstancedBufferGeometry){const ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Zi=Math.min(K.instanceCount,ze);St.renderInstances(Qe,Mt,Zi)}else St.render(Qe,Mt)};function Ae(R,W,K){R.transparent===!0&&R.side===ci&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,At(R,W,K),R.side=Wr,R.needsUpdate=!0,At(R,W,K),R.side=ci):At(R,W,K)}this.compile=function(R,W,K=null){K===null&&(K=R),p=je.get(K),p.init(W),v.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==K&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const j=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const de=q.material;if(de)if(Array.isArray(de))for(let _e=0;_e<de.length;_e++){const be=de[_e];Ae(be,K,q),j.add(be)}else Ae(de,K,q),j.add(de)}),v.pop(),p=null,j},this.compileAsync=function(R,W,K=null){const j=this.compile(R,W,K);return new Promise(q=>{function de(){if(j.forEach(function(_e){Q.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){q(R);return}setTimeout(de,10)}te.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ue=null;function tt(R){Ue&&Ue(R)}function Te(){Be.stop()}function Ze(){Be.start()}const Be=new bm;Be.setAnimationLoop(tt),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(R){Ue=R,ne.setAnimationLoop(R),R===null?Be.stop():Be.start()},ne.addEventListener("sessionstart",Te),ne.addEventListener("sessionend",Ze),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(W),W=ne.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,W,P),p=je.get(R,v.length),p.init(W),v.push(p),ve.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(ve),fe=this.localClippingEnabled,oe=he.init(this.clippingPlanes,fe),m=Se.get(R,M.length),m.init(),M.push(m),ne.enabled===!0&&ne.isPresenting===!0){const de=x.xr.getDepthSensingMesh();de!==null&&Ke(de,W,-1/0,x.sortObjects)}Ke(R,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,I),se=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,se&&He.addToRenderList(m,R),this.info.render.frame++,oe===!0&&he.beginShadows();const K=p.state.shadowsArray;ge.render(K,R,W),oe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){const de=W.cameras;if(q.length>0)for(let _e=0,be=de.length;_e<be;_e++){const Pe=de[_e];st(j,q,R,Pe)}se&&He.render(R);for(let _e=0,be=de.length;_e<be;_e++){const Pe=de[_e];Xt(m,R,Pe,Pe.viewport)}}else q.length>0&&st(j,q,R,W),se&&He.render(R),Xt(m,R,W);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(x,R,W),mt.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],oe===!0&&he.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ke(R,W,K,j){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){j&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);const _e=re.update(R),be=R.material;be.visible&&m.push(R,_e,be,K,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){const _e=re.update(R),be=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Oe.copy(_e.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(be)){const Pe=_e.groups;for(let Ye=0,Je=Pe.length;Ye<Je;Ye++){const Ne=Pe[Ye],Qe=be[Ne.materialIndex];Qe&&Qe.visible&&m.push(R,_e,Qe,K,Oe.z,Ne)}}else be.visible&&m.push(R,_e,be,K,Oe.z,null)}}const de=R.children;for(let _e=0,be=de.length;_e<be;_e++)Ke(de[_e],W,K,j)}function Xt(R,W,K,j){const q=R.opaque,de=R.transmissive,_e=R.transparent;p.setupLightsView(K),oe===!0&&he.setGlobalState(x.clippingPlanes,K),j&&X.viewport(D.copy(j)),q.length>0&&Pt(q,W,K),de.length>0&&Pt(de,W,K),_e.length>0&&Pt(_e,W,K),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function st(R,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new bs(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Fa:pr,minFilter:fs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const de=p.state.transmissionRenderTarget[j.id],_e=j.viewport||D;de.setSize(_e.z,_e.w);const be=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(G),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),se&&He.render(K);const Pe=x.toneMapping;x.toneMapping=Fr;const Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),oe===!0&&he.setGlobalState(x.clippingPlanes,j),Pt(R,K,j),A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de),te.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ne=0,Qe=W.length;Ne<Qe;Ne++){const vt=W[Ne],Mt=vt.object,Kt=vt.geometry,St=vt.material,ze=vt.group;if(St.side===ci&&Mt.layers.test(j.layers)){const Zi=St.side;St.side=Wn,St.needsUpdate=!0,en(Mt,K,j,Kt,St,ze),St.side=Zi,St.needsUpdate=!0,Je=!0}}Je===!0&&(A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de))}x.setRenderTarget(be),x.setClearColor(G,$),Ye!==void 0&&(j.viewport=Ye),x.toneMapping=Pe}function Pt(R,W,K){const j=W.isScene===!0?W.overrideMaterial:null;for(let q=0,de=R.length;q<de;q++){const _e=R[q],be=_e.object,Pe=_e.geometry,Ye=j===null?_e.material:j,Je=_e.group;be.layers.test(K.layers)&&en(be,W,K,Pe,Ye,Je)}}function en(R,W,K,j,q,de){R.onBeforeRender(x,W,K,j,q,de),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(x,W,K,j,R,de),q.transparent===!0&&q.side===ci&&q.forceSinglePass===!1?(q.side=Wn,q.needsUpdate=!0,x.renderBufferDirect(K,W,j,q,R,de),q.side=Wr,q.needsUpdate=!0,x.renderBufferDirect(K,W,j,q,R,de),q.side=ci):x.renderBufferDirect(K,W,j,q,R,de),R.onAfterRender(x,W,K,j,q,de)}function At(R,W,K){W.isScene!==!0&&(W=Fe);const j=Q.get(R),q=p.state.lights,de=p.state.shadowsArray,_e=q.state.version,be=me.getParameters(R,q.state,de,W,K),Pe=me.getProgramCacheKey(be);let Ye=j.programs;j.environment=R.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(R.isMeshStandardMaterial?H:E).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",qe),Ye=new Map,j.programs=Ye);let Je=Ye.get(Pe);if(Je!==void 0){if(j.currentProgram===Je&&j.lightsStateVersion===_e)return yt(R,be),Je}else be.uniforms=me.getUniforms(R),R.onBeforeCompile(be,x),Je=me.acquireProgram(be,Pe),Ye.set(Pe,Je),j.uniforms=be.uniforms;const Ne=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=he.uniform),yt(R,be),j.needsLights=Dn(R),j.lightsStateVersion=_e,j.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.lightProbe.value=q.state.probe,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.directionalShadowMap.value=q.state.directionalShadowMap,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotShadowMap.value=q.state.spotShadowMap,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMap.value=q.state.pointShadowMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=Je,j.uniformsList=null,Je}function Ct(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Nl.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function yt(R,W){const K=Q.get(R);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function ti(R,W,K,j,q){W.isScene!==!0&&(W=Fe),A.resetTextureUnits();const de=W.fog,_e=j.isMeshStandardMaterial?W.environment:null,be=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Do,Pe=(j.isMeshStandardMaterial?H:E).get(j.envMap||_e),Ye=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ne=!!K.morphAttributes.position,Qe=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color;let Mt=Fr;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Mt=x.toneMapping);const Kt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=Kt!==void 0?Kt.length:0,ze=Q.get(j),Zi=p.state.lights;if(oe===!0&&(fe===!0||R!==y)){const gi=R===y&&j.id===S;he.setState(j,R,gi)}let Et=!1;j.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Zi.state.version||ze.outputColorSpace!==be||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Pe||j.fog===!0&&ze.fog!==de||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==he.numPlanes||ze.numIntersection!==he.numIntersection)||ze.vertexAlphas!==Ye||ze.vertexTangents!==Je||ze.morphTargets!==Ne||ze.morphNormals!==Qe||ze.morphColors!==vt||ze.toneMapping!==Mt||ze.morphTargetsCount!==St)&&(Et=!0):(Et=!0,ze.__version=j.version);let Ci=ze.currentProgram;Et===!0&&(Ci=At(j,W,q));let Us=!1,ni=!1,Oo=!1;const It=Ci.getUniforms(),Fi=ze.uniforms;if(X.useProgram(Ci.program)&&(Us=!0,ni=!0,Oo=!0),j.id!==S&&(S=j.id,ni=!0),Us||y!==R){X.buffers.depth.getReversed()?(ce.copy(R.projectionMatrix),Fg(ce),Bg(ce),It.setValue(L,"projectionMatrix",ce)):It.setValue(L,"projectionMatrix",R.projectionMatrix),It.setValue(L,"viewMatrix",R.matrixWorldInverse);const vr=It.map.cameraPosition;vr!==void 0&&vr.setValue(L,De.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&It.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,ni=!0,Oo=!0)}if(q.isSkinnedMesh){It.setOptional(L,q,"bindMatrix"),It.setOptional(L,q,"bindMatrixInverse");const gi=q.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),It.setValue(L,"boneTexture",gi.boneTexture,A))}q.isBatchedMesh&&(It.setOptional(L,q,"batchingTexture"),It.setValue(L,"batchingTexture",q._matricesTexture,A),It.setOptional(L,q,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",q._indirectTexture,A),It.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",q._colorsTexture,A));const Fo=K.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0)&&Ve.update(q,K,Ci),(ni||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,It.setValue(L,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Fi.envMap.value=Pe,Fi.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Fi.envMapIntensity.value=W.environmentIntensity),ni&&(It.setValue(L,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&Dt(Fi,Oo),de&&j.fog===!0&&pe.refreshFogUniforms(Fi,de),pe.refreshMaterialUniforms(Fi,j,z,k,p.state.transmissionRenderTarget[R.id]),Nl.upload(L,Ct(ze),Fi,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Nl.upload(L,Ct(ze),Fi,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&It.setValue(L,"center",q.center),It.setValue(L,"modelViewMatrix",q.modelViewMatrix),It.setValue(L,"normalMatrix",q.normalMatrix),It.setValue(L,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const gi=j.uniformsGroups;for(let vr=0,xr=gi.length;vr<xr;vr++){const jf=gi[vr];O.update(jf,Ci),O.bind(jf,Ci)}}return Ci}function Dt(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Dn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,W,K){Q.get(R.texture).__webglTexture=W,Q.get(R.depthTexture).__webglTexture=K;const j=Q.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const K=Q.get(R);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,K=0){P=R,b=W,T=K;let j=!0,q=null,de=!1,_e=!1;if(R){const Pe=Q.get(R);if(Pe.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Pe.__webglFramebuffer===void 0)A.setupRenderTarget(R);else if(Pe.__hasExternalTextures)A.rebindTextures(R,Q.get(R.texture).__webglTexture,Q.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ne=R.depthTexture;if(Pe.__boundDepthTexture!==Ne){if(Ne!==null&&Q.has(Ne)&&(R.width!==Ne.image.width||R.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(R)}}const Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(_e=!0);const Je=Q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?q=Je[W][K]:q=Je[W],de=!0):R.samples>0&&A.useMultisampledRTT(R)===!1?q=Q.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[K]:q=Je,D.copy(R.viewport),U.copy(R.scissor),V=R.scissorTest}else D.copy(ue).multiplyScalar(z).floor(),U.copy(Le).multiplyScalar(z).floor(),V=ke;if(X.bindFramebuffer(L.FRAMEBUFFER,q)&&j&&X.drawBuffers(R,q),X.viewport(D),X.scissor(U),X.setScissorTest(V),de){const Pe=Q.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,K)}else if(_e){const Pe=Q.get(R.texture),Ye=W||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.__webglTexture,K||0,Ye)}S=-1},this.readRenderTargetPixels=function(R,W,K,j,q,de,_e){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){X.bindFramebuffer(L.FRAMEBUFFER,be);try{const Pe=R.texture,Ye=Pe.format,Je=Pe.type;if(!C.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-j&&K>=0&&K<=R.height-q&&L.readPixels(W,K,j,q,We.convert(Ye),We.convert(Je),de)}finally{const Pe=P!==null?Q.get(P).__webglFramebuffer:null;X.bindFramebuffer(L.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(R,W,K,j,q,de,_e){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){const Pe=R.texture,Ye=Pe.format,Je=Pe.type;if(!C.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-j&&K>=0&&K<=R.height-q){X.bindFramebuffer(L.FRAMEBUFFER,be);const Ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),L.readPixels(W,K,j,q,We.convert(Ye),We.convert(Je),0);const Qe=P!==null?Q.get(P).__webglFramebuffer:null;X.bindFramebuffer(L.FRAMEBUFFER,Qe);const vt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Og(L,vt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(Ne),L.deleteSync(vt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,K=0){R.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-K),q=Math.floor(R.image.width*j),de=Math.floor(R.image.height*j),_e=W!==null?W.x:0,be=W!==null?W.y:0;A.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,_e,be,q,de),X.unbindTexture()},this.copyTextureToTexture=function(R,W,K=null,j=null,q=0){R.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],W=arguments[2],q=arguments[3]||0,K=null);let de,_e,be,Pe,Ye,Je,Ne,Qe,vt;const Mt=R.isCompressedTexture?R.mipmaps[q]:R.image;K!==null?(de=K.max.x-K.min.x,_e=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,Ye=K.min.y,Je=K.isBox3?K.min.z:0):(de=Mt.width,_e=Mt.height,be=Mt.depth||1,Pe=0,Ye=0,Je=0),j!==null?(Ne=j.x,Qe=j.y,vt=j.z):(Ne=0,Qe=0,vt=0);const Kt=We.convert(W.format),St=We.convert(W.type);let ze;W.isData3DTexture?(A.setTexture3D(W,0),ze=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(A.setTexture2DArray(W,0),ze=L.TEXTURE_2D_ARRAY):(A.setTexture2D(W,0),ze=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const Zi=L.getParameter(L.UNPACK_ROW_LENGTH),Et=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ci=L.getParameter(L.UNPACK_SKIP_PIXELS),Us=L.getParameter(L.UNPACK_SKIP_ROWS),ni=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Je);const Oo=R.isDataArrayTexture||R.isData3DTexture,It=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Fi=Q.get(R),Fo=Q.get(W),gi=Q.get(Fi.__renderTarget),vr=Q.get(Fo.__renderTarget);X.bindFramebuffer(L.READ_FRAMEBUFFER,gi.__webglFramebuffer),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let xr=0;xr<be;xr++)Oo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Q.get(R).__webglTexture,q,Je+xr),R.isDepthTexture?(It&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Q.get(W).__webglTexture,q,vt+xr),L.blitFramebuffer(Pe,Ye,de,_e,Ne,Qe,de,_e,L.DEPTH_BUFFER_BIT,L.NEAREST)):It?L.copyTexSubImage3D(ze,q,Ne,Qe,vt+xr,Pe,Ye,de,_e):L.copyTexSubImage2D(ze,q,Ne,Qe,vt+xr,Pe,Ye,de,_e);X.bindFramebuffer(L.READ_FRAMEBUFFER,null),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else It?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(ze,q,Ne,Qe,vt,de,_e,be,Kt,St,Mt.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,q,Ne,Qe,vt,de,_e,be,Kt,Mt.data):L.texSubImage3D(ze,q,Ne,Qe,vt,de,_e,be,Kt,St,Mt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,Ne,Qe,de,_e,Kt,St,Mt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,Ne,Qe,Mt.width,Mt.height,Kt,Mt.data):L.texSubImage2D(L.TEXTURE_2D,q,Ne,Qe,de,_e,Kt,St,Mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ci),L.pixelStorei(L.UNPACK_SKIP_ROWS,Us),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ni),q===0&&W.generateMipmaps&&L.generateMipmap(ze),X.unbindTexture()},this.copyTextureToTexture3D=function(R,W,K=null,j=null,q=0){return R.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,R=arguments[2],W=arguments[3],q=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,K,j,q)},this.initRenderTarget=function(R){Q.get(R).__webglFramebuffer===void 0&&A.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),X.unbindTexture()},this.resetState=function(){b=0,T=0,P=null,X.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}class pf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new pf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _c extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class YS extends Rn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=di,u=di,h,d){super(null,o,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $d extends Kn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const js=new xt,Kd=new xt,al=[],jd=new gr,$S=new xt,Go=new $e,Wo=new Is;class Yl extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $d(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$S)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),jd.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(jd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Wo.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,js),Kd.multiplyMatrices(n,js),Go.matrixWorld=Kd,Go.raycast(e,al);for(let o=0,a=al.length;o<a;o++){const l=al[o];l.instanceId=s,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $d(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new YS(new Float32Array(i*this.count),i,this.count,of,Gi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mf extends Kr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $l=new F,Kl=new F,Zd=new xt,Xo=new pc,ll=new Is,iu=new F,Jd=new F;class Lm extends Qt{constructor(e=new $t,t=new mf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)$l.fromBufferAttribute(t,i-1),Kl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$l.distanceTo(Kl);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(i),ll.radius+=s,e.ray.intersectsSphere(ll)===!1)return;Zd.copy(i).invert(),Xo.copy(e.ray).applyMatrix4(Zd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=u.getX(g),M=u.getX(g+1),v=cl(this,e,Xo,l,p,M);v&&t.push(v)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(f),p=cl(this,e,Xo,l,g,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=cl(this,e,Xo,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=cl(this,e,Xo,l,_-1,f);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cl(r,e,t,n,i,s){const o=r.geometry.attributes.position;if($l.fromBufferAttribute(o,i),Kl.fromBufferAttribute(o,s),t.distanceSqToSegment($l,Kl,iu,Jd)>n)return;iu.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(iu);if(!(l<e.near||l>e.far))return{distance:l,point:Jd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class _f extends Kr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Qd=new xt,gh=new pc,ul=new Is,hl=new F;class vh extends Qt{constructor(e=new $t,t=new _f){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;Qd.copy(i).invert(),gh.copy(e.ray).applyMatrix4(Qd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);hl.fromBufferAttribute(h,m),ep(hl,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)hl.fromBufferAttribute(h,_),ep(hl,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ep(r,e,t,n,i,s,o){const a=gh.distanceSqToPoint(r);if(a<t){const l=new F;gh.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gc extends Rn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ye:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new F,i=[],s=[],o=[],a=new F,l=new xt;for(let f=0;f<=e;f++){const _=f/e;i[f]=this.getTangentAt(_,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(yn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(yn(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class gf extends ji{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class KS extends gf{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vf(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const fl=new F,ru=new vf,su=new vf,ou=new vf;class jS extends ji{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(fl.subVectors(i[0],i[1]).add(i[0]),c=fl);const h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(fl.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=fl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),ru.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,g,m),su.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,g,m),ou.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),su.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ou.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ru.calc(l),su.calc(l),ou.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function tp(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function ZS(r,e){const t=1-r;return t*t*e}function JS(r,e){return 2*(1-r)*r*e}function QS(r,e){return r*r*e}function aa(r,e,t,n){return ZS(r,e)+JS(r,t)+QS(r,n)}function e1(r,e){const t=1-r;return t*t*t*e}function t1(r,e){const t=1-r;return 3*t*t*r*e}function n1(r,e){return 3*(1-r)*r*r*e}function i1(r,e){return r*r*r*e}function la(r,e,t,n,i){return e1(r,e)+t1(r,t)+n1(r,n)+i1(r,i)}class Dm extends ji{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(la(e,i.x,s.x,o.x,a.x),la(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class r1 extends ji{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(la(e,i.x,s.x,o.x,a.x),la(e,i.y,s.y,o.y,a.y),la(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Im extends ji{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class s1 extends ji{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nm extends ji{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(aa(e,i.x,s.x,o.x),aa(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Um extends ji{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(aa(e,i.x,s.x,o.x),aa(e,i.y,s.y,o.y),aa(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Om extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(tp(a,l.x,c.x,u.x,h.x),tp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ye().fromArray(i))}return this}}var xh=Object.freeze({__proto__:null,ArcCurve:KS,CatmullRomCurve3:jS,CubicBezierCurve:Dm,CubicBezierCurve3:r1,EllipseCurve:gf,LineCurve:Im,LineCurve3:s1,QuadraticBezierCurve:Nm,QuadraticBezierCurve3:Um,SplineCurve:Om});class o1 extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new xh[i.type]().fromJSON(i))}return this}}class yh extends o1{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Im(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Nm(this.currentPoint.clone(),new ye(e,t),new ye(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new Dm(this.currentPoint.clone(),new ye(e,t),new ye(n,i),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Om(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){const c=new gf(e,t,n,i,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xf extends $t{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=yn(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new F,d=new ye,f=new F,_=new F,g=new F;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let M=0;M<=t;M++){const v=n+M*u*i,x=Math.sin(v),w=Math.cos(v);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);const T=l[3*b+0]*x,P=l[3*b+1],S=l[3*b+0]*w;c.push(T,P,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){const x=v+M*e.length,w=x,b=x+e.length,T=x+e.length+1,P=x+1;s.push(w,b,P),s.push(T,P,b)}this.setIndex(s),this.setAttribute("position",new wt(o,3)),this.setAttribute("uv",new wt(a,2)),this.setAttribute("normal",new wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xf(e.points,e.segments,e.phiStart,e.phiLength)}}class yf extends xf{constructor(e=1,t=1,n=4,i=8){const s=new yh;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new yf(e.radius,e.length,e.capSegments,e.radialSegments)}}class vc extends $t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new F,u=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nn extends $t{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function M(){const x=new F,w=new F;let b=0;const T=(t-e)/n;for(let P=0;P<=s;P++){const S=[],y=P/s,D=y*(t-e)+e;for(let U=0;U<=i;U++){const V=U/i,G=V*l+a,$=Math.sin(G),B=Math.cos(G);w.x=D*$,w.y=-y*n+m,w.z=D*B,h.push(w.x,w.y,w.z),x.set($,T,B).normalize(),d.push(x.x,x.y,x.z),f.push(V,1-y),S.push(_++)}g.push(S)}for(let P=0;P<i;P++)for(let S=0;S<s;S++){const y=g[S][P],D=g[S+1][P],U=g[S+1][P+1],V=g[S][P+1];(e>0||S!==0)&&(u.push(y,D,V),b+=3),(t>0||S!==s-1)&&(u.push(D,U,V),b+=3)}c.addGroup(p,b,0),p+=b}function v(x){const w=_,b=new ye,T=new F;let P=0;const S=x===!0?e:t,y=x===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),_++;const D=_;for(let U=0;U<=i;U++){const G=U/i*l+a,$=Math.cos(G),B=Math.sin(G);T.x=S*B,T.y=m*y,T.z=S*$,h.push(T.x,T.y,T.z),d.push(0,y,0),b.x=$*.5+.5,b.y=B*.5*y+.5,f.push(b.x,b.y),_++}for(let U=0;U<i;U++){const V=w+U,G=D+U;x===!0?u.push(G,G+1,V):u.push(G+1,G,V),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jl extends nn{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new jl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fm extends yh{constructor(e){super(e),this.uuid=No(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new yh().fromJSON(i))}return this}}const a1={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Bm(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,d,f;if(n&&(s=f1(r,e,s,t)),r.length>80*t){a=c=r[0],l=u=r[1];for(let _=t;_<i;_+=t)h=r[_],d=r[_+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return ba(s,o,t,a,l,f,0),o}};function Bm(r,e,t,n,i){let s,o;if(i===E1(r,e,t,n)>0)for(s=e;s<t;s+=n)o=np(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=np(s,r[s],r[s+1],o);return o&&xc(o,o.next)&&(wa(o),o=o.next),o}function ws(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(xc(t,t.next)||kt(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(r,e,t,n,i,s,o){if(!r)return;!o&&s&&g1(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?c1(r,n,i,s):l1(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),wa(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=u1(ws(r),e,t),ba(r,e,t,n,i,s,2)):o===2&&h1(r,e,t,n,i,s):ba(ws(r),e,t,n,i,s,1);break}}}function l1(r){const e=r.prev,t=r,n=r.next;if(kt(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=f&&ro(i,a,s,l,o,c,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function c1(r,e,t,n){const i=r.prev,s=r,o=r.next;if(kt(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,_=u<h?u<d?u:d:h<d?h:d,g=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=Mh(f,_,e,t,n),M=Mh(g,m,e,t,n);let v=r.prevZ,x=r.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=f&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&ro(a,u,l,h,c,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&ro(a,u,l,h,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&ro(a,u,l,h,c,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&ro(a,u,l,h,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function u1(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!xc(i,s)&&zm(i,n,n.next,s)&&Ta(i,s)&&Ta(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),wa(n),wa(n.next),n=r=s),n=n.next}while(n!==r);return ws(n)}function h1(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y1(o,a)){let l=km(o,a);o=ws(o,o.next),l=ws(l,l.next),ba(o,e,t,n,i,s,0),ba(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function f1(r,e,t,n){const i=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Bm(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(x1(c));for(i.sort(d1),s=0;s<i.length;s++)t=p1(i[s],t);return t}function d1(r,e){return r.x-e.x}function p1(r,e){const t=m1(r,e);if(!t)return e;const n=km(t,r);return ws(n,n.next),ws(t,t.next)}function m1(r,e){let t=e,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,h;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&ro(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Ta(t,r)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&_1(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function _1(r,e){return kt(r.prev,r,e.prev)<0&&kt(e.next,r,r.next)<0}function g1(r,e,t,n){let i=r;do i.z===0&&(i.z=Mh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,v1(i)}function v1(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function Mh(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function x1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ro(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function y1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!M1(r,e)&&(Ta(r,e)&&Ta(e,r)&&S1(r,e)&&(kt(r.prev,r,e.prev)||kt(r,e.prev,e))||xc(r,e)&&kt(r.prev,r,r.next)>0&&kt(e.prev,e,e.next)>0)}function kt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function xc(r,e){return r.x===e.x&&r.y===e.y}function zm(r,e,t,n){const i=pl(kt(r,e,t)),s=pl(kt(r,e,n)),o=pl(kt(t,n,r)),a=pl(kt(t,n,e));return!!(i!==s&&o!==a||i===0&&dl(r,t,e)||s===0&&dl(r,n,e)||o===0&&dl(t,r,n)||a===0&&dl(t,e,n))}function dl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function pl(r){return r>0?1:r<0?-1:0}function M1(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&zm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ta(r,e){return kt(r.prev,r,r.next)<0?kt(r,e,r.next)>=0&&kt(r,r.prev,e)>=0:kt(r,e,r.prev)<0||kt(r,r.next,e)<0}function S1(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function km(r,e){const t=new Sh(r.i,r.x,r.y),n=new Sh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function np(r,e,t,n){const i=new Sh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Sh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function E1(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class ca{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return ca.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];ip(e),rp(n,e);let o=e.length;t.forEach(ip);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,rp(n,t[l]);const a=a1.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ip(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function rp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Mf extends $t{constructor(e=new Fm([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new wt(i,3)),this.setAttribute("uv",new wt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:b1;let v,x=!1,w,b,T,P;p&&(v=p.getSpacedPoints(u),x=!0,d=!1,w=p.computeFrenetFrames(u,!1),b=new F,T=new F,P=new F),d||(m=0,f=0,_=0,g=0);const S=a.extractPoints(c);let y=S.shape;const D=S.holes;if(!ca.isClockWise(y)){y=y.reverse();for(let se=0,N=D.length;se<N;se++){const L=D[se];ca.isClockWise(L)&&(D[se]=L.reverse())}}const V=ca.triangulateShape(y,D),G=y;for(let se=0,N=D.length;se<N;se++){const L=D[se];y=y.concat(L)}function $(se,N,L){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(N,L)}const B=y.length,k=V.length;function z(se,N,L){let le,te,C;const X=se.x-N.x,J=se.y-N.y,Q=L.x-se.x,A=L.y-se.y,E=X*X+J*J,H=X*A-J*Q;if(Math.abs(H)>Number.EPSILON){const ee=Math.sqrt(E),ie=Math.sqrt(Q*Q+A*A),re=N.x-J/ee,me=N.y+X/ee,pe=L.x-A/ie,Se=L.y+Q/ie,je=((pe-re)*A-(Se-me)*Q)/(X*A-J*Q);le=re+X*je-se.x,te=me+J*je-se.y;const he=le*le+te*te;if(he<=2)return new ye(le,te);C=Math.sqrt(he/2)}else{let ee=!1;X>Number.EPSILON?Q>Number.EPSILON&&(ee=!0):X<-Number.EPSILON?Q<-Number.EPSILON&&(ee=!0):Math.sign(J)===Math.sign(A)&&(ee=!0),ee?(le=-J,te=X,C=Math.sqrt(E)):(le=X,te=J,C=Math.sqrt(E/2))}return new ye(le/C,te/C)}const Y=[];for(let se=0,N=G.length,L=N-1,le=se+1;se<N;se++,L++,le++)L===N&&(L=0),le===N&&(le=0),Y[se]=z(G[se],G[L],G[le]);const I=[];let ue,Le=Y.concat();for(let se=0,N=D.length;se<N;se++){const L=D[se];ue=[];for(let le=0,te=L.length,C=te-1,X=le+1;le<te;le++,C++,X++)C===te&&(C=0),X===te&&(X=0),ue[le]=z(L[le],L[C],L[X]);I.push(ue),Le=Le.concat(ue)}for(let se=0;se<m;se++){const N=se/m,L=f*Math.cos(N*Math.PI/2),le=_*Math.sin(N*Math.PI/2)+g;for(let te=0,C=G.length;te<C;te++){const X=$(G[te],Y[te],le);ce(X.x,X.y,-L)}for(let te=0,C=D.length;te<C;te++){const X=D[te];ue=I[te];for(let J=0,Q=X.length;J<Q;J++){const A=$(X[J],ue[J],le);ce(A.x,A.y,-L)}}}const ke=_+g;for(let se=0;se<B;se++){const N=d?$(y[se],Le[se],ke):y[se];x?(T.copy(w.normals[0]).multiplyScalar(N.x),b.copy(w.binormals[0]).multiplyScalar(N.y),P.copy(v[0]).add(T).add(b),ce(P.x,P.y,P.z)):ce(N.x,N.y,0)}for(let se=1;se<=u;se++)for(let N=0;N<B;N++){const L=d?$(y[N],Le[N],ke):y[N];x?(T.copy(w.normals[se]).multiplyScalar(L.x),b.copy(w.binormals[se]).multiplyScalar(L.y),P.copy(v[se]).add(T).add(b),ce(P.x,P.y,P.z)):ce(L.x,L.y,h/u*se)}for(let se=m-1;se>=0;se--){const N=se/m,L=f*Math.cos(N*Math.PI/2),le=_*Math.sin(N*Math.PI/2)+g;for(let te=0,C=G.length;te<C;te++){const X=$(G[te],Y[te],le);ce(X.x,X.y,h+L)}for(let te=0,C=D.length;te<C;te++){const X=D[te];ue=I[te];for(let J=0,Q=X.length;J<Q;J++){const A=$(X[J],ue[J],le);x?ce(A.x,A.y+v[u-1].y,v[u-1].x+L):ce(A.x,A.y,h+L)}}}Z(),oe();function Z(){const se=i.length/3;if(d){let N=0,L=B*N;for(let le=0;le<k;le++){const te=V[le];ve(te[2]+L,te[1]+L,te[0]+L)}N=u+m*2,L=B*N;for(let le=0;le<k;le++){const te=V[le];ve(te[0]+L,te[1]+L,te[2]+L)}}else{for(let N=0;N<k;N++){const L=V[N];ve(L[2],L[1],L[0])}for(let N=0;N<k;N++){const L=V[N];ve(L[0]+B*u,L[1]+B*u,L[2]+B*u)}}n.addGroup(se,i.length/3-se,0)}function oe(){const se=i.length/3;let N=0;fe(G,N),N+=G.length;for(let L=0,le=D.length;L<le;L++){const te=D[L];fe(te,N),N+=te.length}n.addGroup(se,i.length/3-se,1)}function fe(se,N){let L=se.length;for(;--L>=0;){const le=L;let te=L-1;te<0&&(te=se.length-1);for(let C=0,X=u+m*2;C<X;C++){const J=B*C,Q=B*(C+1),A=N+le+J,E=N+te+J,H=N+te+Q,ee=N+le+Q;De(A,E,H,ee)}}}function ce(se,N,L){l.push(se),l.push(N),l.push(L)}function ve(se,N,L){Oe(se),Oe(N),Oe(L);const le=i.length/3,te=M.generateTopUV(n,i,le-3,le-2,le-1);Fe(te[0]),Fe(te[1]),Fe(te[2])}function De(se,N,L,le){Oe(se),Oe(N),Oe(le),Oe(N),Oe(L),Oe(le);const te=i.length/3,C=M.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Fe(C[0]),Fe(C[1]),Fe(C[3]),Fe(C[1]),Fe(C[2]),Fe(C[3])}function Oe(se){i.push(l[se*3+0]),i.push(l[se*3+1]),i.push(l[se*3+2])}function Fe(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return T1(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new xh[i.type]().fromJSON(i)),new Mf(n,e.options)}}const b1={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ye(s,o),new ye(a,l),new ye(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],_=e[i*3+2],g=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-h),new ye(d,1-_),new ye(g,1-p)]:[new ye(a,1-l),new ye(u,1-h),new ye(f,1-_),new ye(m,1-p)]}};function T1(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Sf extends $t{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new F,_=new ye;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const M=p+m,v=M,x=M+n+1,w=M+n+2,b=M+1;a.push(v,x,b),a.push(x,w,b)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qi extends $t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new F,d=new F,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const b=w/t;h.x=-e*Math.cos(i+b*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+b*s)*Math.sin(o+v*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(b+x,1-v),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const v=u[p][M+1],x=u[p][M],w=u[p+1][M],b=u[p+1][M+1];(p!==0||o>0)&&f.push(v,x,b),(p!==n-1||l<Math.PI)&&f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ef extends $t{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new F,h=new F,d=new F;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const g=_/i*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const g=(i+1)*f+_-1,m=(i+1)*(f-1)+_-1,p=(i+1)*(f-1)+_,M=(i+1)*f+_;o.push(g,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class w1 extends Kr{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new ht(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Xe extends Kr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dm,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bf extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Vm extends bf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const au=new xt,sp=new F,op=new F;class Hm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hf,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(op),t.updateMatrixWorld(),au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ap=new xt,qo=new F,lu=new F;class A1 extends Hm{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(qo),lu.copy(n.position),lu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lu),n.updateMatrixWorld(),i.makeTranslation(-qo.x,-qo.y,-qo.z),ap.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap)}}class C1 extends bf{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new A1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class R1 extends Hm{constructor(){super(new Tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eh extends bf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new R1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Tf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=lp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function lp(){return performance.now()}const cp=new xt;class Gm{constructor(e,t,n=0,i=1/0){this.ray=new pc(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new uf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(up),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)bh(e[i],this,n,t);return n.sort(up),n}}function up(r,e){return r.distance-e.distance}function bh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)bh(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ef}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ef);function rr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Wm(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},wo={duration:.5,overwrite:!1,delay:0},wf,Pn,Ot,Ei=1e8,Lt=1/Ei,Th=Math.PI*2,P1=Th/4,L1=0,Xm=Math.sqrt,D1=Math.cos,I1=Math.sin,pn=function(e){return typeof e=="string"},Wt=function(e){return typeof e=="function"},mr=function(e){return typeof e=="number"},Af=function(e){return typeof e>"u"},Ki=function(e){return typeof e=="object"},jn=function(e){return e!==!1},Cf=function(){return typeof window<"u"},ml=function(e){return Wt(e)||pn(e)},qm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ln=Array.isArray,wh=/(?:-?\.?\d|\.)+/gi,Ym=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,so=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,cu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,$m=/[+-]=-?[.\d]+/,Km=/[^,'"\[\]\s]+/gi,N1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,zt,Bi,Ah,Rf,_i={},Zl={},jm,Zm=function(e){return(Zl=As(e,_i))&&ei},Pf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Aa=function(e,t){return!t&&console.warn(e)},Jm=function(e,t){return e&&(_i[e]=t)&&Zl&&(Zl[e]=t)||_i},Ca=function(){return 0},U1={suppressEvents:!0,isStart:!0,kill:!1},Ul={suppressEvents:!0,kill:!1},O1={suppressEvents:!0},Lf={},zr=[],Ch={},Qm,li={},uu={},hp=30,Ol=[],Df="",If=function(e){var t=e[0],n,i;if(Ki(t)||Wt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Ol.length;i--&&!Ol[i].targetTest(t););n=Ol[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new E0(e[i],n)))||e.splice(i,1);return e},_s=function(e){return e._gsap||If(bi(e))[0]._gsap},e0=function(e,t,n){return(n=e[t])&&Wt(n)?e[t]():Af(n)&&e.getAttribute&&e.getAttribute(t)||n},Zn=function(e,t){return(e=e.split(",")).forEach(t)||e},qt=function(e){return Math.round(e*1e5)/1e5||0},hn=function(e){return Math.round(e*1e7)/1e7||0},ho=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},F1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Jl=function(){var e=zr.length,t=zr.slice(0),n,i;for(Ch={},zr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},t0=function(e,t,n,i){zr.length&&!Pn&&Jl(),e.render(t,n,Pn&&t<0&&(e._initted||e._startAt)),zr.length&&!Pn&&Jl()},n0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Km).length<2?t:pn(e)?e.trim():e},i0=function(e){return e},Ai=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},B1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},As=function(e,t){for(var n in t)e[n]=t[n];return e},fp=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Ki(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ql=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ua=function(e){var t=e.parent||zt,n=e.keyframes?B1(Ln(e.keyframes)):Ai;if(jn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},z1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},r0=function(e,t,n,i,s){var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},yc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},qr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},gs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},k1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Rh=function(e,t,n,i){return e._startAt&&(Pn?e._startAt.revert(Ul):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},V1=function r(e){return!e||e._ts&&r(e.parent)},dp=function(e){return e._repeat?Ao(e._tTime,e=e.duration()+e._rDelay)*e:0},Ao=function(e,t){var n=Math.floor(e/=t);return e&&n===e?n-1:n},ec=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Mc=function(e){return e._end=hn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Lt)||0))},Sc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=hn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Mc(e),n._dirty||gs(n,e)),e},s0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ec(e.rawTime(),t),(!t._dur||Ba(0,t.totalDuration(),n)-t._tTime>Lt)&&t.render(n,!0)),gs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Lt}},Vi=function(e,t,n,i){return t.parent&&qr(t),t._start=hn((mr(n)?n:n||e!==zt?xi(e,n,t):e._time)+t._delay),t._end=hn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),r0(e,t,"_first","_last",e._sort?"_start":0),Ph(t)||(e._recent=t),i||s0(e,t),e._ts<0&&Sc(e,e._tTime),e},o0=function(e,t){return(_i.ScrollTrigger||Pf("scrollTrigger",t))&&_i.ScrollTrigger.create(t,e)},a0=function(e,t,n,i,s){if(Uf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Pn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Qm!==ui.frame)return zr.push(e),e._lazy=[s,i],1},H1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Ph=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},G1=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&H1(e)&&!(!e._initted&&Ph(e))||(e._ts<0||e._dp._ts<0)&&!Ph(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=Ba(0,e._tDur,t),u=Ao(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ao(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Pn||i||e._zTime===Lt||!t&&e._zTime){if(!e._initted&&a0(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Lt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Rh(e,t,n,!0),e._onUpdate&&!n&&fi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&fi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&qr(e,1),!n&&!Pn&&(fi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},W1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Co=function(e,t,n,i){var s=e._repeat,o=hn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:hn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Sc(e,e._tTime=e._tDur*a),e.parent&&Mc(e),n||gs(e.parent,e),e},pp=function(e){return e instanceof kn?gs(e):Co(e,e._dur)},X1={_start:0,endTime:Ca,totalDuration:Ca},xi=function r(e,t,n){var i=e.labels,s=e._recent||X1,o=e.duration()>=Ei?s.endTime(!1):e._dur,a,l,c;return pn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Ln(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},ha=function(e,t,n){var i=mr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=jn(l.vars.inherit)&&l.parent;o.immediateRender=jn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Jt(t[0],o,t[s+1])},jr=function(e,t){return e||e===0?t(e):t},Ba=function(e,t,n){return n<e?e:n>t?t:n},Cn=function(e,t){return!pn(e)||!(t=N1.exec(e))?"":t[1]},q1=function(e,t,n){return jr(n,function(i){return Ba(e,t,i)})},Lh=[].slice,l0=function(e,t){return e&&Ki(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ki(e[0]))&&!e.nodeType&&e!==Bi},Y1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return pn(i)&&!t||l0(i,1)?(s=n).push.apply(s,bi(i)):n.push(i)})||n},bi=function(e,t,n){return Ot&&!t&&Ot.selector?Ot.selector(e):pn(e)&&!n&&(Ah||!Ro())?Lh.call((t||Rf).querySelectorAll(e),0):Ln(e)?Y1(e,n):l0(e)?Lh.call(e,0):e?[e]:[]},Dh=function(e){return e=bi(e)[0]||Aa("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return bi(t,n.querySelectorAll?n:n===e?Aa("Invalid scope")||Rf.createElement("div"):e)}},c0=function(e){return e.sort(function(){return .5-Math.random()})},u0=function(e){if(Wt(e))return e;var t=Ki(e)?e:{each:e},n=vs(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return pn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,_){var g=(_||t).length,m=o[g],p,M,v,x,w,b,T,P,S;if(!m){if(S=t.grid==="auto"?0:(t.grid||[1,Ei])[1],!S){for(T=-Ei;T<(T=_[S++].getBoundingClientRect().left)&&S<g;);S<g&&S--}for(m=o[g]=[],p=l?Math.min(S,g)*u-.5:i%S,M=S===Ei?0:l?g*h/S-.5:i/S|0,T=0,P=Ei,b=0;b<g;b++)v=b%S-p,x=M-(b/S|0),m[b]=w=c?Math.abs(c==="y"?x:v):Xm(v*v+x*x),w>T&&(T=w),w<P&&(P=w);i==="random"&&c0(m),m.max=T-P,m.min=P,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(S>g?g-1:c?c==="y"?g/S:S:Math.max(S,g/S))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Cn(t.amount||t.each)||0,n=n&&g<0?y0(n):n}return g=(m[d]-m.min)/m.max||0,hn(m.b+(n?n(g):g)*m.v)+m.u}},Ih=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=hn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(mr(n)?0:Cn(n))}},h0=function(e,t){var n=Ln(e),i,s;return!n&&Ki(e)&&(i=n=e.radius||Ei,e.values?(e=bi(e.values),(s=!mr(e[0]))&&(i*=i)):e=Ih(e.increment)),jr(t,n?Wt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ei,u=0,h=e.length,d,f;h--;)s?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,s||u===o||mr(o)?u:u+Cn(o)}:Ih(e))},f0=function(e,t,n,i){return jr(Ln(e)?!t:n===!0?!!(n=0):!i,function(){return Ln(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},$1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},K1=function(e,t){return function(n){return e(parseFloat(n))+(t||Cn(n))}},j1=function(e,t,n){return p0(e,t,0,1,n)},d0=function(e,t,n){return jr(n,function(i){return e[~~t(i)]})},Z1=function r(e,t,n){var i=t-e;return Ln(e)?d0(e,r(0,e.length),t):jr(n,function(s){return(i+(s-e)%i)%i+e})},J1=function r(e,t,n){var i=t-e,s=i*2;return Ln(e)?d0(e,r(0,e.length-1),t):jr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},Ra=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?Km:wh),n+=e.substr(t,i-t)+f0(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},p0=function(e,t,n,i,s){var o=t-e,a=i-n;return jr(s,function(l){return n+((l-e)/o*a||0)})},Q1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=pn(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Ln(e)&&!Ln(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(_){_*=h;var g=Math.min(d,~~_);return u[g](_-g)},n=t}else i||(e=As(Ln(e)?[]:{},e));if(!u){for(l in t)Nf.call(a,e,l,"get",t[l]);s=function(_){return Bf(_,a)||(o?e.p:e)}}}return jr(n,s)},mp=function(e,t,n){var i=e.labels,s=Ei,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},fi=function(e,t,n){var i=e.vars,s=i[t],o=Ot,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&zr.length&&Jl(),a&&(Ot=a),u=l?s.apply(c,l):s.call(c),Ot=o,u},ea=function(e){return qr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Pn),e.progress()<1&&fi(e,"onInterrupt"),e},oo,m0=[],_0=function(e){if(e)if(e=!e.name&&e.default||e,Cf()||e.headless){var t=e.name,n=Wt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Ca,render:Bf,add:Nf,kill:mE,modifier:pE,rawVars:0},o={targetTest:0,get:0,getSetter:Ff,aliases:{},register:0};if(Ro(),e!==i){if(li[t])return;Ai(i,Ai(Ql(e,s),o)),As(i.prototype,As(s,Ql(e,o))),li[i.prop=t]=i,e.targetTest&&(Ol.push(i),Lf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Jm(t,i),e.register&&e.register(ei,i,Jn)}else m0.push(e)},Rt=255,ta={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},hu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Rt+.5|0},g0=function(e,t,n){var i=e?mr(e)?[e>>16,e>>8&Rt,e&Rt]:0:ta.black,s,o,a,l,c,u,h,d,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ta[e])i=ta[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Rt,i&Rt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Rt,e&Rt]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(wh),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=hu(l+1/3,s,o),i[1]=hu(l,s,o),i[2]=hu(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Ym),n&&i.length<4&&(i[3]=1),i}else i=e.match(wh)||ta.transparent;i=i.map(Number)}return t&&!_&&(s=i[0]/Rt,o=i[1]/Rt,a=i[2]/Rt,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},v0=function(e){var t=[],n=[],i=-1;return e.split(kr).forEach(function(s){var o=s.match(so)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},_p=function(e,t,n){var i="",s=(e+i).match(kr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=g0(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=v0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(kr,"1").split(so),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(kr),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},kr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ta)r+="|"+e+"\\b";return new RegExp(r+")","gi")}(),eE=/hsl[a]?\(/,x0=function(e){var t=e.join(" "),n;if(kr.lastIndex=0,kr.test(t))return n=eE.test(t),e[1]=_p(e[1],n),e[0]=_p(e[0],n,v0(e[1])),!0},Pa,ui=function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,_=function g(m){var p=r()-i,M=m===!0,v,x,w,b;if((p>e||p<0)&&(n+=p-t),i+=p,w=i-n,v=w-o,(v>0||M)&&(b=++h.frame,d=w-h.time*1e3,h.time=w=w/1e3,o+=v+(v>=s?4:s-v),x=1),M||(l=c(g)),x)for(f=0;f<a.length;f++)a[f](w,d,b,m)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){jm&&(!Ah&&Cf()&&(Bi=Ah=window,Rf=Bi.document||{},_i.gsap=ei,(Bi.gsapVersions||(Bi.gsapVersions=[])).push(ei.version),Zm(Zl||Bi.GreenSockGlobals||!Bi.gsap&&Bi||{}),m0.forEach(_0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},Pa=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Pa=0,c=Ca},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,p,M){var v=p?function(x,w,b,T){m(x,w,b,T),h.remove(v)}:m;return h.remove(m),a[M?"unshift":"push"](v),Ro(),v},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},h}(),Ro=function(){return!Pa&&ui.wake()},pt={},tE=/^[\d.\-M][\d.\-,\s]/,nE=/["']/g,iE=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(nE,"").trim():+c,i=l.substr(a+1).trim();return t},rE=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},sE=function(e){var t=(e+"").split("("),n=pt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[iE(t[1])]:rE(e).split(",").map(n0)):pt._CE&&tE.test(e)?pt._CE("",e):n},y0=function(e){return function(t){return 1-e(1-t)}},M0=function r(e,t){for(var n=e._first,i;n;)n instanceof kn?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},vs=function(e,t){return e&&(Wt(e)?e:pt[e]||sE(e))||t},Ns=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Zn(e,function(a){pt[a]=_i[a]=s,pt[o=a.toLowerCase()]=n;for(var l in s)pt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pt[a+"."+l]=s[l]}),s},S0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},fu=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Th*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*I1((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:S0(a);return s=Th/s,l.config=function(c,u){return r(e,c,u)},l},du=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:S0(n);return i.config=function(s){return r(e,s)},i};Zn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ns(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});pt.Linear.easeNone=pt.none=pt.Linear.easeIn;Ns("Elastic",fu("in"),fu("out"),fu());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ns("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ns("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Ns("Circ",function(r){return-(Xm(1-r*r)-1)});Ns("Sine",function(r){return r===1?1:-D1(r*P1)+1});Ns("Back",du("in"),du("out"),du());pt.SteppedEase=pt.steps=_i.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Lt;return function(a){return((i*Ba(0,o,a)|0)+s)*n}}};wo.ease=pt["quad.out"];Zn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Df+=r+","+r+"Params,"});var E0=function(e,t){this.id=L1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:e0,this.set=t?t.getSetter:Ff},La=function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Co(this,+t.duration,1,1),this.data=t.data,Ot&&(this._ctx=Ot,Ot.data.push(this)),Pa||ui.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Co(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ro(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Sc(this,n),!s._dp||s.parent||s0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Vi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Lt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),t0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+dp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+dp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ao(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Lt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?ec(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Lt?0:this._rts,this.totalTime(Ba(-Math.abs(this._delay),this._tDur,s),i!==!1),Mc(this),k1(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ro(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Lt&&(this._tTime-=Lt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Vi(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(jn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ec(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=O1);var i=Pn;return Pn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Pn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,pp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,pp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(xi(this,n),jn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,jn(i))},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Lt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Lt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Lt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=Wt(n)?n:i0,a=function(){var c=i.then;i.then=null,Wt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){ea(this)},r}();Ai(La.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Lt,_prom:0,_ps:!1,_rts:1});var kn=function(r){Wm(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=jn(n.sortChildren),zt&&Vi(n.parent||zt,rr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&o0(rr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return ha(0,arguments,this),this},t.from=function(i,s,o){return ha(1,arguments,this),this},t.fromTo=function(i,s,o,a){return ha(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,ua(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Jt(i,s,xi(this,o),1),this},t.call=function(i,s,o){return Vi(this,Jt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Jt(i,o,xi(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,ua(o).immediateRender=jn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,ua(a).immediateRender=jn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:hn(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,m,p,M,v,x,w,b,T;if(this!==zt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,v=this._ts,p=!v,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=hn(u%m),u===l?(g=this._repeat,d=c):(g=~~(u/m),g&&g===u/m&&(d=c,g--),d>c&&(d=c)),w=Ao(this._tTime,m),!a&&this._tTime&&w!==g&&this._tTime-w*m-this._dur<=0&&(w=g),b&&g&1&&(d=c-d,T=1),g!==w&&!this._lock){var P=b&&w&1,S=P===(b&&g&1);if(g<w&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(T?0:hn(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&fi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;M0(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=W1(this,hn(a),hn(d)),M&&(u-=d-(d=M._start))),this._tTime=u,this._time=d,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!g&&(fi(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){M=0,_&&(u+=this._zTime=-Lt);break}}f=_}else{f=this._last;for(var y=i<0?i:d;f;){if(_=f._prev,(f._act||y<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(y-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(y-f._start)*f._ts,s,o||Pn&&(f._initted||f._startAt)),d!==this._time||!this._ts&&!p){M=0,_&&(u+=this._zTime=y?-Lt:Lt);break}}f=_}}if(M&&!s&&(this.pause(),M.render(d>=a?0:-Lt)._zTime=d>=a?1:-1,this._ts))return this._start=x,Mc(this),this.render(i,s,o);this._onUpdate&&!s&&fi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&qr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(fi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(mr(s)||(s=xi(this,s,i)),!(i instanceof La)){if(Ln(i))return i.forEach(function(a){return o.add(a,s)}),this;if(pn(i))return this.addLabel(i,s);if(Wt(i))i=Jt.delayedCall(0,i);else return this}return this!==i?Vi(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Jt?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return pn(i)?this.removeLabel(i):Wt(i)?this.killTweensOf(i):(yc(this,i),i===this._recent&&(this._recent=this._last),gs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=hn(ui.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=xi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Jt.delayedCall(0,s||Ca,o);return a.data="isPause",this._hasPause=1,Vi(this,a,xi(this,i))},t.removePause=function(i){var s=this._first;for(i=xi(this,i);s;)s._start===i&&s.data==="isPause"&&qr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Lr!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=bi(i),l=this._first,c=mr(s),u;l;)l instanceof Jt?F1(l._targets,a)&&(c?(!Lr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=xi(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=Jt.to(o,Ai({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Lt,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&Co(_,m,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,h||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,Ai({startAt:{time:xi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),mp(this,xi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),mp(this,xi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Lt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return gs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),gs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ei,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Vi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Co(o,o===zt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(zt._ts&&(t0(zt,ec(i,zt)),Qm=ui.frame),ui.frame>=hp){hp+=mi.autoSleep||120;var s=zt._first;if((!s||!s._ts)&&mi.autoSleep&&ui._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ui.sleep()}}},e}(La);Ai(kn.prototype,{_lock:0,_hasPause:0,_forcing:0});var oE=function(e,t,n,i,s,o,a){var l=new Jn(this._pt,e,t,0,1,R0,null,s),c=0,u=0,h,d,f,_,g,m,p,M;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Ra(i)),o&&(M=[n,i],o(M,e,t),n=M[0],i=M[1]),d=n.match(cu)||[];h=cu.exec(i);)_=h[0],g=i.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?ho(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=cu.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,($m.test(i)||p)&&(l.e=0),this._pt=l,l},Nf=function(e,t,n,i,s,o,a,l,c,u){Wt(i)&&(i=i(s||0,e,o));var h=e[t],d=n!=="get"?n:Wt(h)?c?e[t.indexOf("set")||!Wt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Wt(h)?c?hE:A0:Of,_;if(pn(i)&&(~i.indexOf("random(")&&(i=Ra(i)),i.charAt(1)==="="&&(_=ho(d,i)+(Cn(d)||0),(_||_===0)&&(i=_))),!u||d!==i||Nh)return!isNaN(d*i)&&i!==""?(_=new Jn(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?dE:C0,0,f),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&Pf(t,i),oE.call(this,e,t,d,i,f,l||mi.stringFilter,c))},aE=function(e,t,n,i,s){if(Wt(e)&&(e=fa(e,s,t,n,i)),!Ki(e)||e.style&&e.nodeType||Ln(e)||qm(e))return pn(e)?fa(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=fa(e[a],s,t,n,i);return o},b0=function(e,t,n,i,s,o){var a,l,c,u;if(li[e]&&(a=new li[e]).init(s,a.rawVars?t[e]:aE(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Jn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==oo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Lr,Nh,Uf=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,M=p&&p.data==="nested"?p.vars.targets:m,v=e._overwrite==="auto"&&!wf,x=e.timeline,w,b,T,P,S,y,D,U,V,G,$,B,k;if(x&&(!d||!s)&&(s="none"),e._ease=vs(s,wo.ease),e._yEase=h?y0(vs(h===!0?s:h,wo.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(U=m[0]?_s(m[0]).harness:0,B=U&&i[U.prop],w=Ql(i,Lf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&_?Ul:U1),g._lazy=0),o){if(qr(e._startAt=Jt.set(m,Ai({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&jn(l),startAt:null,delay:0,onUpdate:c&&function(){return fi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Pn||!a&&!f)&&e._startAt.revert(Ul),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),T=Ai({overwrite:!1,data:"isFromStart",lazy:a&&!g&&jn(l),immediateRender:a,stagger:0,parent:p},w),B&&(T[U.prop]=B),qr(e._startAt=Jt.set(m,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Pn?e._startAt.revert(Ul):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Lt,Lt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&jn(l)||l&&!_,b=0;b<m.length;b++){if(S=m[b],D=S._gsap||If(m)[b]._gsap,e._ptLookup[b]=G={},Ch[D.id]&&zr.length&&Jl(),$=M===m?b:M.indexOf(S),U&&(V=new U).init(S,B||w,e,$,M)!==!1&&(e._pt=P=new Jn(e._pt,S,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(z){G[z]=P}),V.priority&&(y=1)),!U||B)for(T in w)li[T]&&(V=b0(T,w,e,$,S,M))?V.priority&&(y=1):G[T]=P=Nf.call(e,S,T,"get",w[T],$,M,0,i.stringFilter);e._op&&e._op[b]&&e.kill(S,e._op[b]),v&&e._pt&&(Lr=e,zt.killTweensOf(S,G,e.globalTime(t)),k=!e.parent,Lr=0),e._pt&&l&&(Ch[D.id]=1)}y&&P0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!k,d&&t<=0&&x.render(Ei,!0,!0)},lE=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Nh=1,e.vars[t]="+=0",Uf(e,a),Nh=0,l?Aa(t+" not eligible for reset"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=qt(n)+Cn(h.e)),h.b&&(h.b=u.s+Cn(h.b))},cE=function(e,t){var n=e[0]?_s(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=As({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},uE=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Ln(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},fa=function(e,t,n,i,s){return Wt(e)?e.call(t,n,i,s):pn(e)&&~e.indexOf("random(")?Ra(e):e},T0=Df+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",w0={};Zn(T0+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return w0[r]=1});var Jt=function(r){Wm(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ua(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,M=i.parent||zt,v=(Ln(n)||qm(n)?mr(n[0]):"length"in i)?[n]:bi(n),x,w,b,T,P,S,y,D;if(a._targets=v.length?If(v):Aa("GSAP target "+n+" not found. https://gsap.com",!mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||ml(c)||ml(u)){if(i=a.vars,x=a.timeline=new kn({data:"nested",defaults:g||{},targets:M&&M.data==="nested"?M.vars.targets:v}),x.kill(),x.parent=x._dp=rr(a),x._start=0,d||ml(c)||ml(u)){if(T=v.length,y=d&&u0(d),Ki(d))for(P in d)~T0.indexOf(P)&&(D||(D={}),D[P]=d[P]);for(w=0;w<T;w++)b=Ql(i,w0),b.stagger=0,p&&(b.yoyoEase=p),D&&As(b,D),S=v[w],b.duration=+fa(c,rr(a),w,S,v),b.delay=(+fa(u,rr(a),w,S,v)||0)-a._delay,!d&&T===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),x.to(S,b,y?y(w,S,v):0),x._ease=pt.none;x.duration()?c=u=0:a.timeline=0}else if(_){ua(Ai(x.vars.defaults,{ease:"none"})),x._ease=vs(_.ease||i.ease||"none");var U=0,V,G,$;if(Ln(_))_.forEach(function(B){return x.to(v,B,">")}),x.duration();else{b={};for(P in _)P==="ease"||P==="easeEach"||uE(P,_[P],b,_.easeEach);for(P in b)for(V=b[P].sort(function(B,k){return B.t-k.t}),U=0,w=0;w<V.length;w++)G=V[w],$={ease:G.e,duration:(G.t-(w?V[w-1].t:0))/100*c},$[P]=G.v,x.to(v,$,U),U+=$.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!wf&&(Lr=rr(a),zt.killTweensOf(v),Lr=0),Vi(M,rr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===hn(M._time)&&jn(h)&&V1(rr(a))&&M.data!=="nested")&&(a._tTime=-Lt,a.render(Math.max(0,-u)||0)),m&&o0(rr(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Lt&&!u?l:i<Lt?0:i,d,f,_,g,m,p,M,v,x;if(!c)G1(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=h,v=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=hn(h%g),h===l?(_=this._repeat,d=c):(_=~~(h/g),_&&_===hn(h/g)&&(d=c,_--),d>c&&(d=c)),p=this._yoyo&&_&1,p&&(x=this._yEase,d=c-d),m=Ao(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=h,this;_!==m&&(v&&this._yEase&&M0(v,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(hn(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(a0(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(x||this._ease)(d/c),this._from&&(this.ratio=M=1-M),d&&!a&&!s&&!_&&(fi(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;v&&v.render(i<0?i:v._dur*v._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Rh(this,i,s,o),fi(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&fi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Rh(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&qr(this,1),!s&&!(u&&!a)&&(h||a||p)&&(fi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Pa||ui.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Uf(this,c),u=this._ease(c/this._dur),lE(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Sc(this,0),this.parent||r0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ea(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Lr&&Lr.vars.overwrite!==!0)._first||ea(this),this.parent&&o!==this.timeline.totalDuration()&&Co(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?bi(i):a,c=this._ptLookup,u=this._pt,h,d,f,_,g,m,p;if((!s||s==="all")&&z1(a,l))return s==="all"&&(this._pt=0),ea(this);for(h=this._op=this._op||[],s!=="all"&&(pn(s)&&(g={},Zn(s,function(M){return g[M]=1}),s=g),s=cE(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(h[p]=s,_=d,f={}):(f=h[p]=h[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&yc(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&ea(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return ha(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return ha(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return zt.killTweensOf(i,s,o)},e}(La);Ai(Jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Zn("staggerTo,staggerFrom,staggerFromTo",function(r){Jt[r]=function(){var e=new kn,t=Lh.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Of=function(e,t,n){return e[t]=n},A0=function(e,t,n){return e[t](n)},hE=function(e,t,n,i){return e[t](i.fp,n)},fE=function(e,t,n){return e.setAttribute(t,n)},Ff=function(e,t){return Wt(e[t])?A0:Af(e[t])&&e.setAttribute?fE:Of},C0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},dE=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},R0=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Bf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},pE=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},mE=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?yc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},_E=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},P0=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Jn=function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||C0,this.d=l||this,this.set=c||Of,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=_E,this.m=n,this.mt=s,this.tween=i},r}();Zn(Df+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Lf[r]=1});_i.TweenMax=_i.TweenLite=Jt;_i.TimelineLite=_i.TimelineMax=kn;zt=new kn({sortChildren:!1,defaults:wo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});mi.stringFilter=x0;var xs=[],Fl={},gE=[],gp=0,vE=0,pu=function(e){return(Fl[e]||gE).map(function(t){return t()})},Uh=function(){var e=Date.now(),t=[];e-gp>2&&(pu("matchMediaInit"),xs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Bi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),pu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),gp=e,pu("matchMedia"))},L0=function(){function r(t,n){this.selector=n&&Dh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=vE++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Wt(n)&&(s=i,i=n,n=Wt);var o=this,a=function(){var c=Ot,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Dh(s)),Ot=o,h=i.apply(o,arguments),Wt(h)&&o._r.push(h),Ot=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Wt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ot;Ot=null,n(this),Ot=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Jt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof kn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Jt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=xs.length;o--;)xs[o].id===this.id&&xs.splice(o,1)},e.revert=function(n){this.kill(n||{})},r}(),xE=function(){function r(t){this.contexts=[],this.scope=t,Ot&&Ot.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Ki(n)||(n={matches:n});var o=new L0(0,s||this.scope),a=o.conditions={},l,c,u;Ot&&!o.selector&&(o.selector=Ot.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Bi.matchMedia(n[c]),l&&(xs.indexOf(o)<0&&xs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Uh):l.addEventListener("change",Uh)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),tc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return _0(i)})},timeline:function(e){return new kn(e)},getTweensOf:function(e,t){return zt.getTweensOf(e,t)},getProperty:function(e,t,n,i){pn(e)&&(e=bi(e)[0]);var s=_s(e||{}).get,o=n?i0:n0;return n==="native"&&(n=""),e&&(t?o((li[t]&&li[t].get||s)(e,t,n,i)):function(a,l,c){return o((li[a]&&li[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=bi(e),e.length>1){var i=e.map(function(u){return ei.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=li[t],a=_s(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;oo._pt=0,h.init(e,n?u+n:u,oo,0,[e]),h.render(1,h),oo._pt&&Bf(1,oo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=ei.to(e,As((i={},i[t]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return zt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=vs(e.ease,wo.ease)),fp(wo,e||{})},config:function(e){return fp(mi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!li[a]&&!_i[a]&&Aa(t+" effect requires "+a+" plugin.")}),uu[t]=function(a,l,c){return n(bi(a),Ai(l||{},s),c)},o&&(kn.prototype[t]=function(a,l,c){return this.add(uu[t](a,Ki(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){pt[e]=vs(t)},parseEase:function(e,t){return arguments.length?vs(e,t):pt},getById:function(e){return zt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new kn(e),i,s;for(n.smoothChildTiming=jn(e.smoothChildTiming),zt.remove(n),n._dp=0,n._time=n._tTime=zt._time,i=zt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Jt&&i.vars.onComplete===i._targets[0]))&&Vi(n,i,i._start-i._delay),i=s;return Vi(zt,n,0),n},context:function(e,t){return e?new L0(e,t):Ot},matchMedia:function(e){return new xE(e)},matchMediaRefresh:function(){return xs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Uh()},addEventListener:function(e,t){var n=Fl[e]||(Fl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Fl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Z1,wrapYoyo:J1,distribute:u0,random:f0,snap:h0,normalize:j1,getUnit:Cn,clamp:q1,splitColor:g0,toArray:bi,selector:Dh,mapRange:p0,pipe:$1,unitize:K1,interpolate:Q1,shuffle:c0},install:Zm,effects:uu,ticker:ui,updateRoot:kn.updateRoot,plugins:li,globalTimeline:zt,core:{PropTween:Jn,globals:Jm,Tween:Jt,Timeline:kn,Animation:La,getCache:_s,_removeLinkedListItem:yc,reverting:function(){return Pn},context:function(e){return e&&Ot&&(Ot.data.push(e),e._ctx=Ot),Ot},suppressOverwrites:function(e){return wf=e}}};Zn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return tc[r]=Jt[r]});ui.add(kn.updateRoot);oo=tc.to({},{duration:0});var yE=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ME=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=yE(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},mu=function(e,t){return{name:e,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(pn(s)&&(l={},Zn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}ME(a,s)}}}},ei=tc.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Pn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},mu("roundProps",Ih),mu("modifiers"),mu("snap",h0))||tc;Jt.version=kn.version=ei.version="3.12.5";jm=1;Cf()&&Ro();pt.Power0;pt.Power1;pt.Power2;pt.Power3;pt.Power4;pt.Linear;pt.Quad;pt.Cubic;pt.Quart;pt.Quint;pt.Strong;pt.Elastic;pt.Back;pt.SteppedEase;pt.Bounce;pt.Sine;pt.Expo;pt.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var vp,Dr,fo,zf,ds,xp,kf,SE=function(){return typeof window<"u"},_r={},os=180/Math.PI,po=Math.PI/180,Zs=Math.atan2,yp=1e8,Vf=/([A-Z])/g,EE=/(left|right|width|margin|padding|x)/i,bE=/[\s,\(]\S/,Wi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Oh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},TE=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},wE=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},AE=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},D0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},I0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},CE=function(e,t,n){return e.style[t]=n},RE=function(e,t,n){return e.style.setProperty(t,n)},PE=function(e,t,n){return e._gsap[t]=n},LE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},DE=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},IE=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Vt="transform",Qn=Vt+"Origin",NE=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in _r&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Wi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=sr(i,a)}):this.tfm[e]=o.x?o[e]:sr(i,e),e===Qn&&(this.tfm.zOrigin=o.zOrigin);else return Wi.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Vt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Qn,t,"")),e=Vt}(s||t)&&this.props.push(e,t,s[e])},N0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},UE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Vf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=kf(),(!s||!s.isStart)&&!n[Vt]&&(N0(n),i.zOrigin&&n[Qn]&&(n[Qn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},U0=function(e,t){var n={target:e,props:[],revert:UE,save:NE};return e._gsap||ei.core.getCache(e),t&&t.split(",").forEach(function(i){return n.save(i)}),n},O0,Fh=function(e,t){var n=Dr.createElementNS?Dr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Dr.createElement(e);return n&&n.style?n:Dr.createElement(e)},Yi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Vf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Po(t)||t,1)||""},Mp="O,Moz,ms,Ms,Webkit".split(","),Po=function(e,t,n){var i=t||ds,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Mp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Mp[o]:"")+e},Bh=function(){SE()&&window.document&&(vp=window,Dr=vp.document,fo=Dr.documentElement,ds=Fh("div")||{style:{}},Fh("div"),Vt=Po(Vt),Qn=Vt+"Origin",ds.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",O0=!!Po("perspective"),kf=ei.core.reverting,zf=1)},_u=function r(e){var t=Fh("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(fo.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),fo.removeChild(t),this.style.cssText=s,o},Sp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},F0=function(e){var t;try{t=e.getBBox()}catch{t=_u.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===_u||(t=_u.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Sp(e,["x","cx","x1"])||0,y:+Sp(e,["y","cy","y1"])||0,width:0,height:0}:t},B0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&F0(e))},Cs=function(e,t){if(t){var n=e.style,i;t in _r&&t!==Qn&&(t=Vt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Vf,"-$1").toLowerCase())):n.removeAttribute(t)}},Ir=function(e,t,n,i,s,o){var a=new Jn(e._pt,t,n,0,1,o?I0:D0);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},Ep={deg:1,rad:1,turn:1},OE={grid:1,flex:1},Yr=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=ds.style,l=EE.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",_,g,m,p;if(i===o||!s||Ep[i]||Ep[o])return s;if(o!=="px"&&!d&&(s=r(e,t,n,"px")),p=e.getCTM&&B0(e),(f||o==="%")&&(_r[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],qt(f?s/_*h:s/100*_);if(a[l?"width":"height"]=h+(d?o:i),g=~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Dr||!g.appendChild)&&(g=Dr.body),m=g._gsap,m&&f&&m.width&&l&&m.time===ui.time&&!m.uncache)return qt(s/m.width*h);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=h+i,_=e[u],M?e.style[t]=M:Cs(e,t)}else(f||o==="%")&&!OE[Yi(g,"display")]&&(a.position=Yi(e,"position")),g===e&&(a.position="static"),g.appendChild(ds),_=ds[u],g.removeChild(ds),a.position="absolute";return l&&f&&(m=_s(g),m.time=ui.time,m.width=g[u]),qt(d?_*s/h:_&&s?h/_*s:0)},sr=function(e,t,n,i){var s;return zf||Bh(),t in Wi&&t!=="transform"&&(t=Wi[t],~t.indexOf(",")&&(t=t.split(",")[0])),_r[t]&&t!=="transform"?(s=Ia(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:ic(Yi(e,Qn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=nc[t]&&nc[t](e,t,n)||Yi(e,t)||e0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Yr(e,t,s,n)+n:s},FE=function(e,t,n,i){if(!n||n==="none"){var s=Po(t,e,1),o=s&&Yi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Yi(e,"borderTopColor"))}var a=new Jn(this._pt,e.style,t,0,1,R0),l=0,c=0,u,h,d,f,_,g,m,p,M,v,x,w;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=e.style[t],e.style[t]=i,i=Yi(e,t)||i,g?e.style[t]=g:Cs(e,t)),u=[n,i],x0(u),n=u[0],i=u[1],d=n.match(so)||[],w=i.match(so)||[],w.length){for(;h=so.exec(i);)m=h[0],M=i.substring(l,h.index),_?_=(_+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),m.charAt(1)==="="&&(m=ho(f,m)+x),p=parseFloat(m),v=m.substr((p+"").length),l=so.lastIndex-v.length,v||(v=v||mi.units[t]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(f=Yr(e,t,g,v)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:f,c:p-f,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?I0:D0;return $m.test(i)&&(a.e=0),this._pt=a,a},bp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},BE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=bp[n]||n,t[1]=bp[i]||i,t.join(" ")},zE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],_r[a]&&(l=1,a=a==="transformOrigin"?Qn:Vt),Cs(n,a);l&&(Cs(n,Vt),o&&(o.svg&&n.removeAttribute("transform"),Ia(n,1),o.uncache=1,N0(i)))}},nc={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Jn(e._pt,t,n,0,0,zE);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Da=[1,0,0,1,0,0],z0={},k0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Tp=function(e){var t=Yi(e,Vt);return k0(t)?Da:t.substr(7).match(Ym).map(qt)},Hf=function(e,t){var n=e._gsap||_s(e),i=e.style,s=Tp(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Da:s):(s===Da&&!e.offsetParent&&e!==fo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,fo.appendChild(e)),s=Tp(e),l?i.display=l:Cs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):fo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},zh=function(e,t,n,i,s,o){var a=e._gsap,l=s||Hf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],M=l[5],v=t.split(" "),x=parseFloat(v[0])||0,w=parseFloat(v[1])||0,b,T,P,S;n?l!==Da&&(T=f*m-_*g)&&(P=x*(m/T)+w*(-g/T)+(g*M-m*p)/T,S=x*(-_/T)+w*(f/T)-(f*M-_*p)/T,x=P,w=S):(b=F0(e),x=b.x+(~v[0].indexOf("%")?x/100*b.width:x),w=b.y+(~(v[1]||v[0]).indexOf("%")?w/100*b.height:w)),i||i!==!1&&a.smooth?(p=x-c,M=w-u,a.xOffset=h+(p*f+M*g)-p,a.yOffset=d+(p*_+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=w,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Qn]="0px 0px",o&&(Ir(o,a,"xOrigin",c,x),Ir(o,a,"yOrigin",u,w),Ir(o,a,"xOffset",h,a.xOffset),Ir(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+w)},Ia=function(e,t){var n=e._gsap||new E0(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Yi(e,Qn)||"0",u,h,d,f,_,g,m,p,M,v,x,w,b,T,P,S,y,D,U,V,G,$,B,k,z,Y,I,ue,Le,ke,Z,oe;return u=h=d=g=m=p=M=v=x=0,f=_=1,n.svg=!!(e.getCTM&&B0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Vt]!=="none"?l[Vt]:"")),i.scale=i.rotate=i.translate="none"),T=Hf(e,n.svg),n.svg&&(n.uncache?(z=e.getBBox(),c=n.xOrigin-z.x+"px "+(n.yOrigin-z.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),zh(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,T)),w=n.xOrigin||0,b=n.yOrigin||0,T!==Da&&(D=T[0],U=T[1],V=T[2],G=T[3],u=$=T[4],h=B=T[5],T.length===6?(f=Math.sqrt(D*D+U*U),_=Math.sqrt(G*G+V*V),g=D||U?Zs(U,D)*os:0,M=V||G?Zs(V,G)*os+g:0,M&&(_*=Math.abs(Math.cos(M*po))),n.svg&&(u-=w-(w*D+b*V),h-=b-(w*U+b*G))):(oe=T[6],ke=T[7],I=T[8],ue=T[9],Le=T[10],Z=T[11],u=T[12],h=T[13],d=T[14],P=Zs(oe,Le),m=P*os,P&&(S=Math.cos(-P),y=Math.sin(-P),k=$*S+I*y,z=B*S+ue*y,Y=oe*S+Le*y,I=$*-y+I*S,ue=B*-y+ue*S,Le=oe*-y+Le*S,Z=ke*-y+Z*S,$=k,B=z,oe=Y),P=Zs(-V,Le),p=P*os,P&&(S=Math.cos(-P),y=Math.sin(-P),k=D*S-I*y,z=U*S-ue*y,Y=V*S-Le*y,Z=G*y+Z*S,D=k,U=z,V=Y),P=Zs(U,D),g=P*os,P&&(S=Math.cos(P),y=Math.sin(P),k=D*S+U*y,z=$*S+B*y,U=U*S-D*y,B=B*S-$*y,D=k,$=z),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=qt(Math.sqrt(D*D+U*U+V*V)),_=qt(Math.sqrt(B*B+oe*oe)),P=Zs($,B),M=Math.abs(P)>2e-4?P*os:0,x=Z?1/(Z<0?-Z:Z):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!k0(Yi(e,Vt)),k&&e.setAttribute("transform",k))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(f*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=qt(f),n.scaleY=qt(_),n.rotation=qt(g)+a,n.rotationX=qt(m)+a,n.rotationY=qt(p)+a,n.skewX=M+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Qn]=ic(c)),n.xOffset=n.yOffset=0,n.force3D=mi.force3D,n.renderTransform=n.svg?VE:O0?V0:kE,n.uncache=0,n},ic=function(e){return(e=e.split(" "))[0]+" "+e[1]},gu=function(e,t,n){var i=Cn(t);return qt(parseFloat(t)+parseFloat(Yr(e,"x",n+"px",i)))+i},kE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,V0(e,t)},is="0deg",Yo="0px",rs=") ",V0=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,M=n.target,v=n.zOrigin,x="",w=p==="auto"&&e&&e!==1||p===!0;if(v&&(h!==is||u!==is)){var b=parseFloat(u)*po,T=Math.sin(b),P=Math.cos(b),S;b=parseFloat(h)*po,S=Math.cos(b),o=gu(M,o,T*S*-v),a=gu(M,a,-Math.sin(b)*-v),l=gu(M,l,P*S*-v+v)}m!==Yo&&(x+="perspective("+m+rs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(w||o!==Yo||a!==Yo||l!==Yo)&&(x+=l!==Yo||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+rs),c!==is&&(x+="rotate("+c+rs),u!==is&&(x+="rotateY("+u+rs),h!==is&&(x+="rotateX("+h+rs),(d!==is||f!==is)&&(x+="skew("+d+", "+f+rs),(_!==1||g!==1)&&(x+="scale("+_+", "+g+rs),M.style[Vt]=x||"translate(0, 0)"},VE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,M=n.forceCSS,v=parseFloat(o),x=parseFloat(a),w,b,T,P,S;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=po,c*=po,w=Math.cos(l)*h,b=Math.sin(l)*h,T=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(u*=po,S=Math.tan(c-u),S=Math.sqrt(1+S*S),T*=S,P*=S,u&&(S=Math.tan(u),S=Math.sqrt(1+S*S),w*=S,b*=S)),w=qt(w),b=qt(b),T=qt(T),P=qt(P)):(w=h,P=d,b=T=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=Yr(f,"x",o,"px"),x=Yr(f,"y",a,"px")),(_||g||m||p)&&(v=qt(v+_-(_*w+g*T)+m),x=qt(x+g-(_*b+g*P)+p)),(i||s)&&(S=f.getBBox(),v=qt(v+i/100*S.width),x=qt(x+s/100*S.height)),S="matrix("+w+","+b+","+T+","+P+","+v+","+x+")",f.setAttribute("transform",S),M&&(f.style[Vt]=S)},HE=function(e,t,n,i,s){var o=360,a=pn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?os:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*yp)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*yp)%o-~~(c/o)*o)),e._pt=d=new Jn(e._pt,t,n,i,c,TE),d.e=u,d.u="deg",e._props.push(n),d},wp=function(e,t){for(var n in t)e[n]=t[n];return e},GE=function(e,t,n){var i=wp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Vt]=t,a=Ia(n,1),Cs(n,Vt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Vt],o[Vt]=t,a=Ia(n,1),o[Vt]=c);for(l in _r)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Cn(c),_=Cn(u),h=f!==_?Yr(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new Jn(e._pt,a,l,h,d-h,Oh),e._pt.u=_||0,e._props.push(l));wp(a,i)};Zn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});nc[e>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(_){return sr(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});var H0={name:"css",register:Bh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,_,g,m,p,M,v,x,w,b,T,P;zf||Bh(),this.styles=this.styles||U0(e),P=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(li[g]&&b0(g,t,n,i,e,s)))){if(f=typeof u,_=nc[g],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Ra(u)),_)_(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",kr.lastIndex=0,kr.test(c)||(m=Cn(c),p=Cn(u)),p?m!==p&&(c=Yr(e,g,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),P.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,s):l[g],pn(c)&&~c.indexOf("random(")&&(c=Ra(c)),Cn(c+"")||c==="auto"||(c+=mi.units[g]||Cn(sr(e,g))||""),(c+"").charAt(1)==="="&&(c=sr(e,g))):c=sr(e,g),d=parseFloat(c),M=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),h=parseFloat(u),g in Wi&&(g==="autoAlpha"&&(d===1&&sr(e,"visibility")==="hidden"&&h&&(d=0),P.push("visibility",0,a.visibility),Ir(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Wi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),v=g in _r,v){if(this.styles.save(g),x||(w=e._gsap,w.renderTransform&&!t.parseTransform||Ia(e,t.parseTransform),b=t.smoothOrigin!==!1&&w.smooth,x=this._pt=new Jn(this._pt,a,Vt,0,1,w.renderTransform,w,0,-1),x.dep=1),g==="scale")this._pt=new Jn(this._pt,w,"scaleY",w.scaleY,(M?ho(w.scaleY,M+h):h)-w.scaleY||0,Oh),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){P.push(Qn,0,a[Qn]),u=BE(u),w.svg?zh(e,u,0,b,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==w.zOrigin&&Ir(this,w,"zOrigin",w.zOrigin,p),Ir(this,a,g,ic(c),ic(u)));continue}else if(g==="svgOrigin"){zh(e,u,1,b,0,this);continue}else if(g in z0){HE(this,w,g,d,M?ho(d,M+u):u);continue}else if(g==="smoothOrigin"){Ir(this,w,"smooth",w.smooth,u);continue}else if(g==="force3D"){w[g]=u;continue}else if(g==="transform"){GE(this,u,e);continue}}else g in a||(g=Po(g)||g);if(v||(h||h===0)&&(d||d===0)&&!bE.test(u)&&g in a)m=(c+"").substr((d+"").length),h||(h=0),p=Cn(u)||(g in mi.units?mi.units[g]:m),m!==p&&(d=Yr(e,g,c,p)),this._pt=new Jn(this._pt,v?w:a,g,d,(M?ho(d,M+h):h)-d,!v&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?AE:Oh),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=wE);else if(g in a)FE.call(this,e,g,c,M?M+u:u);else if(g in e)this.add(e,g,c||e[g],M?M+u:u,i,s);else if(g!=="parseTransform"){Pf(g,u);continue}v||(g in a?P.push(g,0,a[g]):P.push(g,1,c||e[g])),o.push(g)}}T&&P0(this)},render:function(e,t){if(t.tween._time||!kf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:sr,aliases:Wi,getSetter:function(e,t,n){var i=Wi[t];return i&&i.indexOf(",")<0&&(t=i),t in _r&&t!==Qn&&(e._gsap.x||sr(e,"x"))?n&&xp===n?t==="scale"?LE:PE:(xp=n||{})&&(t==="scale"?DE:IE):e.style&&!Af(e.style[t])?CE:~t.indexOf("-")?RE:Ff(e,t)},core:{_removeProperty:Cs,_getMatrix:Hf}};ei.utils.checkPrefix=Po;ei.core.getStyleSaver=U0;(function(r,e,t,n){var i=Zn(r+","+e+","+t,function(s){_r[s]=1});Zn(e,function(s){mi.units[s]="deg",z0[s]=1}),Wi[i[13]]=r+","+e,Zn(n,function(s){var o=s.split(":");Wi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Zn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){mi.units[r]="px"});ei.registerPlugin(H0);var Vr=ei.registerPlugin(H0)||ei;Vr.core.Tween;class WE extends _c{constructor(){super();const e=new fn;e.deleteAttribute("uv");const t=new Xe({side:Wn}),n=new Xe,i=new C1(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new $e(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new $e(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new $e(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new $e(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new $e(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new $e(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new $e(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new $e(e,Js(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new $e(e,Js(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const _=new $e(e,Js(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new $e(e,Js(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new $e(e,Js(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new $e(e,Js(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Js(r){const e=new yi;return e.color.setScalar(r),e}const XE=["plinth","cabinetL","cabinetR","frameL","wallR","header","reelUnit","forming","web","feeder","hmi","sealing","foilReel","rollers","punch","bins","doorsL","doorsR","tower"],ct=1.95,Ce={stainless:new Xe({color:14146527,metalness:1,roughness:.27}),brushed:new Xe({color:12173253,metalness:.9,roughness:.38}),panel:new Xe({color:15264750,metalness:.15,roughness:.42}),grey:new Xe({color:10134187,metalness:.4,roughness:.5}),dark:new Xe({color:2830392,metalness:.45,roughness:.5}),black:new Xe({color:1316378,metalness:.2,roughness:.7}),navy:new Xe({color:1911621,metalness:.35,roughness:.45}),blue:new Xe({color:3108822,metalness:.1,roughness:.35}),film:new Xe({color:6989567,metalness:0,roughness:.2,transparent:!0,opacity:.55,side:ci}),foil:new Xe({color:13620184,metalness:1,roughness:.18}),glass:new Xe({color:14478591,metalness:0,roughness:.06,transparent:!0,opacity:.12,depthWrite:!1,side:ci}),orange:new Xe({color:16734740,roughness:.4}),pill:new Xe({color:16773862,roughness:.5}),lampR:new Xe({color:5902864,emissive:16722458,emissiveIntensity:0,roughness:.3}),lampY:new Xe({color:5916688,emissive:16761370,emissiveIntensity:0,roughness:.3}),lampG:new Xe({color:1196062,emissive:2883434,emissiveIntensity:0,roughness:.3})},Ec=(r,e,t=0,n=0,i=0)=>{const s=new $e(r,e);return s.position.set(t,n,i),s.castShadow=!0,s.receiveShadow=!0,s},ut=(r,e,t,n,i,s,o)=>Ec(new fn(r,e,t),n,i,s,o),Gt=(r,e,t,n,i,s,o="z",a=40)=>{const l=Ec(new nn(r,r,e,a),t,n,i,s);return o==="z"?l.rotation.x=Math.PI/2:o==="x"&&(l.rotation.z=Math.PI/2),l},vu=(r,e,t,n,i,s,o,a=.04)=>{const l=new Fm,c=r/2-a,u=e/2-a;l.moveTo(-c,-e/2),l.lineTo(c,-e/2),l.quadraticCurveTo(r/2,-e/2,r/2,-u),l.lineTo(r/2,u),l.quadraticCurveTo(r/2,e/2,c,e/2),l.lineTo(-c,e/2),l.quadraticCurveTo(-r/2,e/2,-r/2,u),l.lineTo(-r/2,-u),l.quadraticCurveTo(-r/2,-e/2,-c,-e/2);const h=new Mf(l,{depth:t,bevelEnabled:!1});return h.translate(0,0,-t/2),Ec(h,n,i,s,o)};function G0(r,e,t){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=r,n.height=e;const i=n.getContext&&n.getContext("2d");if(!i)return null;t(i,r,e);const s=new gc(n);return s.colorSpace=xn,s.anisotropy=4,s}const qE=()=>G0(512,340,(r,e,t)=>{r.fillStyle="#eef2f6",r.fillRect(0,0,e,t),r.fillStyle="#1d2b45",r.fillRect(0,0,e,46),r.fillStyle="#fff",r.font="bold 24px sans-serif",r.fillText("F.PLAZA · BLISTER LINE",16,31),r.fillStyle="#2bbf5a",r.beginPath(),r.arc(e-26,23,10,0,7),r.fill(),[["FORMING","148 °C"],["FILLING","100 %"],["SEALING","210 °C"],["OUTPUT","320 /min"],["COUNTRIES","17"],["STATUS","AVAILABLE"]].forEach(([i,s],o)=>{const a=16+o%3*164,l=66+Math.floor(o/3)*128;r.fillStyle="#fff",r.fillRect(a,l,150,112),r.strokeStyle="#c9d2dc",r.strokeRect(a,l,150,112),r.fillStyle="#5b6b7d",r.font="15px sans-serif",r.fillText(i,a+12,l+28),r.fillStyle=o===5?"#ff5a14":"#1d2b45",r.font="bold 26px sans-serif",r.fillText(s,a+12,l+74)}),r.fillStyle="#ff5a14",r.fillRect(16,t-30,e*.7,10)}),YE=()=>G0(1024,96,(r,e,t)=>{r.fillStyle="#1d2b45",r.fillRect(0,0,e,t),r.fillStyle="#7fa6e6",r.font="bold 40px sans-serif",r.fillText("F.PLAZA",360,60),r.fillStyle="#c9d6ee",r.font="26px sans-serif",r.fillText("BLISTER LINE · 950",540,60)});function $E(r){const e=new gr().setFromObject(r),t=e.getCenter(new F);return r.children.forEach(n=>n.position.sub(t)),r.position.copy(t),r.userData.home={x:t.x,y:t.y,z:t.z},r}function KE(){const r=new dn;r.name="nbp";const e={},t=(v,x)=>{const w=new dn;return w.name=v,x(w),e[v]=$E(w),r.add(w),w},n=-4.3,i=.05,s=.35,o=4.45,a=2;t("plinth",v=>{v.add(ut(o-n+.2,.3,a+.1,Ce.stainless,(n+o)/2,.2,0)),v.add(ut(o-n+.1,.12,.04,Ce.dark,(n+o)/2,.12,a/2+.04));for(const x of[n+.2,(n+o)/2,o-.2])for(const w of[-.8,.8])v.add(Gt(.07,.1,Ce.black,x,.05,w,"y",16))}),t("cabinetL",v=>{v.add(ut(i-n,1.25,a-.1,Ce.panel,(n+i)/2,.98,-.05));for(let x=0;x<3;x++){const w=n+.75+x*1.45;v.add(vu(1.32,1.05,.04,Ce.panel,w,.98,a/2-.06)),v.add(ut(.05,.3,.05,Ce.stainless,w+.55,1,a/2-.01))}}),t("cabinetR",v=>{v.add(ut(o-s,1.05,a-.1,Ce.brushed,(s+o)/2,.88,-.05)),v.add(vu(1.6,.85,.04,Ce.stainless,s+.95,.88,a/2-.06))}),t("frameL",v=>{for(const x of[n,i])for(const w of[-a/2+.05,a/2-.05])v.add(ut(.09,2.15,.09,Ce.stainless,x,2.68,w));v.add(ut(i-n,.06,a,Ce.stainless,(n+i)/2,ct-.25,0)),v.add(ut(i-n,1.9,.05,Ce.panel,(n+i)/2,2.7,-a/2+.03))}),t("wallR",v=>{v.add(ut(o-s,2.5,.12,Ce.stainless,(s+o)/2,2.65,-.55));for(const x of[s,o])v.add(ut(.09,2.5,.09,Ce.stainless,x,2.65,.85));v.add(ut(o-s,.08,1.5,Ce.stainless,(s+o)/2,3.93,.15)),v.add(ut(o-s,.05,1.45,Ce.brushed,(s+o)/2,1.42,.2))}),t("header",v=>{const x=ut(i-n+.1,.42,a+.05,Ce.navy,(n+i)/2,3.95,0);v.add(x);const w=YE();if(w){const b=new $e(new Br(i-n,.4),new Xe({map:w,roughness:.5}));b.position.set((n+i)/2,3.95,a/2+.035),v.add(b)}}),t("reelUnit",v=>{v.add(ut(.75,1.85,1.5,Ce.panel,n-.55,1.28,.05)),v.add(Gt(.78,.48,Ce.blue,n-.55,1.55,.95)),v.add(Gt(.22,.52,Ce.stainless,n-.55,1.55,.95)),v.add(Gt(.05,.9,Ce.stainless,n-.55,1.55,.7)),v.add(Gt(.06,1.2,Ce.stainless,n-.1,2.05,.4))}),t("forming",v=>{v.add(ut(1.15,.45,.95,Ce.stainless,-2.85,ct-.02,.1)),v.add(ut(1.05,.28,.85,Ce.dark,-2.85,ct+.62,.1)),v.add(ut(1.15,.12,.95,Ce.orange,-2.85,ct+.42,.1));for(const w of[-.45,.45])for(const b of[-.3,.5])v.add(Gt(.045,.75,Ce.stainless,-2.85+w,ct+.4,.1+b,"y",16));v.add(Gt(.2,.55,Ce.black,-2.85,ct+1.05,-.45,"y")),v.add(ut(.36,.2,.36,Ce.dark,-2.85,ct+1.4,-.45)),v.add(ut(.5,.35,.5,Ce.blue,-2.85-.85,ct-.05,.1))}),t("web",v=>{v.add(ut(6.7,.012,.56,Ce.film,-1,ct+.22,.1))}),t("feeder",v=>{const w=Ec(new nn(.5,.16,.65,32,1,!0),Ce.stainless,-1.35,ct+1.65,0);v.add(w),v.add(Gt(.5,.06,Ce.stainless,-1.35,ct+1.98,0,"y"));for(let b=0;b<4;b++)v.add(Gt(.05,.9,Ce.glass,-1.35-.3+b*.2,ct+.85,.1,"y",12));v.add(ut(1.1,.22,.75,Ce.stainless,-1.35,ct+.4,.1)),v.add(ut(1,.06,.6,Ce.dark,-1.35,ct+.28,.1)),v.add(Gt(.12,.7,Ce.brushed,-1.35+.25,ct+1.4,0,"y")),v.add(ut(.15,1.2,.15,Ce.stainless,-1.35,ct+1.1,-.6))}),t("hmi",v=>{v.add(ut(.18,2,.18,Ce.stainless,.2,ct+.75,.75)),v.add(ut(.12,.12,.5,Ce.stainless,.2,ct+1.72,.95));const x=vu(1,.7,.07,Ce.dark,.2,ct+1.72,1.24,.05);x.rotation.x=-.18,v.add(x);const w=qE(),b=new $e(new Br(.9,.6),w?new yi({map:w,toneMapped:!1}):Ce.panel);b.position.set(.2,ct+1.72,1.285),b.rotation.x=-.18,v.add(b)}),t("sealing",v=>{v.add(Gt(.5,.7,Ce.stainless,1.45,ct+.55,.1)),v.add(Gt(.52,.06,Ce.dark,1.45,ct+.55,.47)),v.add(Gt(.26,.66,Ce.brushed,1.45,ct+1.3,.1)),v.add(ut(.75,.3,.75,Ce.orange,1.45,ct+1.68,.1)),v.add(ut(.9,1.6,.25,Ce.dark,1.45,ct+.9,-.38))}),t("foilReel",v=>{v.add(Gt(.6,.26,Ce.foil,3.35,ct+1.35,.15)),v.add(Gt(.2,.3,Ce.dark,3.35,ct+1.35,.15)),v.add(Gt(.05,.75,Ce.stainless,3.35,ct+1.35,-.15))}),t("rollers",v=>{for(const[x,w,b]of[[2.15,3.55,.12],[2.55,3.1,.1],[2.1,2.85,.08],[2.85,3.65,.09],[3.95,2.55,.1],[2.45,2.5,.14],[.85,2.9,.09]])v.add(Gt(b,.6,Ce.brushed,x,w,.12)),v.add(Gt(b*.4,.66,Ce.dark,x,w,.12));v.add(ut(1.35,.01,.42,Ce.foil,2.75,3.3,.12))}),t("punch",v=>{v.add(ut(.95,.75,.85,Ce.stainless,3.25,ct+.1,.1)),v.add(ut(.85,.12,.7,Ce.dark,3.25,ct+.52,.1)),v.add(Gt(.16,.5,Ce.black,3.25,ct+.85,-.25,"y")),v.add(ut(.6,.06,.55,Ce.foil,3.95,ct-.25,.25))}),t("bins",v=>{for(const x of[3.15,3.95])v.add(ut(.7,.85,.75,Ce.stainless,x,.8,.62)),v.add(ut(.6,.04,.05,Ce.dark,x,1.05,1))});const l=(v,x,w,b,T,P)=>{const S=w-x,y=T-b,D=(x+w)/2,U=(b+T)/2,V=new $e(new Br(S,y),Ce.glass);V.position.set(D,U,P),v.add(V),v.add(ut(S,.05,.05,Ce.stainless,D,b,P),ut(S,.05,.05,Ce.stainless,D,T,P));for(let G=0;G<=2;G++)v.add(ut(.05,y,.05,Ce.stainless,x+S*G/2,U,P))};t("doorsL",v=>l(v,n,i,ct-.22,3.72,a/2+.02)),t("doorsR",v=>l(v,s,o,ct-.5,3.9,.98)),t("tower",v=>{v.add(Gt(.035,.6,Ce.stainless,4.25,4.25,.5,"y",12)),[Ce.lampG,Ce.lampY,Ce.lampR].forEach((w,b)=>v.add(Gt(.085,.16,w,4.25,4.6+b*.17,.5,"y",20))),v.add(Gt(.085,.05,Ce.dark,4.25,5.12,.5,"y",20))});const c=48,u=new Yl(new qi(.06,12,8,0,Math.PI*2,0,Math.PI/2),Ce.film,c);u.rotation.x=Math.PI,u.castShadow=!1;const h=new Yl(new qi(.035,10,8),Ce.pill,c);e.web.add(u,h);const d=e.web.userData.home,f=new Qt;let _=0;function g(v){_=(_+v*.45)%.3;for(let x=0;x<c;x++){const w=Math.floor(x/3),b=x%3,T=-3.3+w*.3+_,P=.1-.15+b*.15;f.position.set(T-d.x,-(ct+.215-d.y),P-d.z),f.updateMatrix(),u.setMatrixAt(x,f.matrix);const S=T>-1.35;f.position.set(T-d.x,ct+.25-d.y,P-d.z),f.scale.setScalar(S&&T<3?1:1e-4),f.updateMatrix(),h.setMatrixAt(x,f.matrix),f.scale.setScalar(1)}u.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0}g(0);const m=[];e.reelUnit.children.slice(1,3).forEach(v=>m.push([v,.8])),e.sealing.children.slice(0,3).forEach((v,x)=>m.push([v,x===2?-2.2:1.1])),e.foilReel.children.slice(0,2).forEach(v=>m.push([v,-.7])),e.rollers.children.forEach((v,x)=>{var w;((w=v.geometry)==null?void 0:w.type)==="CylinderGeometry"&&m.push([v,x%2?2:-2])});function p(v){Ce.lampG.emissiveIntensity=v==="running"?2.4:0,Ce.lampY.emissiveIntensity=v==="idle"||v==="booting"?2:0,Ce.lampR.emissiveIntensity=v==="estop"?3:0}function M(v,x){x&&(g(v),m.forEach(([w,b])=>{w.rotation.y+=v*b}))}return{group:r,parts:e,update:M,setTower:p}}const jE={p:[23,6.5,21],l:[-1,1.8,-5]},gn={steel:new Xe({color:14672871,metalness:.85,roughness:.32}),galv:new Xe({color:11844804,metalness:.8,roughness:.45}),tyre:new Xe({color:1710620,roughness:.9}),solar:new Xe({color:1915507,metalness:.6,roughness:.25}),wall:new Xe({color:15853266,roughness:.8}),roof:new Xe({color:11883311,roughness:.7}),leaf:new Xe({color:5214010,roughness:.8}),trunk:new Xe({color:7031343,roughness:.9}),orange:new Xe({color:16734740,roughness:.5}),green:new Xe({color:2883434,emissive:2883434,emissiveIntensity:2})},ln=(r,e,t=0,n=0,i=0)=>{const s=new $e(r,e);return s.position.set(t,n,i),s.castShadow=!0,s.receiveShadow=!0,s},_l=(r,e)=>(r.rotation.z=e,r);function ZE(){if(typeof document>"u")return null;const r=document.createElement("canvas");r.width=r.height=1024;const e=r.getContext&&r.getContext("2d");if(!e)return null;e.fillStyle="#c9b77a",e.fillRect(0,0,1024,1024);for(let s=0;s<1024;s+=16)e.fillStyle=s%32?"#bfa96c":"#cdbd84",e.fillRect(0,s,1024,8);const t=512,n=432;for(let s=300;s>0;s-=10)e.fillStyle=s/10%2?"#6fae4c":"#79b955",e.beginPath(),e.arc(t,n,s,0,7),e.fill();const i=new gc(r);return i.colorSpace=xn,i.anisotropy=8,i}function JE(){if(typeof document>"u")return null;const r=document.createElement("canvas");r.width=4,r.height=256;const e=r.getContext&&r.getContext("2d");if(!e)return null;const t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#6fa4d8"),t.addColorStop(.55,"#f6c99a"),t.addColorStop(1,"#ffe6c4"),e.fillStyle=t,e.fillRect(0,0,4,256);const n=new gc(r);return n.colorSpace=xn,n}function QE(){const r=new dn;r.name="field";const e=ZE(),t=ln(new vc(60,96),new Xe({color:e?16777215:7977301,map:e,roughness:.95}));t.rotation.x=-Math.PI/2,t.castShadow=!1,e&&e.repeat.set(1,1),r.add(t);const n=new F(0,0,-4),i=13,s=2.6,o=new dn;o.position.copy(n),r.add(o),r.add(ln(new nn(.35,.5,3.1,16),gn.galv,n.x,1.55,n.z)),r.add(ln(new fn(.6,.5,.4),gn.steel,n.x+.5,1.2,n.z)),r.add(ln(new qi(.07,10,8),gn.green,n.x+.5,1.5,n.z+.21));const a=new dn;o.add(a),a.add(_l(ln(new nn(.09,.09,i,12),gn.galv,i/2,s+.4,0),Math.PI/2));for(let v=0;v<5;v++){const x=v*i/5,w=(v+1)*i/5,b=(x+w)/2,T=new $t().setFromPoints([new F(x,s+.4,0),new F(b,s-.35,0),new F(w,s+.4,0)]);a.add(new Lm(T,new mf({color:10134445}))),a.add(_l(ln(new nn(.03,.03,w-x,6),gn.galv,b,s-.35,0),Math.PI/2));for(const P of[-.7,.7]){const S=ln(new nn(.05,.05,s+.6,8),gn.galv,w,(s+.4)/2,P/2);S.rotation.x=P>0?-.26:.26,a.add(S);const y=ln(new nn(.42,.42,.28,20),gn.tyre,w,.42,P);y.rotation.x=Math.PI/2,a.add(y)}a.add(ln(new fn(.3,.25,.3),gn.orange,w,.9,0))}a.add(_l(ln(new jl(.22,.5,12),gn.galv,i+.3,s+.25,0),Math.PI/2));const l=900,c=new $t,u=new Float32Array(l*3),h=new Float32Array(l);for(let v=0;v<l;v++)h[v]=Math.random(),u[v*3]=.6+Math.random()*(i-.4);c.setAttribute("position",new Kn(u,3));const d=new _f({color:14086399,size:.11,transparent:!0,opacity:.9,depthWrite:!1}),f=new vh(c,d);a.add(f);const _=[];for(const[v,x]of[[6,7],[11,3],[2,9.5]]){const w=new dn;w.position.set(v,0,x),r.add(w),w.add(ln(new nn(.06,.08,.5,10),gn.galv,0,.25,0));const b=220,T=new $t,P=new Float32Array(b*3);T.setAttribute("position",new Kn(P,3));const S=new vh(T,d);w.add(S),_.push({g:w,geo:T,n:b,off:Math.random()*6})}for(let v=0;v<3;v++)for(let x=0;x<9;x++){const w=ln(new fn(1,.05,1.6),gn.solar,-16+x*1.15,1.1,-15-v*2.4);w.rotation.x=-.5,r.add(w),r.add(ln(new nn(.04,.04,1.1,6),gn.galv,-16+x*1.15,.55,-15-v*2.4))}r.add(ln(new fn(2.6,1.8,2),gn.wall,-6.5,.9,-12));const g=ln(new jl(2.05,1,4),gn.roof,-6.5,2.3,-12);g.rotation.y=Math.PI/4,g.scale.set(1,1,.8),r.add(g),r.add(_l(ln(new nn(.08,.08,6,8),gn.galv,-3.3,.15,-8),Math.PI/2.6));for(let v=0;v<14;v++){const x=v/14*Math.PI*1.2+2.2,w=26+Math.random()*6,b=Math.cos(x)*w,T=Math.sin(x)*w-6,P=.8+Math.random()*.8;r.add(ln(new nn(.15*P,.2*P,1.6*P,8),gn.trunk,b,.8*P,T)),r.add(ln(new qi(1.2*P,12,10),gn.leaf,b,2.2*P,T))}const m=JE();let p=0;function M(v){p+=v,a.rotation.y=-.6+p*.06;const x=f.geometry.attributes.position;for(let w=0;w<l;w++){const b=(p*.9+h[w])%1;x.array[w*3+1]=s+.1-b*(s+.1),x.array[w*3+2]=(h[w]-.5)*.9*(.3+b)}x.needsUpdate=!0;for(const w of _){const b=w.geo.attributes.position,T=Math.sin(p*.7+w.off)*1.3+w.off;for(let P=0;P<w.n;P++){const S=(P/w.n+p*.8)%1,y=S*5.5;b.array[P*3]=Math.cos(T)*y,b.array[P*3+2]=Math.sin(T)*y,b.array[P*3+1]=.5+Math.sin(S*Math.PI)*1.8-S*.5}b.needsUpdate=!0}}return M(0),{group:r,update:M,sky:m}}const xu={start:.008,end:.07},Ap={start:.08,end:.74},bc=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),W0=r=>1-Math.pow(1-r,3);function eb(r,e,t,{start:n=Ap.start,end:i=Ap.end,overlap:s=4}={}){if(r>=i)return 1;if(r<=n)return 0;const o=i-n,a=o*Math.min(1,s/(t+s-1)),l=n+(t>1?e*(o-a)/(t-1):0);return bc((r-l)/a)}const Tn=r=>{const e=Math.sin(r*78.233+12.9898)*43758.5453;return e-Math.floor(e)};function tb(r,e){const t=e%2?1:-1;return{x:t*(13+Tn(e)*4),y:Math.max(.8,r.y+(Tn(e+7)-.4)*4),z:r.z+.5+Tn(e+3)*2,rx:(Tn(e+11)-.5)*5,ry:t*(1.5+Tn(e+13)*2),rz:(Tn(e+17)-.5)*4}}function nb(r,e,t){if(r>=1)return{x:e.x,y:e.y,z:e.z,rx:0,ry:0,rz:0};const n=W0(bc(r)),i=Math.sin(n*Math.PI)*1.2,s=(o,a)=>o+(a-o)*n;return{x:s(t.x,e.x),y:s(t.y,e.y)+i,z:s(t.z,e.z),rx:s(t.rx,0),ry:s(t.ry,0),rz:s(t.rz,0)}}function ib(r){const e=bc(r);return{machine:e<.5,field:e>.5,flash:Math.round((1-Math.abs(2*e-1))*1e3)/1e3}}const rb=r=>bc((r-xu.start)/(xu.end-xu.start)),qn={forming:-3.2,hopper:-.9,sealing:1.4,punch:3.2},Ft=2.6,at={steel:new Xe({color:10133929,metalness:.9,roughness:.3}),brushed:new Xe({color:8357518,metalness:.9,roughness:.42}),dark:new Xe({color:1842979,metalness:.4,roughness:.6}),black:new Xe({color:855568,metalness:.2,roughness:.7}),orange:new Xe({color:16731904,emissive:16731904,emissiveIntensity:.35,roughness:.4}),glass:new Xe({color:13625855,metalness:0,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1,side:ci}),green:new Xe({color:2068282,roughness:.5}),rubber:new Xe({color:1381914,roughness:.9})},Ut=(r,e,t,n,i=0,s=0,o=0)=>{const a=new $e(new fn(r,e,t),n);return a.position.set(i,s,o),a.castShadow=!0,a.receiveShadow=!0,a},si=(r,e,t,n=0,i=0,s=0,o=32,a=!1)=>{const l=new $e(new nn(r,r,e,o,1,a),t);return l.position.set(n,i,s),l.castShadow=!0,l.receiveShadow=!0,l},vn=(r,...e)=>{const t=new dn;return t.name=r,e.forEach(n=>t.add(n)),t};function sb(){const r=document.createElement("canvas");r.width=512,r.height=320;const e=r.getContext&&r.getContext("2d");if(!e)return null;e.fillStyle="#0d1a14",e.fillRect(0,0,512,320),e.fillStyle="#ff4f00",e.fillRect(0,0,512,44),e.fillStyle="#0c0d0f",e.font="bold 26px monospace",e.fillText("F.PLAZA · LINE 01",14,31),e.fillStyle="#9fe3c0",e.font="22px monospace",["FORMING   OK","FILLING   OK","SEALING   OK","COUNTRIES 15","STATUS    AVAILABLE"].forEach((n,i)=>e.fillText(n,18,90+i*42));const t=new gc(r);return t.colorSpace=xn,t}function ob(){const r=new dn;r.name="machine";const e=10.4,t=1.9,n=vn("base",Ut(e,.35,t,at.dark,0,.42,0));for(const G of[-4.8,-1.6,1.6,4.8])for(const $ of[-.75,.75])n.add(si(.05,.3,at.steel,G,.15,$,12),si(.16,.05,at.rubber,G,.02,$,20));const i=vn("frame",Ut(e,2,t,at.steel,0,1.6,0),Ut(e+.1,.06,t+.1,at.brushed,0,Ft,0));for(const G of[-3.5,-1.2,1.2,3.5])i.add(Ut(.025,1.8,.02,at.dark,G,1.6,t/2+.005));i.add(Ut(1.6,.18,.02,at.green,3.9,.95,t/2+.01));const s=vn("cabinet",Ut(1.3,3.9,1.6,at.dark,5.9,2.35,0));for(let G=0;G<6;G++)s.add(Ut(.9,.04,.02,at.black,5.9,1+G*.12,.81));s.add(Ut(.06,.4,.04,at.steel,5.35,2.6,.82));const o=vn("formTool",Ut(1.4,.5,1.1,at.brushed,0,0,0),Ut(1.3,.08,1,at.orange,0,-.29,0));o.position.set(qn.forming,Ft+.75,0);const a=vn("forming",Ut(1.7,1.4,.25,at.steel,qn.forming,Ft+.7,-.75),Ut(.12,1.4,.12,at.steel,qn.forming-.7,Ft+.7,.5),Ut(.12,1.4,.12,at.steel,qn.forming+.7,Ft+.7,.5),o),l=si(.85,.55,at.steel,0,0,0,48,!0),c=si(.84,.04,at.brushed,0,-.25,0,48),u=vn("bowl",l,c);u.position.set(qn.hopper,Ft+1.9,-.2);const h=vn("hopper",u,si(.12,1.2,at.steel,qn.hopper,Ft+1,-.2,16),Ut(.9,.12,.7,at.brushed,qn.hopper,Ft+.25,0)),d=si(.55,1.3,at.brushed,0,0,0,40);d.rotation.x=Math.PI/2,d.name="rollA";const f=si(.3,1.3,at.steel,0,0,0,32);f.rotation.x=Math.PI/2,f.name="rollB";const _=vn("rollAG",d);_.position.set(qn.sealing,Ft+.62,0);const g=vn("rollBG",f);g.position.set(qn.sealing+.95,Ft+.38,0);const m=vn("sealing",_,g,Ut(2.3,1.6,.25,at.steel,qn.sealing+.4,Ft+.8,-.78),si(.38,.5,at.steel,qn.sealing+.4,Ft+1.75,-.4,32)),p=si(.36,1.1,new Xe({color:15264750,metalness:1,roughness:.2}),0,0,0,32);p.rotation.x=Math.PI/2,p.name="foilRoll";const M=vn("foilRollG",p);M.position.set(qn.sealing+.4,Ft+1.75,-.05),m.add(M);const v=vn("punchTool",Ut(1.1,.45,1,at.brushed),Ut(1,.06,.9,at.dark,0,-.25,0));v.position.set(qn.punch,Ft+.7,0);const x=vn("punch",Ut(1.4,1.5,.25,at.steel,qn.punch,Ft+.75,-.75),v),w=vn("doors");for(const[G,$]of[[-3.3,3.2],[.2,3.6],[3.3,2.6]])w.add(Ut($,1.9,.02,at.glass,G,Ft+.98,t/2)),w.add(Ut($,.04,.05,at.brushed,G,Ft+1.92,t/2),Ut(.04,1.9,.05,at.brushed,G-$/2,Ft+.98,t/2));w.add(Ut(e-.6,.02,t,at.glass,-.3,Ft+1.94,0));const b=sb(),T=new $e(new Br(.95,.6),b?new yi({map:b}):new yi({color:858644}));T.position.set(0,.05,.051);const P=Ut(1.15,.95,.1,at.dark),S=si(.07,.06,new Xe({color:13631498,roughness:.35}),.42,-.36,.08,20);S.rotation.x=Math.PI/2;const y=vn("panel",P,T,S);y.position.set(2.4,Ft+2.55,1.15),y.rotation.x=-.12;const D=vn("hmi",y,Ut(.07,1.2,.07,at.steel,2.4,Ft+1.6,1.08)),U=(G,$,B)=>{const k=si(.13,.2,new Xe({color:G,emissive:G,emissiveIntensity:.08,roughness:.3,transparent:!0,opacity:.92}),5.9,$,0,24);return k.name=B,k},V=vn("tower",si(.04,.5,at.steel,5.9,4.55,0,12),U(2084960,4.9,"lampG"),U(16756736,5.12,"lampA"),U(16719904,5.34,"lampR"),si(.13,.05,at.dark,5.9,5.47,0,24));return r.add(n,i,s,a,h,m,x,w,D,V),r}const kh=(r,e)=>r.getObjectByName(e);function ab(r,e){const t={running:"lampG",idle:"lampA",booting:"lampA",estop:"lampR"}[e];for(const n of["lampG","lampA","lampR"]){const i=kh(r,n);i&&(i.material.emissiveIntensity=n===t?2.4:.08)}}const X0={f:.9,e:.32,rf:.55,re:1.35},rc=Math.tan(Math.PI/6);function lb(r,e,t){const{f:n,e:i,rf:s,re:o}=X0,a=-.5*rc*n;e-=.5*rc*i;const l=(r*r+e*e+t*t+s*s-o*o-a*a)/(2*t),c=(a-e)/t,u=-(l+c*a)*(l+c*a)+s*(c*c*s+s);if(u<0)return null;const h=(a-l*c-Math.sqrt(u))/(c*c+1),d=l+c*h;return Math.atan(-d/(a-h))+(h>a?Math.PI:0)}const sc=[0,2*Math.PI/3,4*Math.PI/3];function cb(r,e,t){const n=[];for(const i of sc){const s=Math.cos(i),o=Math.sin(i),a=lb(r*s+e*o,e*s-r*o,t);if(a===null||Number.isNaN(a))return null;n.push(a)}return n}function ub(r,e,t){const n=cb(r,e,t);if(!n)return null;const{f:i,e:s,rf:o}=X0,a=sc.map((l,c)=>{const u=Math.cos(l),h=Math.sin(l),d=(_,g,m)=>[_*u-g*h,_*h+g*u,m],f=-.5*rc*i;return{shoulder:d(0,f,0),elbow:d(0,f-o*Math.cos(n[c]),-o*Math.sin(n[c])),wrist:(()=>{const _=d(0,-.5*rc*s,0);return[_[0]+r,_[1]+e,_[2]+t]})()}});return{theta:n,arms:a}}function hb(r,e=0){const t=-.25+e*.37%.5,n=-.95,i=-1.32,s=[t,-.38],o=[-.2+e%3*.2,.42],a=(r%1+1)%1,l=u=>u*u*(3-2*u);if(a<.12)return{x:s[0],y:s[1],z:n+(i-n)*l(a/.12),grip:!1};if(a<.2)return{x:s[0],y:s[1],z:i,grip:!0};if(a<.32)return{x:s[0],y:s[1],z:i+(n-i)*l((a-.2)/.12),grip:!0};if(a<.55){const u=l((a-.32)/.23);return{x:s[0]+(o[0]-s[0])*u,y:s[1]+(o[1]-s[1])*u,z:n-Math.sin(u*Math.PI)*.08,grip:!0}}if(a<.67)return{x:o[0],y:o[1],z:n+(i+.08-n)*l((a-.55)/.12),grip:!0};if(a<.75)return{x:o[0],y:o[1],z:i+.08,grip:!1};const c=l((a-.75)/.25);return{x:o[0]+(s[0]-o[0])*c,y:o[1]+(s[1]-o[1])*c,z:n,grip:!1}}function fb(r){const e=new dn;e.name="delta";const t=([p,M,v])=>new F(p,v,-M),n=new Xe({color:2001125,roughness:.35,metalness:.2}),i=new Xe({color:1711135,roughness:.4,metalness:.5}),s=new $e(new nn(.62,.7,.32,6),new Xe({color:15330543,metalness:.3,roughness:.4}));s.position.y=.16,s.castShadow=!0,e.add(s);const o=[],a=[];for(let p=0;p<3;p++){const M=new $e(new fn(.07,.07,1),i);M.castShadow=!0,e.add(M),o.push(M);const v=[0,1].map(()=>{const x=new $e(new nn(.014,.014,1,8),i);return e.add(x),x});a.push(v)}const l=new dn,c=new $e(new nn(.2,.2,.05,24),new Xe({color:13225684,metalness:.8,roughness:.3}));l.add(c);for(const[p,M]of[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]]){const v=new $e(new nn(.035,.05,.12,12),n);v.position.set(p,-.09,M),l.add(v)}const u=new $e(new fn(.55,.02,.36),new Xe({color:15133164,metalness:1,roughness:.25}));u.position.y=-.16,u.visible=!1,l.add(u),e.add(l);const h=(p,M,v)=>{const x=M.clone().add(v).multiplyScalar(.5),w=v.clone().sub(M),b=w.length();return p.position.copy(x),p.scale.set(1,1,1),p.quaternion.setFromUnitVectors(new F(0,1,0),w.normalize()),b},d=new F(0,0,1),f=new F;let _=0,g=0;function m(p){const M=hb(p,g),v=ub(M.x,M.y,M.z);v&&(v.arms.forEach((x,w)=>{const b=t(x.shoulder),T=t(x.elbow),P=t(x.wrist),S=b.clone().add(T).multiplyScalar(.5),y=T.clone().sub(b);o[w].position.copy(S),o[w].scale.set(1,1,y.length()),o[w].quaternion.setFromUnitVectors(d,y.clone().normalize()),f.set(-Math.sin(sc[w]+Math.PI/2),0,Math.cos(sc[w]+Math.PI/2)).multiplyScalar(.06),a[w].forEach((D,U)=>{const V=f.clone().multiplyScalar(U?1:-1),G=h(D,T.clone().add(V),P.clone().add(V));D.scale.y=G})}),l.position.copy(t([M.x,M.y,M.z])),u.visible=M.grip)}return m(0),{group:e,update(p,M){if(!M)return;const v=_;_+=p/1.3,Math.floor(_)!==Math.floor(v)&&g++,m(_%1)}}}function db(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}const q0=r=>window.matchMedia?window.matchMedia(r).matches:!1;function Y0(){return q0("(prefers-reduced-motion: reduce)")}function $0(){return q0("(pointer: coarse)")||typeof innerWidth=="number"&&innerWidth<700}const or={hero:{p:[7.5,6,18.5],l:[.2,2.3,0]},formado:{p:[-3.5,4.8,14],l:[-1.4,2.4,0]},llenado:{p:[3.5,6.2,13.5],l:[-.6,2.6,0]},machines:{p:[11,5,11],l:[.8,2.5,0]},sellado:{p:[7.5,4.4,11.5],l:[1.4,2.6,0]},contact:{p:[3.5,7.5,17],l:[0,2.2,0]}};function pb(r,e,{webgl:t=db(),light:n=Y0(),lite:i=$0(),onBreak:s=()=>{}}={}){if(!t)return document.documentElement.classList.add("no-webgl"),null;let o;try{o=new df({canvas:r,antialias:!i,alpha:!0,powerPreference:"high-performance"})}catch{return document.documentElement.classList.add("no-webgl"),null}o.setPixelRatio(Math.min(devicePixelRatio||1,n||i?1.25:1.75)),o.outputColorSpace=xn,o.toneMapping=tf,o.toneMappingExposure=.95,o.shadowMap.enabled=!n&&!i,o.shadowMap.type=tm;const a=new _c,l=new mh(o);a.environment=l.fromScene(new WE,.04).texture;const c=new zn(36,1,.1,200),u={px:or.hero.p[0],py:or.hero.p[1],pz:or.hero.p[2],lx:or.hero.l[0],ly:or.hero.l[1],lz:or.hero.l[2]};a.add(new Vm(15134197,1709072,.6));const h=new Eh(16777215,2.4);h.position.set(6,12,9),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:60}),h.shadow.bias=-4e-4;const d=new Eh(16742963,1.2);d.position.set(-8,5,-6),a.add(h,d);const f=new $e(new vc(18,64),new w1({opacity:.4}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,a.add(f);const _=KE();_.group.traverse(N=>{var L;N.isMesh&&((L=N.material)!=null&&L.transparent)&&(N.castShadow=!1)});const g=new dn;g.add(_.group),a.add(g);const m=XE.map((N,L)=>{const le=_.parts[N],te=le.userData.home;return{g:le,home:te,from:tb(te,L)}}),p=new dn;p.position.x=-2.6,p.scale.setScalar(.8),a.add(p);const M=ob();p.add(M),M.traverse(N=>{var L;N.isMesh&&((L=N.material)!=null&&L.transparent)&&(N.castShadow=!1)});const v=new dn;v.position.set(8.6,0,0),p.add(v);for(const[N,L]of[[-1.1,-1.05],[1.1,-1.05],[-1.1,1.05],[1.1,1.05]]){const le=new $e(new fn(.12,4.4,.12),at.brushed);le.position.set(N,2.2,L),le.castShadow=!0,v.add(le)}for(const[N,L,le,te]of[[2.4,.1,0,-1.05],[2.4,.1,0,1.05],[.1,2.2,-1.1,0],[.1,2.2,1.1,0]]){const C=new $e(new fn(N,.12,L),at.brushed);C.position.set(le,4.4,te),v.add(C)}const x=new $e(new fn(4.2,.08,.62),at.rubber);x.position.set(-.9,Ft-.25,.38),v.add(x);const w=fb();w.group.position.set(0,Ft-.21+1.32+.17,0),v.add(w.group);const b=kh(M,"rollAG"),T=kh(M,"rollBG"),P=[...M.children.map(N=>({o:N,centre:{x:0,y:2.6,z:0}})),...v.children.map(N=>({o:N,centre:{x:0,y:2.4,z:0}}))].map(({o:N,centre:L},le)=>({o:N,centre:L,i:le,home:{x:N.position.x,y:N.position.y,z:N.position.z},rot:N.rotation.clone(),scale:N.scale.clone()}));let S=!1;const y=QE();y.group.visible=!1,a.add(y.group);const D=new pf(16177072,30,95);let U=0,V=0,G=n;const $=N=>Math.max(0,Math.min(1,N)),B=16,k={mode:"home",t:0};p.updateMatrixWorld(!0),P.forEach(N=>{const L=new gr().setFromObject(N.o);N.bot=Math.max(.05,N.home.y-L.min.y/p.scale.y),N.pos=new F(N.home.x,N.home.y,N.home.z),N.vel=new F,N.rr=new F,N.w=new F,N.ss=1,N.delay=0});function z(N){N.o.position.copy(N.pos),N.o.rotation.set(N.rot.x+N.rr.x,N.rot.y+N.rr.y,N.rot.z+N.rr.z);const L=Math.max(N.ss,.001);N.o.scale.set(N.scale.x*L,N.scale.y*L,N.scale.z*L)}function Y(N){if(G){p.visible=N<1;return}if(N>.12&&(k.mode==="home"||k.mode==="in"))k.mode="out",k.t=0,p.visible=!0,P.forEach(L=>{const{home:le,centre:te,i:C}=L;let X=le.x-te.x,J=le.y-te.y+.6,Q=le.z-te.z+.5;const A=Math.hypot(X,J,Q)||1;X/=A,J/=A,Q/=A;const E=5+Tn(C+21)*6;L.vel.set(X*E,J*E+3+Tn(C+9)*3,Q*E);const H=4+Tn(C+5)*6;L.w.set((Tn(C+1)-.5)*2*H,(Tn(C+2)-.5)*2*H,(Tn(C+3)-.5)*2*H),L.delay=Math.min(.12,A*.02)});else if(N===0&&(k.mode==="out"||k.mode==="gone")){const L=k.mode==="gone";k.mode="in",k.t=0,p.visible=!0,P.forEach(le=>{const te=le.i;le.from=L?{p:new F(le.home.x,le.home.y+5+Tn(te+31)*3,le.home.z),r:new F((Tn(te+1)-.5)*.6,(Tn(te+2)-.5)*.6,(Tn(te+3)-.5)*.6),s:1}:{p:le.pos.clone(),r:le.rr.clone(),s:le.ss}})}}function I(N){const L=k.mode;if(L==="home"||L==="gone")return;k.t+=N;const le=k.t;if(L==="out"){const te=Math.exp(-.6*N);P.forEach(C=>{if(le<C.delay)return;const X=C.vel;if(X.y-=B*N,X.multiplyScalar(te),C.pos.addScaledVector(X,N),C.rr.addScaledVector(C.w,N),C.pos.y<C.bot)if(C.pos.y=C.bot,X.y<-1.2)X.y=-X.y*.32,X.x*=.6,X.z*=.6,C.w.multiplyScalar(.55);else{X.y=0;const J=Math.exp(-6*N);X.x*=J,X.z*=J,C.w.multiplyScalar(J)}if(le>2.4){const J=$((le-2.4)/.7);C.ss=1-J*J*(3-2*J),C.pos.y-=N*J*1.5}z(C)}),le>3.1&&(k.mode="gone",p.visible=!1)}else if(L==="in"){let te=!0;P.forEach(C=>{const X=$((le-C.i*.025)/.9);X<1&&(te=!1);const J=W0(X),Q=C.from,A=C.home;C.pos.set(Q.p.x+(A.x-Q.p.x)*J,Q.p.y+(A.y-Q.p.y)*J,Q.p.z+(A.z-Q.p.z)*J),C.rr.copy(Q.r).multiplyScalar(1-J),C.ss=Q.s+(1-Q.s)*J,z(C)}),te&&(k.mode="home")}}function ue(){const N=G?1:rb(U);Y(N),N>.12&&!S?(S=!0,s()):N===0&&(S=!1),m.forEach(({g:L,home:le,from:te},C)=>{const X=G?1:eb(U,C,m.length);L.visible=X>0;const J=nb(X,le,te);L.position.set(J.x,J.y,J.z),L.rotation.set(J.rx,J.ry,J.rz)})}ue();const Le=document.querySelector(".jump-flash");function ke(){const N=ib(V);g.visible=N.machine,f.visible=N.machine,y.group.visible=N.field,a.background=N.field?y.sky:null,a.fog=N.field?D:null,Le&&(Le.style.opacity=String(N.flash)),document.body.classList.toggle("in-field",N.field)}let Z=null,oe=0,fe=0;r.addEventListener("pointerdown",N=>{Z={x:N.clientX,yaw:oe}}),addEventListener("pointerup",()=>{Z=null}),addEventListener("pointermove",N=>{Z&&(oe=Math.max(-.9,Math.min(.9,Z.yaw+(N.clientX-Z.x)*.004)))});function ce(){const N=innerWidth,L=innerHeight;o.setSize(N,L,!1),c.aspect=N/L,c.fov=N/L<1?58:36,N>900?c.setViewOffset(N,L,-N*.14,0,N,L):c.clearViewOffset(),c.updateProjectionMatrix()}addEventListener("resize",ce),ce();const ve=()=>e.state==="running",De=N=>{_.setTower(N),ab(M,N),N==="estop"?Vr.globalTimeline.pause():Vr.globalTimeline.resume()};e.on(De),De(e.state);const Oe=new Tf,Fe=new F;let se=!0;return document.addEventListener("visibilitychange",()=>{se=!document.hidden}),o.setAnimationLoop(()=>{const N=Math.min(Oe.getDelta(),.05);if(se){if(e.state!=="estop")if(Z||(fe+=(0-oe)*.02,fe*=.85,oe+=fe),g.rotation.y=oe,n||(_.update(N,ve()),p.visible&&ve()&&(w.update(N,!0),b&&(b.rotation.z-=N*1.6),T&&(T.rotation.z+=N*2.9)),y.group.visible&&y.update(N),I(N)),V>0){const L=Math.min(1,V),le=L<.5?L*2:(1-L)*2,te=L<.5?{p:[u.px,u.py,u.pz],l:[u.lx,u.ly,u.lz]}:jE;c.position.set(te.p[0],te.p[1]+le*le*14,te.p[2]+le*4),c.lookAt(Fe.set(te.l[0],te.l[1]+le*6,te.l[2]))}else c.position.set(u.px,u.py,u.pz),c.lookAt(Fe.set(u.lx,u.ly,u.lz));o.render(a,c)}}),{camera:c,cam:u,nbp:_,field:y,setProgress(N){U=N,G||ue()},setJump(N){V=Math.max(0,Math.min(1,N)),ke()},assemble:()=>Vr.to({},{duration:.2}),dispose(){o.setAnimationLoop(null),o.dispose()}}}function mb(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function _b(r,e,t){return e&&mb(r.prototype,e),r}/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Mn,Bl,hi,Nr,Ur,mo,K0,as,da,j0,ur,Di,Z0,J0=function(){return Mn||typeof window<"u"&&(Mn=window.gsap)&&Mn.registerPlugin&&Mn},Q0=1,ao=[],lt=[],$i=[],pa=Date.now,Vh=function(e,t){return t},gb=function(){var e=da.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,lt),i.push.apply(i,$i),lt=n,$i=i,Vh=function(o,a){return t[o](a)}},Hr=function(e,t){return~$i.indexOf(e)&&$i[$i.indexOf(e)+1][t]},ma=function(e){return!!~j0.indexOf(e)},Nn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},In=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},gl="scrollLeft",vl="scrollTop",Hh=function(){return ur&&ur.isPressed||lt.cache++},oc=function(e,t){var n=function i(s){if(s||s===0){Q0&&(hi.history.scrollRestoration="manual");var o=ur&&ur.isPressed;s=i.v=Math.round(s)||(ur&&ur.iOS?1:0),e(s),i.cacheID=lt.cache,o&&Vh("ss",s)}else(t||lt.cache!==i.cacheID||Vh("ref"))&&(i.cacheID=lt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Vn={s:gl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:oc(function(r){return arguments.length?hi.scrollTo(r,rn.sc()):hi.pageXOffset||Nr[gl]||Ur[gl]||mo[gl]||0})},rn={s:vl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Vn,sc:oc(function(r){return arguments.length?hi.scrollTo(Vn.sc(),r):hi.pageYOffset||Nr[vl]||Ur[vl]||mo[vl]||0})},Yn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Mn.utils.toArray)(e)[0]||(typeof e=="string"&&Mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},$r=function(e,t){var n=t.s,i=t.sc;ma(e)&&(e=Nr.scrollingElement||Ur);var s=lt.indexOf(e),o=i===rn.sc?1:2;!~s&&(s=lt.push(e)-1),lt[s+o]||Nn(e,"scroll",Hh);var a=lt[s+o],l=a||(lt[s+o]=oc(Hr(e,n),!0)||(ma(e)?i:oc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Mn.getProperty(e,"scrollBehavior")==="smooth"),l},Gh=function(e,t,n){var i=e,s=e,o=pa(),a=o,l=t||50,c=Math.max(500,l*3),u=function(_,g){var m=pa();g||m-o>l?(s=i,i=_,a=o,o=m):n?i+=_:i=s+(_-s)/(m-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},d=function(_){var g=a,m=s,p=pa();return(_||_===0)&&_!==i&&u(_),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-g)*1e3};return{update:u,reset:h,getVelocity:d}},$o=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Cp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},e_=function(){da=Mn.core.globals().ScrollTrigger,da&&da.core&&gb()},t_=function(e){return Mn=e||J0(),!Bl&&Mn&&typeof document<"u"&&document.body&&(hi=window,Nr=document,Ur=Nr.documentElement,mo=Nr.body,j0=[hi,Nr,Ur,mo],Mn.utils.clamp,Z0=Mn.core.context||function(){},as="onpointerenter"in mo?"pointer":"mouse",K0=Yt.isTouch=hi.matchMedia&&hi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in hi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Di=Yt.eventTypes=("ontouchstart"in Ur?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ur?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Q0=0},500),e_(),Bl=1),Bl};Vn.op=rn;lt.cache=0;var Yt=function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Bl||t_(Mn)||console.warn("Please gsap.registerPlugin(Observer)"),da||e_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,g=n.event,m=n.onDragStart,p=n.onDragEnd,M=n.onDrag,v=n.onPress,x=n.onRelease,w=n.onRight,b=n.onLeft,T=n.onUp,P=n.onDown,S=n.onChangeX,y=n.onChangeY,D=n.onChange,U=n.onToggleX,V=n.onToggleY,G=n.onHover,$=n.onHoverEnd,B=n.onMove,k=n.ignoreCheck,z=n.isNormalizer,Y=n.onGestureStart,I=n.onGestureEnd,ue=n.onWheel,Le=n.onEnable,ke=n.onDisable,Z=n.onClick,oe=n.scrollSpeed,fe=n.capture,ce=n.allowClicks,ve=n.lockAxis,De=n.onLockAxis;this.target=a=Yn(a)||Ur,this.vars=n,f&&(f=Mn.utils.toArray(f)),i=i||1e-9,s=s||0,_=_||1,oe=oe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(hi.getComputedStyle(mo).lineHeight)||22);var Oe,Fe,se,N,L,le,te,C=this,X=0,J=0,Q=n.passive||!u,A=$r(a,Vn),E=$r(a,rn),H=A(),ee=E(),ie=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Di[0]==="pointerdown",re=ma(a),me=a.ownerDocument||Nr,pe=[0,0,0],Se=[0,0,0],je=0,he=function(){return je=pa()},ge=function(Ue,tt){return(C.event=Ue)&&f&&~f.indexOf(Ue.target)||tt&&ie&&Ue.pointerType!=="touch"||k&&k(Ue,tt)},He=function(){C._vx.reset(),C._vy.reset(),Fe.pause(),h&&h(C)},Ve=function(){var Ue=C.deltaX=Cp(pe),tt=C.deltaY=Cp(Se),Te=Math.abs(Ue)>=i,Ze=Math.abs(tt)>=i;D&&(Te||Ze)&&D(C,Ue,tt,pe,Se),Te&&(w&&C.deltaX>0&&w(C),b&&C.deltaX<0&&b(C),S&&S(C),U&&C.deltaX<0!=X<0&&U(C),X=C.deltaX,pe[0]=pe[1]=pe[2]=0),Ze&&(P&&C.deltaY>0&&P(C),T&&C.deltaY<0&&T(C),y&&y(C),V&&C.deltaY<0!=J<0&&V(C),J=C.deltaY,Se[0]=Se[1]=Se[2]=0),(N||se)&&(B&&B(C),se&&(M(C),se=!1),N=!1),le&&!(le=!1)&&De&&De(C),L&&(ue(C),L=!1),Oe=0},Re=function(Ue,tt,Te){pe[Te]+=Ue,Se[Te]+=tt,C._vx.update(Ue),C._vy.update(tt),c?Oe||(Oe=requestAnimationFrame(Ve)):Ve()},et=function(Ue,tt){ve&&!te&&(C.axis=te=Math.abs(Ue)>Math.abs(tt)?"x":"y",le=!0),te!=="y"&&(pe[2]+=Ue,C._vx.update(Ue,!0)),te!=="x"&&(Se[2]+=tt,C._vy.update(tt,!0)),c?Oe||(Oe=requestAnimationFrame(Ve)):Ve()},We=function(Ue){if(!ge(Ue,1)){Ue=$o(Ue,u);var tt=Ue.clientX,Te=Ue.clientY,Ze=tt-C.x,Be=Te-C.y,Ke=C.isDragging;C.x=tt,C.y=Te,(Ke||Math.abs(C.startX-tt)>=s||Math.abs(C.startY-Te)>=s)&&(M&&(se=!0),Ke||(C.isDragging=!0),et(Ze,Be),Ke||m&&m(C))}},mt=C.onPress=function(Ae){ge(Ae,1)||Ae&&Ae.button||(C.axis=te=null,Fe.pause(),C.isPressed=!0,Ae=$o(Ae),X=J=0,C.startX=C.x=Ae.clientX,C.startY=C.y=Ae.clientY,C._vx.reset(),C._vy.reset(),Nn(z?a:me,Di[1],We,Q,!0),C.deltaX=C.deltaY=0,v&&v(C))},O=C.onRelease=function(Ae){if(!ge(Ae,1)){In(z?a:me,Di[1],We,!0);var Ue=!isNaN(C.y-C.startY),tt=C.isDragging,Te=tt&&(Math.abs(C.x-C.startX)>3||Math.abs(C.y-C.startY)>3),Ze=$o(Ae);!Te&&Ue&&(C._vx.reset(),C._vy.reset(),u&&ce&&Mn.delayedCall(.08,function(){if(pa()-je>300&&!Ae.defaultPrevented){if(Ae.target.click)Ae.target.click();else if(me.createEvent){var Be=me.createEvent("MouseEvents");Be.initMouseEvent("click",!0,!0,hi,1,Ze.screenX,Ze.screenY,Ze.clientX,Ze.clientY,!1,!1,!1,!1,0,null),Ae.target.dispatchEvent(Be)}}})),C.isDragging=C.isGesturing=C.isPressed=!1,h&&tt&&!z&&Fe.restart(!0),p&&tt&&p(C),x&&x(C,Te)}},Me=function(Ue){return Ue.touches&&Ue.touches.length>1&&(C.isGesturing=!0)&&Y(Ue,C.isDragging)},ne=function(){return(C.isGesturing=!1)||I(C)},ae=function(Ue){if(!ge(Ue)){var tt=A(),Te=E();Re((tt-H)*oe,(Te-ee)*oe,1),H=tt,ee=Te,h&&Fe.restart(!0)}},xe=function(Ue){if(!ge(Ue)){Ue=$o(Ue,u),ue&&(L=!0);var tt=(Ue.deltaMode===1?l:Ue.deltaMode===2?hi.innerHeight:1)*_;Re(Ue.deltaX*tt,Ue.deltaY*tt,0),h&&!z&&Fe.restart(!0)}},Ee=function(Ue){if(!ge(Ue)){var tt=Ue.clientX,Te=Ue.clientY,Ze=tt-C.x,Be=Te-C.y;C.x=tt,C.y=Te,N=!0,h&&Fe.restart(!0),(Ze||Be)&&et(Ze,Be)}},qe=function(Ue){C.event=Ue,G(C)},gt=function(Ue){C.event=Ue,$(C)},Ht=function(Ue){return ge(Ue)||$o(Ue,u)&&Z(C)};Fe=C._dc=Mn.delayedCall(d||.25,He).pause(),C.deltaX=C.deltaY=0,C._vx=Gh(0,50,!0),C._vy=Gh(0,50,!0),C.scrollX=A,C.scrollY=E,C.isDragging=C.isGesturing=C.isPressed=!1,Z0(this),C.enable=function(Ae){return C.isEnabled||(Nn(re?me:a,"scroll",Hh),o.indexOf("scroll")>=0&&Nn(re?me:a,"scroll",ae,Q,fe),o.indexOf("wheel")>=0&&Nn(a,"wheel",xe,Q,fe),(o.indexOf("touch")>=0&&K0||o.indexOf("pointer")>=0)&&(Nn(a,Di[0],mt,Q,fe),Nn(me,Di[2],O),Nn(me,Di[3],O),ce&&Nn(a,"click",he,!0,!0),Z&&Nn(a,"click",Ht),Y&&Nn(me,"gesturestart",Me),I&&Nn(me,"gestureend",ne),G&&Nn(a,as+"enter",qe),$&&Nn(a,as+"leave",gt),B&&Nn(a,as+"move",Ee)),C.isEnabled=!0,Ae&&Ae.type&&mt(Ae),Le&&Le(C)),C},C.disable=function(){C.isEnabled&&(ao.filter(function(Ae){return Ae!==C&&ma(Ae.target)}).length||In(re?me:a,"scroll",Hh),C.isPressed&&(C._vx.reset(),C._vy.reset(),In(z?a:me,Di[1],We,!0)),In(re?me:a,"scroll",ae,fe),In(a,"wheel",xe,fe),In(a,Di[0],mt,fe),In(me,Di[2],O),In(me,Di[3],O),In(a,"click",he,!0),In(a,"click",Ht),In(me,"gesturestart",Me),In(me,"gestureend",ne),In(a,as+"enter",qe),In(a,as+"leave",gt),In(a,as+"move",Ee),C.isEnabled=C.isPressed=C.isDragging=!1,ke&&ke(C))},C.kill=C.revert=function(){C.disable();var Ae=ao.indexOf(C);Ae>=0&&ao.splice(Ae,1),ur===C&&(ur=0)},ao.push(C),z&&ma(a)&&(ur=C),C.enable(g)},_b(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Yt.version="3.12.5";Yt.create=function(r){return new Yt(r)};Yt.register=t_;Yt.getAll=function(){return ao.slice()};Yt.getById=function(r){return ao.filter(function(e){return e.vars.id===r})[0]};J0()&&Mn.registerPlugin(Yt);/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Ie,to,dt,Bt,Ni,Nt,n_,ac,Na,_a,na,xl,bn,Tc,Wh,Fn,Rp,Pp,no,i_,yu,r_,On,Xh,s_,o_,Cr,qh,Gf,_o,Wf,lc,Yh,Mu,yl=1,wn=Date.now,Su=wn(),wi=0,ia=0,Lp=function(e,t,n){var i=ai(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Dp=function(e,t){return t&&(!ai(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},vb=function r(){return ia&&requestAnimationFrame(r)},Ip=function(){return Tc=1},Np=function(){return Tc=0},zi=function(e){return e},ra=function(e){return Math.round(e*1e5)/1e5||0},a_=function(){return typeof window<"u"},l_=function(){return Ie||a_()&&(Ie=window.gsap)&&Ie.registerPlugin&&Ie},Rs=function(e){return!!~n_.indexOf(e)},c_=function(e){return(e==="Height"?Wf:dt["inner"+e])||Ni["client"+e]||Nt["client"+e]},u_=function(e){return Hr(e,"getBoundingClientRect")||(Rs(e)?function(){return Gl.width=dt.innerWidth,Gl.height=Wf,Gl}:function(){return lr(e)})},xb=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Hr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?c_(s):e["client"+s])||0}},yb=function(e,t){return!t||~$i.indexOf(e)?u_(e):function(){return Gl}},Xi=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Hr(e,n))?o()-u_(e)()[s]:Rs(e)?(Ni[n]||Nt[n])-c_(i):e[n]-e["offset"+i])},Ml=function(e,t){for(var n=0;n<no.length;n+=3)(!t||~t.indexOf(no[n+1]))&&e(no[n],no[n+1],no[n+2])},ai=function(e){return typeof e=="string"},Hn=function(e){return typeof e=="function"},sa=function(e){return typeof e=="number"},ls=function(e){return typeof e=="object"},Ko=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Eu=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},Qs=Math.abs,h_="left",f_="top",Xf="right",qf="bottom",ys="width",Ms="height",ga="Right",va="Left",xa="Top",ya="Bottom",Zt="padding",Mi="margin",Lo="Width",Yf="Height",tn="px",Si=function(e){return dt.getComputedStyle(e)},Mb=function(e){var t=Si(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Up=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},lr=function(e,t){var n=t&&Si(e)[Wh]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ie.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},cc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},d_=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Sb=function(e){return function(t){return Ie.utils.snap(d_(e),t)}},$f=function(e){var t=Ie.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Eb=function(e){return function(t,n){return $f(d_(e))(t,n.direction)}},Sl=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},un=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},cn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},El=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Op={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},bl={toggleActions:"play",anticipatePin:0},uc={top:0,left:0,center:.5,bottom:1,right:1},zl=function(e,t){if(ai(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in uc?uc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Tl=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,_=Bt.createElement("div"),g=Rs(n)||Hr(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=g?Nt:n,M=e.indexOf("start")!==-1,v=M?c:u,x="border-color:"+v+";font-size:"+h+";color:"+v+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(x+=(i===rn?Xf:qf)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=M,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=x,_.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(_,p.children[0]):p.appendChild(_),_._offset=_["offset"+i.op.d2],kl(_,0,i,M),_},kl=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Lo]=1,s["border"+a+Lo]=0,s[n.p]=t+"px",Ie.set(e,s)},ot=[],$h={},Ua,Fp=function(){return wn()-wi>34&&(Ua||(Ua=requestAnimationFrame(dr)))},eo=function(){(!On||!On.isPressed||On.startX>Nt.clientWidth)&&(lt.cache++,On?Ua||(Ua=requestAnimationFrame(dr)):dr(),wi||Ls("scrollStart"),wi=wn())},bu=function(){o_=dt.innerWidth,s_=dt.innerHeight},oa=function(){lt.cache++,!bn&&!r_&&!Bt.fullscreenElement&&!Bt.webkitFullscreenElement&&(!Xh||o_!==dt.innerWidth||Math.abs(dt.innerHeight-s_)>dt.innerHeight*.25)&&ac.restart(!0)},Ps={},bb=[],p_=function r(){return cn(it,"scrollEnd",r)||ps(!0)},Ls=function(e){return Ps[e]&&Ps[e].map(function(t){return t()})||bb},oi=[],m_=function(e){for(var t=0;t<oi.length;t+=5)(!e||oi[t+4]&&oi[t+4].query===e)&&(oi[t].style.cssText=oi[t+1],oi[t].getBBox&&oi[t].setAttribute("transform",oi[t+2]||""),oi[t+3].uncache=1)},Kf=function(e,t){var n;for(Fn=0;Fn<ot.length;Fn++)n=ot[Fn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));lc=!0,t&&m_(t),t||Ls("revert")},__=function(e,t){lt.cache++,(t||!Bn)&&lt.forEach(function(n){return Hn(n)&&n.cacheID++&&(n.rec=0)}),ai(e)&&(dt.history.scrollRestoration=Gf=e)},Bn,Ss=0,Bp,Tb=function(){if(Bp!==Ss){var e=Bp=Ss;requestAnimationFrame(function(){return e===Ss&&ps(!0)})}},g_=function(){Nt.appendChild(_o),Wf=!On&&_o.offsetHeight||dt.innerHeight,Nt.removeChild(_o)},zp=function(e){return Na(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ps=function(e,t){if(wi&&!e&&!lc){un(it,"scrollEnd",p_);return}g_(),Bn=it.isRefreshing=!0,lt.forEach(function(i){return Hn(i)&&++i.cacheID&&(i.rec=i())});var n=Ls("refreshInit");i_&&it.sort(),t||Kf(),lt.forEach(function(i){Hn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ot.slice(0).forEach(function(i){return i.refresh()}),lc=!1,ot.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Yh=1,zp(!0),ot.forEach(function(i){var s=Xi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),zp(!1),Yh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),lt.forEach(function(i){Hn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),__(Gf,1),ac.pause(),Ss++,Bn=2,dr(2),ot.forEach(function(i){return Hn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Bn=it.isRefreshing=!1,Ls("refresh")},Kh=0,Vl=1,Ma,dr=function(e){if(e===2||!Bn&&!lc){it.isUpdating=!0,Ma&&Ma.update(0);var t=ot.length,n=wn(),i=n-Su>=50,s=t&&ot[0].scroll();if(Vl=Kh>s?-1:1,Bn||(Kh=s),i&&(wi&&!Tc&&n-wi>200&&(wi=0,Ls("scrollEnd")),na=Su,Su=n),Vl<0){for(Fn=t;Fn-- >0;)ot[Fn]&&ot[Fn].update(0,i);Vl=1}else for(Fn=0;Fn<t;Fn++)ot[Fn]&&ot[Fn].update(0,i);it.isUpdating=!1}Ua=0},jh=[h_,f_,qf,Xf,Mi+ya,Mi+ga,Mi+xa,Mi+va,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Hl=jh.concat([ys,Ms,"boxSizing","max"+Lo,"max"+Yf,"position",Mi,Zt,Zt+xa,Zt+ga,Zt+ya,Zt+va]),wb=function(e,t,n){go(n);var i=e._gsap;if(i.spacerIsNative)go(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Tu=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=jh.length,o=t.style,a=e.style,l;s--;)l=jh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[qf]=a[Xf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ys]=cc(e,Vn)+tn,o[Ms]=cc(e,rn)+tn,o[Zt]=a[Mi]=a[f_]=a[h_]="0",go(i),a[ys]=a["max"+Lo]=n[ys],a[Ms]=a["max"+Yf]=n[Ms],a[Zt]=n[Zt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ab=/([A-Z])/g,go=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Ie.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Ab,"-$1").toLowerCase())}},wl=function(e){for(var t=Hl.length,n=e.style,i=[],s=0;s<t;s++)i.push(Hl[s],n[Hl[s]]);return i.t=e,i},Cb=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Gl={left:0,top:0},kp=function(e,t,n,i,s,o,a,l,c,u,h,d,f,_){Hn(e)&&(e=e(l)),ai(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?zl("0"+e.substr(3),n):0));var g=f?f.time():0,m,p,M;if(f&&f.seek(0),isNaN(e)||(e=+e),sa(e))f&&(e=Ie.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&kl(a,n,i,!0);else{Hn(t)&&(t=t(l));var v=(e||"0").split(" "),x,w,b,T;M=Yn(t,l)||Nt,x=lr(M)||{},(!x||!x.left&&!x.top)&&Si(M).display==="none"&&(T=M.style.display,M.style.display="block",x=lr(M),T?M.style.display=T:M.style.removeProperty("display")),w=zl(v[0],x[i.d]),b=zl(v[1]||"0",n),e=x[i.p]-c[i.p]-u+w+s-b,a&&kl(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(_&&(l[_]=e||-.001,e<0&&(e=0)),o){var P=e+n,S=o._isStart;m="scroll"+i.d2,kl(o,P,i,S&&P>20||!S&&(h?Math.max(Nt[m],Ni[m]):o.parentNode[m])<=P+1),h&&(c=lr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+tn))}return f&&M&&(m=lr(M),f.seek(d),p=lr(M),f._caScrollDist=m[i.p]-p[i.p],e=e/f._caScrollDist*d),f&&f.seek(g),f?e:Math.round(e)},Rb=/(webkit|moz|length|cssText|inset)/i,Vp=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Nt){e._stOrig=s.cssText,a=Si(e);for(o in a)!+o&&!Rb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Ie.core.getCache(e).uncache=1,t.appendChild(e)}},v_=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Al=function(e,t,n){var i={};i[t.p]="+="+n,Ie.set(e,i)},Hp=function(e,t){var n=$r(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,_={};c=c||n();var g=v_(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=_,_[i]=function(){return g(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){lt.cache++,o.tween&&dr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Ie.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},un(e,"wheel",n.wheelHandler),it.isTouch&&un(e,"touchmove",n.wheelHandler),s},it=function(){function r(t,n){to||r.register(Ie)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),qh(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ia){this.update=this.refresh=this.kill=zi;return}n=Up(ai(n)||sa(n)||n.nodeType?{trigger:n}:n,bl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,_=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,M=s.onSnapComplete,v=s.once,x=s.snap,w=s.pinReparent,b=s.pinSpacer,T=s.containerAnimation,P=s.fastScrollEnd,S=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Vn:rn,D=!h&&h!==0,U=Yn(n.scroller||dt),V=Ie.core.getCache(U),G=Rs(U),$=("pinType"in n?n.pinType:Hr(U,"pinType")||G&&"fixed")==="fixed",B=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=D&&n.toggleActions.split(" "),z="markers"in n?n.markers:bl.markers,Y=G?0:parseFloat(Si(U)["border"+y.p2+Lo])||0,I=this,ue=n.onRefreshInit&&function(){return n.onRefreshInit(I)},Le=xb(U,G,y),ke=yb(U,G),Z=0,oe=0,fe=0,ce=$r(U,y),ve,De,Oe,Fe,se,N,L,le,te,C,X,J,Q,A,E,H,ee,ie,re,me,pe,Se,je,he,ge,He,Ve,Re,et,We,mt,O,Me,ne,ae,xe,Ee,qe,gt;if(I._startClamp=I._endClamp=!1,I._dir=y,m*=45,I.scroller=U,I.scroll=T?T.time.bind(T):ce,Fe=ce(),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(i_=1,n.refreshPriority===-9999&&(Ma=I)),V.tweenScroll=V.tweenScroll||{top:Hp(U,rn),left:Hp(U,Vn)},I.tweenTo=ve=V.tweenScroll[y.p],I.scrubDuration=function(Te){Me=sa(Te)&&Te,Me?O?O.duration(Te):O=Ie.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Me,paused:!0,onComplete:function(){return p&&p(I)}}):(O&&O.progress(1).kill(),O=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(h),We=0,l||(l=i.vars.id)),x&&((!ls(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Nt.style&&Ie.set(G?[Nt,Ni]:U,{scrollBehavior:"auto"}),lt.forEach(function(Te){return Hn(Te)&&Te.target===(G?Bt.scrollingElement||Ni:U)&&(Te.smooth=!1)}),Oe=Hn(x.snapTo)?x.snapTo:x.snapTo==="labels"?Sb(i):x.snapTo==="labelsDirectional"?Eb(i):x.directional!==!1?function(Te,Ze){return $f(x.snapTo)(Te,wn()-oe<500?0:Ze.direction)}:Ie.utils.snap(x.snapTo),ne=x.duration||{min:.1,max:2},ne=ls(ne)?_a(ne.min,ne.max):_a(ne,ne),ae=Ie.delayedCall(x.delay||Me/2||.1,function(){var Te=ce(),Ze=wn()-oe<500,Be=ve.tween;if((Ze||Math.abs(I.getVelocity())<10)&&!Be&&!Tc&&Z!==Te){var Ke=(Te-N)/A,Xt=i&&!D?i.totalProgress():Ke,st=Ze?0:(Xt-mt)/(wn()-na)*1e3||0,Pt=Ie.utils.clamp(-Ke,1-Ke,Qs(st/2)*st/.185),en=Ke+(x.inertia===!1?0:Pt),At,Ct,yt=x,ti=yt.onStart,Dt=yt.onInterrupt,Dn=yt.onComplete;if(At=Oe(en,I),sa(At)||(At=en),Ct=Math.round(N+At*A),Te<=L&&Te>=N&&Ct!==Te){if(Be&&!Be._initted&&Be.data<=Qs(Ct-Te))return;x.inertia===!1&&(Pt=At-Ke),ve(Ct,{duration:ne(Qs(Math.max(Qs(en-Xt),Qs(At-Xt))*.185/st/.05||0)),ease:x.ease||"power3",data:Qs(Ct-Te),onInterrupt:function(){return ae.restart(!0)&&Dt&&Dt(I)},onComplete:function(){I.update(),Z=ce(),i&&(O?O.resetTo("totalProgress",At,i._tTime/i._tDur):i.progress(At)),We=mt=i&&!D?i.totalProgress():I.progress,M&&M(I),Dn&&Dn(I)}},Te,Pt*A,Ct-Te-Pt*A),ti&&ti(I,ve.tween)}}else I.isActive&&Z!==Te&&ae.restart(!0)}).pause()),l&&($h[l]=I),d=I.trigger=Yn(d||f!==!0&&f),gt=d&&d._gsap&&d._gsap.stRevert,gt&&(gt=gt(I)),f=f===!0?d:Yn(f),ai(a)&&(a={targets:d,className:a}),f&&(_===!1||_===Mi||(_=!_&&f.parentNode&&f.parentNode.style&&Si(f.parentNode).display==="flex"?!1:Zt),I.pin=f,De=Ie.core.getCache(f),De.spacer?E=De.pinState:(b&&(b=Yn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),De.spacerIsNative=!!b,b&&(De.spacerState=wl(b))),De.spacer=ie=b||Bt.createElement("div"),ie.classList.add("pin-spacer"),l&&ie.classList.add("pin-spacer-"+l),De.pinState=E=wl(f)),n.force3D!==!1&&Ie.set(f,{force3D:!0}),I.spacer=ie=De.spacer,et=Si(f),he=et[_+y.os2],me=Ie.getProperty(f),pe=Ie.quickSetter(f,y.a,tn),Tu(f,ie,et),ee=wl(f)),z){J=ls(z)?Up(z,Op):Op,C=Tl("scroller-start",l,U,y,J,0),X=Tl("scroller-end",l,U,y,J,0,C),re=C["offset"+y.op.d2];var Ht=Yn(Hr(U,"content")||U);le=this.markerStart=Tl("start",l,Ht,y,J,re,0,T),te=this.markerEnd=Tl("end",l,Ht,y,J,re,0,T),T&&(qe=Ie.quickSetter([le,te],y.a,tn)),!$&&!($i.length&&Hr(U,"fixedMarkers")===!0)&&(Mb(G?Nt:U),Ie.set([C,X],{force3D:!0}),He=Ie.quickSetter(C,y.a,tn),Re=Ie.quickSetter(X,y.a,tn))}if(T){var Ae=T.vars.onUpdate,Ue=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){I.update(0,0,1),Ae&&Ae.apply(T,Ue||[])})}if(I.previous=function(){return ot[ot.indexOf(I)-1]},I.next=function(){return ot[ot.indexOf(I)+1]},I.revert=function(Te,Ze){if(!Ze)return I.kill(!0);var Be=Te!==!1||!I.enabled,Ke=bn;Be!==I.isReverted&&(Be&&(xe=Math.max(ce(),I.scroll.rec||0),fe=I.progress,Ee=i&&i.progress()),le&&[le,te,C,X].forEach(function(Xt){return Xt.style.display=Be?"none":"block"}),Be&&(bn=I,I.update(Be)),f&&(!w||!I.isActive)&&(Be?wb(f,ie,E):Tu(f,ie,Si(f),ge)),Be||I.update(Be),bn=Ke,I.isReverted=Be)},I.refresh=function(Te,Ze,Be,Ke){if(!((bn||!I.enabled)&&!Ze)){if(f&&Te&&wi){un(r,"scrollEnd",p_);return}!Bn&&ue&&ue(I),bn=I,ve.tween&&!Be&&(ve.tween.kill(),ve.tween=0),O&&O.pause(),g&&i&&i.revert({kill:!1}).invalidate(),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var Xt=Le(),st=ke(),Pt=T?T.duration():Xi(U,y),en=A<=.01,At=0,Ct=Ke||0,yt=ls(Be)?Be.end:n.end,ti=n.endTrigger||d,Dt=ls(Be)?Be.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),Dn=I.pinnedContainer=n.pinnedContainer&&Yn(n.pinnedContainer,I),R=d&&Math.max(0,ot.indexOf(I))||0,W=R,K,j,q,de,_e,be,Pe,Ye,Je,Ne,Qe,vt,Mt;for(z&&ls(Be)&&(vt=Ie.getProperty(C,y.p),Mt=Ie.getProperty(X,y.p));W--;)be=ot[W],be.end||be.refresh(0,1)||(bn=I),Pe=be.pin,Pe&&(Pe===d||Pe===f||Pe===Dn)&&!be.isReverted&&(Ne||(Ne=[]),Ne.unshift(be),be.revert(!0,!0)),be!==ot[W]&&(R--,W--);for(Hn(Dt)&&(Dt=Dt(I)),Dt=Lp(Dt,"start",I),N=kp(Dt,d,Xt,y,ce(),le,C,I,st,Y,$,Pt,T,I._startClamp&&"_startClamp")||(f?-.001:0),Hn(yt)&&(yt=yt(I)),ai(yt)&&!yt.indexOf("+=")&&(~yt.indexOf(" ")?yt=(ai(Dt)?Dt.split(" ")[0]:"")+yt:(At=zl(yt.substr(2),Xt),yt=ai(Dt)?Dt:(T?Ie.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,N):N)+At,ti=d)),yt=Lp(yt,"end",I),L=Math.max(N,kp(yt||(ti?"100% 0":Pt),ti,Xt,y,ce()+At,te,X,I,st,Y,$,Pt,T,I._endClamp&&"_endClamp"))||-.001,At=0,W=R;W--;)be=ot[W],Pe=be.pin,Pe&&be.start-be._pinPush<=N&&!T&&be.end>0&&(K=be.end-(I._startClamp?Math.max(0,be.start):be.start),(Pe===d&&be.start-be._pinPush<N||Pe===Dn)&&isNaN(Dt)&&(At+=K*(1-be.progress)),Pe===f&&(Ct+=K));if(N+=At,L+=At,I._startClamp&&(I._startClamp+=At),I._endClamp&&!Bn&&(I._endClamp=L||-.001,L=Math.min(L,Xi(U,y))),A=L-N||(N-=.01)&&.001,en&&(fe=Ie.utils.clamp(0,1,Ie.utils.normalize(N,L,xe))),I._pinPush=Ct,le&&At&&(K={},K[y.a]="+="+At,Dn&&(K[y.p]="-="+ce()),Ie.set([le,te],K)),f&&!(Yh&&I.end>=Xi(U,y)))K=Si(f),de=y===rn,q=ce(),Se=parseFloat(me(y.a))+Ct,!Pt&&L>1&&(Qe=(G?Bt.scrollingElement||Ni:U).style,Qe={style:Qe,value:Qe["overflow"+y.a.toUpperCase()]},G&&Si(Nt)["overflow"+y.a.toUpperCase()]!=="scroll"&&(Qe.style["overflow"+y.a.toUpperCase()]="scroll")),Tu(f,ie,K),ee=wl(f),j=lr(f,!0),Ye=$&&$r(U,de?Vn:rn)(),_?(ge=[_+y.os2,A+Ct+tn],ge.t=ie,W=_===Zt?cc(f,y)+A+Ct:0,W&&(ge.push(y.d,W+tn),ie.style.flexBasis!=="auto"&&(ie.style.flexBasis=W+tn)),go(ge),Dn&&ot.forEach(function(Kt){Kt.pin===Dn&&Kt.vars.pinSpacing!==!1&&(Kt._subPinOffset=!0)}),$&&ce(xe)):(W=cc(f,y),W&&ie.style.flexBasis!=="auto"&&(ie.style.flexBasis=W+tn)),$&&(_e={top:j.top+(de?q-N:Ye)+tn,left:j.left+(de?Ye:q-N)+tn,boxSizing:"border-box",position:"fixed"},_e[ys]=_e["max"+Lo]=Math.ceil(j.width)+tn,_e[Ms]=_e["max"+Yf]=Math.ceil(j.height)+tn,_e[Mi]=_e[Mi+xa]=_e[Mi+ga]=_e[Mi+ya]=_e[Mi+va]="0",_e[Zt]=K[Zt],_e[Zt+xa]=K[Zt+xa],_e[Zt+ga]=K[Zt+ga],_e[Zt+ya]=K[Zt+ya],_e[Zt+va]=K[Zt+va],H=Cb(E,_e,w),Bn&&ce(0)),i?(Je=i._initted,yu(1),i.render(i.duration(),!0,!0),je=me(y.a)-Se+A+Ct,Ve=Math.abs(A-je)>1,$&&Ve&&H.splice(H.length-2,2),i.render(0,!0,!0),Je||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),yu(0)):je=A,Qe&&(Qe.value?Qe.style["overflow"+y.a.toUpperCase()]=Qe.value:Qe.style.removeProperty("overflow-"+y.a));else if(d&&ce()&&!T)for(j=d.parentNode;j&&j!==Nt;)j._pinOffset&&(N-=j._pinOffset,L-=j._pinOffset),j=j.parentNode;Ne&&Ne.forEach(function(Kt){return Kt.revert(!1,!0)}),I.start=N,I.end=L,Fe=se=Bn?xe:ce(),!T&&!Bn&&(Fe<xe&&ce(xe),I.scroll.rec=0),I.revert(!1,!0),oe=wn(),ae&&(Z=-1,ae.restart(!0)),bn=0,i&&D&&(i._initted||Ee)&&i.progress()!==Ee&&i.progress(Ee||0,!0).render(i.time(),!0,!0),(en||fe!==I.progress||T||g)&&(i&&!D&&i.totalProgress(T&&N<-.001&&!fe?Ie.utils.normalize(N,L,0):fe,!0),I.progress=en||(Fe-N)/A===fe?0:fe),f&&_&&(ie._pinOffset=Math.round(I.progress*je)),O&&O.invalidate(),isNaN(vt)||(vt-=Ie.getProperty(C,y.p),Mt-=Ie.getProperty(X,y.p),Al(C,y,vt),Al(le,y,vt-(Ke||0)),Al(X,y,Mt),Al(te,y,Mt-(Ke||0))),en&&!Bn&&I.update(),u&&!Bn&&!Q&&(Q=!0,u(I),Q=!1)}},I.getVelocity=function(){return(ce()-se)/(wn()-na)*1e3||0},I.endAnimation=function(){Ko(I.callbackAnimation),i&&(O?O.progress(1):i.paused()?D||Ko(i,I.direction<0,1):Ko(i,i.reversed()))},I.labelToScroll=function(Te){return i&&i.labels&&(N||I.refresh()||N)+i.labels[Te]/i.duration()*A||0},I.getTrailing=function(Te){var Ze=ot.indexOf(I),Be=I.direction>0?ot.slice(0,Ze).reverse():ot.slice(Ze+1);return(ai(Te)?Be.filter(function(Ke){return Ke.vars.preventOverlaps===Te}):Be).filter(function(Ke){return I.direction>0?Ke.end<=N:Ke.start>=L})},I.update=function(Te,Ze,Be){if(!(T&&!Be&&!Te)){var Ke=Bn===!0?xe:I.scroll(),Xt=Te?0:(Ke-N)/A,st=Xt<0?0:Xt>1?1:Xt||0,Pt=I.progress,en,At,Ct,yt,ti,Dt,Dn,R;if(Ze&&(se=Fe,Fe=T?ce():Ke,x&&(mt=We,We=i&&!D?i.totalProgress():st)),m&&f&&!bn&&!yl&&wi&&(!st&&N<Ke+(Ke-se)/(wn()-na)*m?st=1e-4:st===1&&L>Ke+(Ke-se)/(wn()-na)*m&&(st=.9999)),st!==Pt&&I.enabled){if(en=I.isActive=!!st&&st<1,At=!!Pt&&Pt<1,Dt=en!==At,ti=Dt||!!st!=!!Pt,I.direction=st>Pt?1:-1,I.progress=st,ti&&!bn&&(Ct=st&&!Pt?0:st===1?1:Pt===1?2:3,D&&(yt=!Dt&&k[Ct+1]!=="none"&&k[Ct+1]||k[Ct],R=i&&(yt==="complete"||yt==="reset"||yt in i))),S&&(Dt||R)&&(R||h||!i)&&(Hn(S)?S(I):I.getTrailing(S).forEach(function(q){return q.endAnimation()})),D||(O&&!bn&&!yl?(O._dp._time-O._start!==O._time&&O.render(O._dp._time-O._start),O.resetTo?O.resetTo("totalProgress",st,i._tTime/i._tDur):(O.vars.totalProgress=st,O.invalidate().restart())):i&&i.totalProgress(st,!!(bn&&(oe||Te)))),f){if(Te&&_&&(ie.style[_+y.os2]=he),!$)pe(ra(Se+je*st));else if(ti){if(Dn=!Te&&st>Pt&&L+1>Ke&&Ke+1>=Xi(U,y),w)if(!Te&&(en||Dn)){var W=lr(f,!0),K=Ke-N;Vp(f,Nt,W.top+(y===rn?K:0)+tn,W.left+(y===rn?0:K)+tn)}else Vp(f,ie);go(en||Dn?H:ee),Ve&&st<1&&en||pe(Se+(st===1&&!Dn?je:0))}}x&&!ve.tween&&!bn&&!yl&&ae.restart(!0),a&&(Dt||v&&st&&(st<1||!Mu))&&Na(a.targets).forEach(function(q){return q.classList[en||v?"add":"remove"](a.className)}),o&&!D&&!Te&&o(I),ti&&!bn?(D&&(R&&(yt==="complete"?i.pause().totalProgress(1):yt==="reset"?i.restart(!0).pause():yt==="restart"?i.restart(!0):i[yt]()),o&&o(I)),(Dt||!Mu)&&(c&&Dt&&Eu(I,c),B[Ct]&&Eu(I,B[Ct]),v&&(st===1?I.kill(!1,1):B[Ct]=0),Dt||(Ct=st===1?1:3,B[Ct]&&Eu(I,B[Ct]))),P&&!en&&Math.abs(I.getVelocity())>(sa(P)?P:2500)&&(Ko(I.callbackAnimation),O?O.progress(1):Ko(i,yt==="reverse"?1:!st,1))):D&&o&&!bn&&o(I)}if(Re){var j=T?Ke/T.duration()*(T._caScrollDist||0):Ke;He(j+(C._isFlipped?1:0)),Re(j)}qe&&qe(-Ke/T.duration()*(T._caScrollDist||0))}},I.enable=function(Te,Ze){I.enabled||(I.enabled=!0,un(U,"resize",oa),G||un(U,"scroll",eo),ue&&un(r,"refreshInit",ue),Te!==!1&&(I.progress=fe=0,Fe=se=Z=ce()),Ze!==!1&&I.refresh())},I.getTween=function(Te){return Te&&ve?ve.tween:O},I.setPositions=function(Te,Ze,Be,Ke){if(T){var Xt=T.scrollTrigger,st=T.duration(),Pt=Xt.end-Xt.start;Te=Xt.start+Pt*Te/st,Ze=Xt.start+Pt*Ze/st}I.refresh(!1,!1,{start:Dp(Te,Be&&!!I._startClamp),end:Dp(Ze,Be&&!!I._endClamp)},Ke),I.update()},I.adjustPinSpacing=function(Te){if(ge&&Te){var Ze=ge.indexOf(y.d)+1;ge[Ze]=parseFloat(ge[Ze])+Te+tn,ge[1]=parseFloat(ge[1])+Te+tn,go(ge)}},I.disable=function(Te,Ze){if(I.enabled&&(Te!==!1&&I.revert(!0,!0),I.enabled=I.isActive=!1,Ze||O&&O.pause(),xe=0,De&&(De.uncache=1),ue&&cn(r,"refreshInit",ue),ae&&(ae.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!G)){for(var Be=ot.length;Be--;)if(ot[Be].scroller===U&&ot[Be]!==I)return;cn(U,"resize",oa),G||cn(U,"scroll",eo)}},I.kill=function(Te,Ze){I.disable(Te,Ze),O&&!Ze&&O.kill(),l&&delete $h[l];var Be=ot.indexOf(I);Be>=0&&ot.splice(Be,1),Be===Fn&&Vl>0&&Fn--,Be=0,ot.forEach(function(Ke){return Ke.scroller===I.scroller&&(Be=1)}),Be||Bn||(I.scroll.rec=0),i&&(i.scrollTrigger=null,Te&&i.revert({kill:!1}),Ze||i.kill()),le&&[le,te,C,X].forEach(function(Ke){return Ke.parentNode&&Ke.parentNode.removeChild(Ke)}),Ma===I&&(Ma=0),f&&(De&&(De.uncache=1),Be=0,ot.forEach(function(Ke){return Ke.pin===f&&Be++}),Be||(De.spacer=0)),n.onKill&&n.onKill(I)},ot.push(I),I.enable(!1,!1),gt&&gt(I),i&&i.add&&!A){var tt=I.update;I.update=function(){I.update=tt,N||L||I.refresh()},Ie.delayedCall(.01,I.update),A=.01,N=L=0}else I.refresh();f&&Tb()},r.register=function(n){return to||(Ie=n||l_(),a_()&&window.document&&r.enable(),to=ia),to},r.defaults=function(n){if(n)for(var i in n)bl[i]=n[i];return bl},r.disable=function(n,i){ia=0,ot.forEach(function(o){return o[i?"kill":"disable"](n)}),cn(dt,"wheel",eo),cn(Bt,"scroll",eo),clearInterval(xl),cn(Bt,"touchcancel",zi),cn(Nt,"touchstart",zi),Sl(cn,Bt,"pointerdown,touchstart,mousedown",Ip),Sl(cn,Bt,"pointerup,touchend,mouseup",Np),ac.kill(),Ml(cn);for(var s=0;s<lt.length;s+=3)El(cn,lt[s],lt[s+1]),El(cn,lt[s],lt[s+2])},r.enable=function(){if(dt=window,Bt=document,Ni=Bt.documentElement,Nt=Bt.body,Ie&&(Na=Ie.utils.toArray,_a=Ie.utils.clamp,qh=Ie.core.context||zi,yu=Ie.core.suppressOverwrites||zi,Gf=dt.history.scrollRestoration||"auto",Kh=dt.pageYOffset,Ie.core.globals("ScrollTrigger",r),Nt)){ia=1,_o=document.createElement("div"),_o.style.height="100vh",_o.style.position="absolute",g_(),vb(),Yt.register(Ie),r.isTouch=Yt.isTouch,Cr=Yt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Xh=Yt.isTouch===1,un(dt,"wheel",eo),n_=[dt,Bt,Ni,Nt],Ie.matchMedia?(r.matchMedia=function(l){var c=Ie.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},Ie.addEventListener("matchMediaInit",function(){return Kf()}),Ie.addEventListener("matchMediaRevert",function(){return m_()}),Ie.addEventListener("matchMedia",function(){ps(0,1),Ls("matchMedia")}),Ie.matchMedia("(orientation: portrait)",function(){return bu(),bu})):console.warn("Requires GSAP 3.11.0 or later"),bu(),un(Bt,"scroll",eo);var n=Nt.style,i=n.borderTopStyle,s=Ie.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=lr(Nt),rn.m=Math.round(o.top+rn.sc())||0,Vn.m=Math.round(o.left+Vn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),xl=setInterval(Fp,250),Ie.delayedCall(.5,function(){return yl=0}),un(Bt,"touchcancel",zi),un(Nt,"touchstart",zi),Sl(un,Bt,"pointerdown,touchstart,mousedown",Ip),Sl(un,Bt,"pointerup,touchend,mouseup",Np),Wh=Ie.utils.checkPrefix("transform"),Hl.push(Wh),to=wn(),ac=Ie.delayedCall(.2,ps).pause(),no=[Bt,"visibilitychange",function(){var l=dt.innerWidth,c=dt.innerHeight;Bt.hidden?(Rp=l,Pp=c):(Rp!==l||Pp!==c)&&oa()},Bt,"DOMContentLoaded",ps,dt,"load",ps,dt,"resize",oa],Ml(un),ot.forEach(function(l){return l.enable(0,1)}),a=0;a<lt.length;a+=3)El(cn,lt[a],lt[a+1]),El(cn,lt[a],lt[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Mu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(xl)||(xl=i)&&setInterval(Fp,i),"ignoreMobileResize"in n&&(Xh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ml(cn)||Ml(un,n.autoRefreshEvents||"none"),r_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Yn(n),o=lt.indexOf(s),a=Rs(s);~o&&lt.splice(o,a?6:2),i&&(a?$i.unshift(dt,i,Nt,i,Ni,i):$i.unshift(s,i))},r.clearMatchMedia=function(n){ot.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(ai(n)?Yn(n):n).getBoundingClientRect(),a=o[s?ys:Ms]*i||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},r.positionInViewport=function(n,i,s){ai(n)&&(n=Yn(n));var o=n.getBoundingClientRect(),a=o[s?ys:Ms],l=i==null?a/2:i in uc?uc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},r.killAll=function(n){if(ot.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ps.killAll||[];Ps={},i.forEach(function(s){return s()})}},r}();it.version="3.12.5";it.saveStyles=function(r){return r?Na(r).forEach(function(e){if(e&&e.style){var t=oi.indexOf(e);t>=0&&oi.splice(t,5),oi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ie.core.getCache(e),qh())}}):oi};it.revert=function(r,e){return Kf(!r,e)};it.create=function(r,e){return new it(r,e)};it.refresh=function(r){return r?oa():(to||it.register())&&ps(!0)};it.update=function(r){return++lt.cache&&dr(r===!0?2:0)};it.clearScrollMemory=__;it.maxScroll=function(r,e){return Xi(r,e?Vn:rn)};it.getScrollFunc=function(r,e){return $r(Yn(r),e?Vn:rn)};it.getById=function(r){return $h[r]};it.getAll=function(){return ot.filter(function(r){return r.vars.id!=="ScrollSmoother"})};it.isScrolling=function(){return!!wi};it.snapDirectional=$f;it.addEventListener=function(r,e){var t=Ps[r]||(Ps[r]=[]);~t.indexOf(e)||t.push(e)};it.removeEventListener=function(r,e){var t=Ps[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};it.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=Ie.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(_){h.length||f.restart(!0),h.push(_.trigger),d.push(_),s<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Hn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Hn(s)&&(s=s(),un(it,"refresh",function(){return s=e.batchMax()})),Na(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(it.create(c))}),t};var Gp=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},wu=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Yt.isTouch?" pinch-zoom":""):"none",e===Ni&&r(Nt,t)},Cl={auto:1,scroll:1},Pb=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ie.core.getCache(s),a=wn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Nt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Cl[(l=Si(s)).overflowY]||Cl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Rs(s)&&(Cl[(l=Si(s)).overflowY]||Cl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},x_=function(e,t,n,i){return Yt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Pb,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&un(Bt,Yt.eventTypes[0],Xp,!1,!0)},onDisable:function(){return cn(Bt,Yt.eventTypes[0],Xp,!0)}})},Lb=/(input|label|select|textarea)/i,Wp,Xp=function(e){var t=Lb.test(e.target.tagName);(t||Wp)&&(e._gsapAllow=!0,Wp=t)},Db=function(e){ls(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Yn(e.target)||Ni,u=Ie.core.globals().ScrollSmoother,h=u&&u.get(),d=Cr&&(e.content&&Yn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=$r(c,rn),_=$r(c,Vn),g=1,m=(Yt.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,p=0,M=Hn(i)?function(){return i(a)}:function(){return i||2.8},v,x,w=x_(c,e.type,!0,s),b=function(){return x=!1},T=zi,P=zi,S=function(){l=Xi(c,rn),P=_a(Cr?1:0,l),n&&(T=_a(0,Xi(c,Vn))),v=Ss},y=function(){d._gsap.y=ra(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},D=function(){if(x){requestAnimationFrame(b);var z=ra(a.deltaY/2),Y=P(f.v-z);if(d&&Y!==f.v+f.offset){f.offset=Y-f.v;var I=ra((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",d._gsap.y=I+"px",f.cacheID=lt.cache,dr()}return!0}f.offset&&y(),x=!0},U,V,G,$,B=function(){S(),U.isActive()&&U.vars.scrollY>l&&(f()>l?U.progress(1)&&f(l):U.resetTo("scrollY",l))};return d&&Ie.set(d,{y:"+=0"}),e.ignoreCheck=function(k){return Cr&&k.type==="touchmove"&&D()||g>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){x=!1;var k=g;g=ra((dt.visualViewport&&dt.visualViewport.scale||1)/m),U.pause(),k!==g&&wu(c,g>1.01?!0:n?!1:"x"),V=_(),G=f(),S(),v=Ss},e.onRelease=e.onGestureStart=function(k,z){if(f.offset&&y(),!z)$.restart(!0);else{lt.cache++;var Y=M(),I,ue;n&&(I=_(),ue=I+Y*.05*-k.velocityX/.227,Y*=Gp(_,I,ue,Xi(c,Vn)),U.vars.scrollX=T(ue)),I=f(),ue=I+Y*.05*-k.velocityY/.227,Y*=Gp(f,I,ue,Xi(c,rn)),U.vars.scrollY=P(ue),U.invalidate().duration(Y).play(.01),(Cr&&U.vars.scrollY>=l||I>=l-1)&&Ie.to({},{onUpdate:B,duration:Y})}o&&o(k)},e.onWheel=function(){U._ts&&U.pause(),wn()-p>1e3&&(v=0,p=wn())},e.onChange=function(k,z,Y,I,ue){if(Ss!==v&&S(),z&&n&&_(T(I[2]===z?V+(k.startX-k.x):_()+z-I[1])),Y){f.offset&&y();var Le=ue[2]===Y,ke=Le?G+k.startY-k.y:f()+Y-ue[1],Z=P(ke);Le&&ke!==Z&&(G+=Z-ke),f(Z)}(Y||z)&&dr()},e.onEnable=function(){wu(c,n?!1:"x"),it.addEventListener("refresh",B),un(dt,"resize",B),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),w.enable()},e.onDisable=function(){wu(c,!0),cn(dt,"resize",B),it.removeEventListener("refresh",B),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new Yt(e),a.iOS=Cr,Cr&&!f()&&f(1),Cr&&Ie.ticker.add(zi),$=a._dc,U=Ie.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:v_(f,f(),function(){return U.pause()})},onUpdate:dr,onComplete:$.vars.onComplete}),a};it.sort=function(r){return ot.sort(r||function(e,t){return(e.vars.refreshPriority||0)*-1e6+e.start-(t.start+(t.vars.refreshPriority||0)*-1e6)})};it.observe=function(r){return new Yt(r)};it.normalizeScroll=function(r){if(typeof r>"u")return On;if(r===!0&&On)return On.enable();if(r===!1){On&&On.kill(),On=r;return}var e=r instanceof Yt?r:Db(r);return On&&On.target===e.target&&On.kill(),Rs(e.target)&&(On=e),e};it.core={_getVelocityProp:Gh,_inputObserver:x_,_scrollers:lt,_proxies:$i,bridge:{ss:function(){wi||Ls("scrollStart"),wi=wn()},ref:function(){return bn}}};l_()&&Ie.registerPlugin(it);var Ib="1.1.18";function y_(r,e,t){return Math.max(r,Math.min(e,t))}function Nb(r,e,t){return(1-t)*r+t*e}function Ub(r,e,t,n){return Nb(r,e,1-Math.exp(-t*n))}function Ob(r,e){return(r%e+e)%e}var Fb=class{constructor(){Ge(this,"isRunning",!1);Ge(this,"value",0);Ge(this,"from",0);Ge(this,"to",0);Ge(this,"currentTime",0);Ge(this,"lerp");Ge(this,"duration");Ge(this,"easing");Ge(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=y_(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Ub(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function Bb(r,e){let t;return function(...n){let i=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(i,n)},e)}}var zb=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Ge(this,"width",0);Ge(this,"height",0);Ge(this,"scrollHeight",0);Ge(this,"scrollWidth",0);Ge(this,"debouncedResize");Ge(this,"wrapperResizeObserver");Ge(this,"contentResizeObserver");Ge(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ge(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ge(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=Bb(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},M_=class{constructor(){Ge(this,"events",{})}emit(r,...e){var n;let t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){var t;return(t=this.events[r])!=null&&t.push(e)||(this.events[r]=[e]),()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}},qp=100/6,wr={passive:!1},kb=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Ge(this,"touchStart",{x:0,y:0});Ge(this,"lastDelta",{x:0,y:0});Ge(this,"window",{width:0,height:0});Ge(this,"emitter",new M_);Ge(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Ge(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Ge(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Ge(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=n===1?qp:n===2?this.window.width:1,s=n===1?qp:n===2?this.window.height:1;e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});Ge(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,wr),this.element.addEventListener("touchstart",this.onTouchStart,wr),this.element.addEventListener("touchmove",this.onTouchMove,wr),this.element.addEventListener("touchend",this.onTouchEnd,wr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,wr),this.element.removeEventListener("touchstart",this.onTouchStart,wr),this.element.removeEventListener("touchmove",this.onTouchMove,wr),this.element.removeEventListener("touchend",this.onTouchEnd,wr)}},Vb=class{constructor({wrapper:r=window,content:e=document.documentElement,eventsTarget:t=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=w=>Math.min(1,1.001-Math.pow(2,-10*w)),lerp:c=.1,infinite:u=!1,orientation:h="vertical",gestureOrientation:d="vertical",touchMultiplier:f=1,wheelMultiplier:_=1,autoResize:g=!0,prevent:m,virtualScroll:p,overscroll:M=!0,autoRaf:v=!1,__experimental__naiveDimensions:x=!1}={}){Ge(this,"_isScrolling",!1);Ge(this,"_isStopped",!1);Ge(this,"_isLocked",!1);Ge(this,"_preventNextNativeScrollEvent",!1);Ge(this,"_resetVelocityTimeout",null);Ge(this,"__rafID",null);Ge(this,"isTouching");Ge(this,"time",0);Ge(this,"userData",{});Ge(this,"lastVelocity",0);Ge(this,"velocity",0);Ge(this,"direction",0);Ge(this,"options");Ge(this,"targetScroll");Ge(this,"animatedScroll");Ge(this,"animate",new Fb);Ge(this,"emitter",new M_);Ge(this,"dimensions");Ge(this,"virtualScroll");Ge(this,"onPointerDown",r=>{r.button===1&&this.reset()});Ge(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;const{deltaX:e,deltaY:t,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const l=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));const u=this.options.prevent;if(c.find(m=>{var p,M,v;return m instanceof HTMLElement&&(typeof u=="function"&&(u==null?void 0:u(m))||((p=m.hasAttribute)==null?void 0:p.call(m,"data-lenis-prevent"))||i&&((M=m.hasAttribute)==null?void 0:M.call(m,"data-lenis-prevent-touch"))||s&&((v=m.hasAttribute)==null?void 0:v.call(m,"data-lenis-prevent-wheel")))}))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=t;this.options.gestureOrientation==="both"?d=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(d=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.preventDefault();const f=i&&this.options.syncTouch,g=i&&n.type==="touchend"&&Math.abs(d)>5;g&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:g?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ge(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Ge(this,"raf",r=>{const e=r-(this.time||r);this.time=r,this.animate.advance(e*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=Ib,(!r||r===document.documentElement||r===document.body)&&(r=window),this.options={wrapper:r,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:d,orientation:h,touchMultiplier:f,wheelMultiplier:_,autoResize:g,prevent:m,virtualScroll:p,overscroll:M,autoRaf:v,__experimental__naiveDimensions:x},this.dimensions=new zb(r,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new kb(t,{touchMultiplier:f,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,e){return this.emitter.on(r,e)}off(r,e){return this.emitter.off(r,e)}setScroll(r){this.isHorizontal?this.rootElement.scrollLeft=r:this.rootElement.scrollTop=r}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:e=0,immediate:t=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:h}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let d;if(typeof r=="string"?d=document.querySelector(r):r instanceof HTMLElement&&(r!=null&&r.nodeType)&&(d=r),d){if(this.options.wrapper!==window){const _=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?_.left:_.top}const f=d.getBoundingClientRect();r=(this.isHorizontal?f.left:f.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=e,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=y_(0,r,this.limit),r===this.targetScroll){a==null||a(this),l==null||l(this);return}if(this.userData=h??{},t){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l==null||l(this),this.userData={};return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a==null||a(this)},onUpdate:(d,f)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),u&&(this.targetScroll=d),f||this.emit(),f&&(this.reset(),this.emit(),l==null||l(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?Ob(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};Vr.registerPlugin(it);const Hb=["formado","llenado","sellado","contact"],Yp=["formado","llenado","machines","sellado","contact"];function Gb(r,{light:e,lite:t=!1,onProgress:n}={}){let i=null;if(!e&&!t&&(i=new Vb({lerp:.09}),i.on("scroll",it.update),Vr.ticker.add(o=>i.raf(o*1e3)),Vr.ticker.lagSmoothing(0)),Hb.forEach((o,a)=>{const l=document.getElementById(o);l&&it.create({trigger:l,start:"top 60%",end:"bottom 40%",onToggle:c=>{c.isActive?(document.body.dataset.ch=String(a+1),document.querySelectorAll(".hmi-nav button").forEach(u=>u.classList.toggle("on",u.dataset.go===o))):a===0&&c.direction<0&&(document.body.dataset.ch="0",document.querySelectorAll(".hmi-nav button").forEach(u=>u.classList.remove("on")))}})}),r){const o=r.cam,a=l=>({px:l.p[0],py:l.p[1],pz:l.p[2],lx:l.l[0],ly:l.l[1],lz:l.l[2],ease:"power1.inOut"});Yp.forEach((l,c)=>{const u=document.getElementById(l);if(!u)return;const h=c===0?or.hero:or[Yp[c-1]];Vr.fromTo(o,a(h),{...a(or[l]),immediateRender:!1,scrollTrigger:{trigger:u,start:"top bottom",end:"top 25%",scrub:e?!0:1.2}})})}return r!=null&&r.setJump&&it.create({trigger:"#contact",start:"top 80%",end:"top 30%",scrub:e?!0:.6,onUpdate:o=>r.setJump(o.progress)}),n&&it.create({start:0,end:"max",onUpdate:o=>n(o.progress)}),{lenis:i,goTo:o=>{const a=document.getElementById(o);a&&(i?i.scrollTo(a,{offset:-60,duration:1.6}):a.scrollIntoView())},refresh:()=>it.refresh()}}const Ii=1,Au=(r,e,t=Ii)=>{const n=(90-r)*Math.PI/180,i=(e+180)*Math.PI/180;return new F(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))},$p=[39.3,-2.6];function Wb(r,e,t,{light:n=!1,onPick:i=null}={}){let s;try{s=new df({canvas:r,antialias:!0,alpha:!0})}catch{return r.style.display="none",null}s.setPixelRatio(Math.min(devicePixelRatio||1,2));const o=new _c,a=new zn(32,1,.1,50);a.position.set(0,.4,4.4),a.lookAt(0,0,0);const l=new dn;o.add(l);const c=2600,u=new Float32Array(c*3);for(let B=0;B<c;B++){const k=1-B/(c-1)*2,z=Math.sqrt(1-k*k),Y=B*2.39996323;u.set([Math.cos(Y)*z*Ii,k*Ii,Math.sin(Y)*z*Ii],B*3)}const h=new $t;h.setAttribute("position",new Kn(u,3)),l.add(new vh(h,new _f({color:7041659,size:.018,sizeAttenuation:!0}))),l.add(new $e(new qi(Ii*.985,48,32),new yi({color:921619,transparent:!0,opacity:.85})));const d=new $e(new Ef(Ii*1.18,.003,6,120),new yi({color:3817286}));d.rotation.x=Math.PI/2.2,o.add(d);const f=new $e(new qi(.028,16,12),new yi({color:15321482}));f.position.copy(Au(...$p,Ii*1.01)),l.add(f);const _={},g=new yi({color:15527664}),m=new yi({color:16731904});for(const[B,[k,z]]of Object.entries(e)){const Y=new $e(new qi(.026,16,12),g);Y.position.copy(Au(k,z,Ii*1.02)),Y.userData.code=B;const I=new $e(new Sf(.04,.05,32),new yi({color:16731904,transparent:!0,opacity:0,side:ci}));I.position.copy(Y.position),I.lookAt(new F(0,0,0)),I.userData.halo=!0,l.add(Y,I),_[B]={m:Y,halo:I,arc:null}}const p=new mf({color:16731904,transparent:!0,opacity:.85});function M(B){const k=_[B];if(k){if(k.m.material=m,k.halo.material.opacity=.9,!k.arc){const z=Au(...$p,Ii),Y=k.m.position.clone().setLength(Ii),I=z.clone().add(Y).multiplyScalar(.5);I.setLength(Ii+.25+z.distanceTo(Y)*.35);const ue=new Um(z,I,Y).getPoints(48);k.arc=new Lm(new $t().setFromPoints(ue),p),l.add(k.arc)}k.flash=1}}function v(B){const k=_[B];k&&(k.m.material=g,k.halo.material.opacity=0,k.arc&&(l.remove(k.arc),k.arc.geometry.dispose(),k.arc=null))}Object.keys(_).forEach(B=>t.has(B)&&M(B)),t.on((B,k,z)=>z===!1?v(B):M(B));const x=new Gm,w=new ye;let b=-.6,T=.35,P=null,S=0;r.addEventListener("pointerdown",B=>{var k;P={x:B.clientX,y:B.clientY,ry:b,rx:T},S=0,(k=r.setPointerCapture)==null||k.call(r,B.pointerId),r.style.cursor="grabbing"}),r.addEventListener("pointermove",B=>{if(!P)return;const k=B.clientX-P.x,z=B.clientY-P.y;S=Math.max(S,Math.abs(k)+Math.abs(z)),b=P.ry+k*.008,T=Math.max(-1,Math.min(1,P.rx+z*.006))}),r.addEventListener("pointerup",B=>{r.style.cursor="grab";const k=P;if(P=null,!k||S>6)return;const z=r.getBoundingClientRect();w.set((B.clientX-z.left)/z.width*2-1,-((B.clientY-z.top)/z.height)*2+1),x.setFromCamera(w,a);const Y=x.intersectObjects(Object.values(_).map(I=>I.m))[0];Y&&(i?i(Y.object.userData.code):t.toggle(Y.object.userData.code))});let y=null;function D(B){if(!_[B])return;const[z,Y]=e[B];y={y:-(Y+90)*Math.PI/180,x:z*Math.PI/180*.8}}function U(){const B=r.getBoundingClientRect();B.width&&(s.setSize(B.width,B.height,!1),a.aspect=B.width/B.height,a.updateProjectionMatrix())}new ResizeObserver(U).observe(r),U();let V=!1;new IntersectionObserver(([B])=>{V=B.isIntersecting}).observe(r);let G=!1;const $=new Tf;return s.setAnimationLoop(()=>{const B=Math.min($.getDelta(),.05);if(!(!V||G)){if(y){const k=(y.y-b)%(Math.PI*2);b+=((k+Math.PI*3)%(Math.PI*2)-Math.PI)*.08,T+=(y.x-T)*.08,Math.abs(y.x-T)<.002&&(y=null)}else!P&&!n&&(b+=B*.12);l.rotation.set(T,b,0);for(const k of Object.values(_))if(k.flash>0){k.flash=Math.max(0,k.flash-B*1.2);const z=1+k.flash*2.5;k.halo.scale.set(z,z,z)}s.render(o,a)}}),{focus:D,setPaused:B=>{G=B}}}const Xb={F:["11111","10000","10000","11110","10000","10000","10000"],".":["00000","00000","00000","00000","00000","01100","01100"],P:["11110","10001","10001","11110","10000","10000","10000"],L:["10000","10000","10000","10000","10000","10000","11111"],A:["01110","10001","10001","11111","10001","10001","10001"],Z:["11111","00001","00010","00100","01000","10000","11111"]};function qb(r){const e=[];return[...r].forEach((t,n)=>{const i=Xb[t];i&&i.forEach((s,o)=>[...s].forEach((a,l)=>{a==="1"&&e.push([n*6+l,o])}))}),{cells:e,cols:r.length*6-1,rows:7}}function Yb(r,e,{light:t=!1}={}){const n=document.createElement("canvas");n.className="pills-canvas",r.appendChild(n);let i;try{i=new df({canvas:n,antialias:!0,alpha:!0})}catch{return n.remove(),null}i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.toneMapping=tf;const s=new _c,o=new zn(30,1,.1,100);s.add(new Vm(16777215,2236962,1.1));const a=new Eh(16777215,2.4);a.position.set(-3,6,8),s.add(a);const{cells:l,cols:c,rows:u}=qb(e),h=.34,d=c*h,f=u*h,_=new $e(new fn(d+.5,f+.5,.04),new Xe({color:14278114,metalness:1,roughness:.28}));s.add(_);const g=new Yl(new qi(.13,16,10,0,Math.PI*2,0,Math.PI/2),new Xe({color:13621470,transparent:!0,opacity:.22,roughness:.1}),c*u),m=new xt,p=new Ts,M=new Ts().setFromEuler(new pi(Math.PI/2,0,0)),v=new F,x=new F(1,.55,1);let w=0;for(let z=0;z<u;z++)for(let Y=0;Y<c;Y++)m.compose(v.set(Y*h-d/2+h/2,f/2-z*h-h/2,.02),M,x),g.setMatrixAt(w++,m);s.add(g);const b=new Yl(new yf(.075,.1,6,14),new Xe({color:16731904,roughness:.35,emissive:4198400}),l.length);s.add(b);const T=l.map(([z,Y])=>({bx:z*h-d/2+h/2,by:f/2-Y*h-h/2,z:.03,vz:0,out:!1,t:0,vy:0,py:0,rot:0})),P=new ye(9,9),S=new Gm,y=new Rr(new F(0,0,1),0),D=new F;let U=!1;const V=z=>{const Y=n.getBoundingClientRect();P.set((z.clientX-Y.left)/Y.width*2-1,-((z.clientY-Y.top)/Y.height)*2+1),S.setFromCamera(P,o),U=!!S.ray.intersectPlane(y,D)};addEventListener("pointermove",V,{passive:!0}),n.addEventListener("pointerdown",z=>{V(z),U&&T.forEach(Y=>{!Y.out&&Math.hypot(Y.bx-D.x,Y.by-D.y)<.36&&(Y.out=!0,Y.t=0,Y.vz=2.2,Y.vy=1.2+Math.random(),Y.py=0)})});function G(){const z=r.getBoundingClientRect();if(!z.width)return;i.setSize(z.width,z.height,!1),o.aspect=z.width/z.height;const Y=Math.max((d+.6)/o.aspect,f+.6)/(2*Math.tan(o.fov*Math.PI/360));o.position.set(0,-.35,Y*1.12),o.lookAt(0,0,0),o.updateProjectionMatrix()}new ResizeObserver(G).observe(r),G();let $=!0,B=!1;new IntersectionObserver(([z])=>{$=z.isIntersecting}).observe(r);const k=new Tf;return i.setAnimationLoop(()=>{const z=Math.min(k.getDelta(),.05);!$||B||(T.forEach((Y,I)=>{let ue=Y.bx,Le=Y.by,ke;if(Y.out)Y.t+=z,Y.vz-=9.8*z*.6,Y.py+=Y.vy*z,Y.rot+=z*6,ke=.03+Y.vz*Y.t,Le=Y.by+Y.py,Y.t>2.6&&(Y.out=!1,Y.z=-.4),p.setFromEuler(new pi(Y.rot,Y.rot*.7,Math.PI/2));else{const Z=U?Math.hypot(ue-D.x,Le-D.y):9,oe=.03+(t?0:Math.max(0,.5-Z)*.9);Y.z+=(oe-Y.z)*.18,ke=Y.z,p.setFromEuler(new pi(0,0,Math.PI/2+(ke-.03)*1.5))}m.compose(v.set(ue,Le,ke),p,x.set(1,1,1)),b.setMatrixAt(I,m),x.set(1,.55,1)}),b.instanceMatrix.needsUpdate=!0,_.rotation.x=U?P.y*.06:0,_.rotation.y=U?P.x*.05:0,g.rotation.copy(_.rotation),b.rotation.copy(_.rotation),i.render(s,o))}),{setPaused:z=>{B=z}}}const Kp="fp-countries";function $b(r,e){const t=new Set(r),n=new Set,i=[];try{const a=JSON.parse((e==null?void 0:e.getItem(Kp))||"[]");Array.isArray(a)&&a.forEach(l=>t.has(l)&&n.add(l))}catch{}const s=()=>{try{e==null||e.setItem(Kp,JSON.stringify([...n]))}catch{}},o={get count(){return n.size},total:t.size,has:a=>n.has(a),on(a){i.push(a)},remove(a){return n.has(a)&&(n.delete(a),s(),i.forEach(l=>l(a,n.size,!1))),n.size},toggle(a){return t.has(a)?n.has(a)?(o.remove(a),!1):(o.add(a),!0):!1},add(a){return!t.has(a)||n.has(a)||(n.add(a),s(),i.forEach(l=>l(a,n.size,!0))),n.size}};return o}function Kb(r,e,t,n,i){let s=null;try{s=new Intl.DisplayNames([n],{type:"region"})}catch{}r.innerHTML=Object.entries(e).map(([o,a])=>`
    <div class="ct"><h4>${ft(Ti(n,"ct_"+o))}</h4><div class="chips">${a.map(l=>`<button class="chip${t.has(l)?" sealed":""}" data-code="${ft(l)}" aria-pressed="${t.has(l)}">${ft(s?s.of(l):l)}</button>`).join("")}</div></div>`).join(""),r.querySelectorAll("[data-code]").forEach(o=>o.addEventListener("click",()=>i(o.dataset.code)))}function jb(r,e,t=!0){const n=r.querySelector(`[data-code="${e}"]`);n&&(n.classList.toggle("sealed",t),n.setAttribute("aria-pressed",String(t)))}function Zb(r,e){const t=Qp[r];if(!t)return"";let n=r;try{n=new Intl.DisplayNames([e],{type:"region"}).of(r)}catch{}const i=t.clients.length?`<p class="cc-label">${ft(Ti(e,"cc_clients"))}</p><div class="chips">${t.clients.map(s=>`<span class="chip sealed">${ft(s)}</span>`).join("")}</div>`:`<p class="cc-label">${ft(Ti(e,"cc_none"))}</p>`;return`<div class="cc-art">${t.icon}</div>
    <div class="cc-body"><p class="cc-name">${ft(n)}</p><p class="cc-landmark">${ft(t.landmark)}</p>${i}
    <p class="cc-hint">${ft(Ti(e,"cc_hint"))}</p></div>`}const jp={en:["> POWER ON · 24 V DC OK","> LOADING F.PLAZA PLC PROGRAM v2026","> CHECKING SAFETY CIRCUIT · E-STOP OK","> SERVO AXES 1–6 · REFERENCED","> HMI CONNECTED · zenon RUNTIME","> LANGUAGES ES / DE / EN · OK"],de:["> NETZ EIN · 24 V DC OK","> LADE F.PLAZA SPS-PROGRAMM v2026","> PRÜFE SICHERHEITSKREIS · NOT-AUS OK","> SERVOACHSEN 1–6 · REFERENZIERT","> HMI VERBUNDEN · zenon RUNTIME","> SPRACHEN ES / DE / EN · OK"],es:["> ALIMENTACIÓN · 24 V DC OK","> CARGANDO PROGRAMA PLC F.PLAZA v2026","> COMPROBANDO CIRCUITO DE SEGURIDAD · SETA OK","> EJES SERVO 1–6 · REFERENCIADOS","> HMI CONECTADA · RUNTIME zenon","> IDIOMAS ES / DE / EN · OK"]};function Jb(r){return[...jp[r]||jp.en,`> ${r==="de"?"BEREIT":r==="es"?"LISTO":"READY"} · 100%`]}function Qb(r,e,t,{fast:n=!1}={}){var f,_;const i=document.getElementById("preloader");if(!i){t(!1);return}const s=document.getElementById("pl-log"),o=document.getElementById("pl-pct"),a=document.getElementById("pl-bar"),l=document.getElementById("pl-enter"),c=Jb(e());let u=0;const h=()=>{var g;if(u<c.length){s.textContent+=(u?`
`:"")+c[u];const m=Math.round((u+1)/c.length*100);o&&(o.textContent=m+"%"),a&&(a.style.width=m+"%"),u++,setTimeout(h,n?0:260+Math.random()*220)}else l.hidden=!1,(g=document.getElementById("enter-sound"))==null||g.focus()};h();const d=g=>{i.classList.add("done"),i.setAttribute("aria-hidden","true"),setTimeout(()=>i.remove(),900),t(g)};(f=document.getElementById("enter-sound"))==null||f.addEventListener("click",()=>d(!0)),(_=document.getElementById("enter-mute"))==null||_.addEventListener("click",()=>d(!1))}function eT(r,e){const t=document.getElementById("folder-btn"),n=document.getElementById("folder-panel");if(!t||!n)return;const i=t.querySelector(".folder-act");t.addEventListener("click",()=>{const s=n.hidden;n.hidden=!s,t.setAttribute("aria-expanded",String(s)),i&&(i.textContent=Ti(r(),s?"fo_close":"fo_open")),s&&(e==null||e())})}const tT=86,Sa=["pad","skank","drop","bass","bubble","perc","flute","keys","pluck","bells","dub","shaker","steppers"],Ar={skank:"electric_guitar_muted",bubble:"drawbar_organ",bass:"electric_bass_finger",flute:"pan_flute",keys:"electric_piano_1",bells:"kalimba",dub:"electric_guitar_clean"};function Zp(r){const e=Math.min(1,Math.max(0,Number(r)||0)),t=Math.floor(e*(Sa.length-2)+1e-9);return Sa.slice(0,2+t)}const nT=[[43,[0,4,7,14]],[48,[0,4,7,14]],[50,[0,4,7,10]],[43,[0,4,7,11]],[52,[0,3,7,10]],[48,[0,4,7,14]],[50,[0,4,7,9]],[43,[0,4,7,14]]],ar=r=>nT[(r%8+8)%8],iT=[[[0,71,2],[2,74,2],[4,79,4],[8,78,2],[10,76,2],[12,74,4]],[[0,72,3],[3,76,3],[6,79,2],[8,81,4],[12,79,4]],[[2,78,2],[4,76,2],[6,74,2],[8,74,2],[10,76,2],[12,78,4]],[[0,79,6],[8,74,4],[12,71,4]],[[0,71,2],[2,76,2],[4,79,2],[6,83,4],[12,81,4]],[[0,79,2],[2,76,2],[4,72,4],[8,76,2],[10,79,6]],[[0,78,2],[2,81,2],[4,78,2],[6,74,2],[8,76,4],[12,78,4]],[[0,79,12]]];function rT(r){const e=(r%16+16)%16,t=iT[e%8];return e<8?t:t.map(([n,i,s],o)=>[n,o===t.length-1&&i<79?i+12:i,s])}const sT=[[0,0],[3,1],[6,2],[8,3],[10,2],[13,1]];function oT(r){const[e,t]=ar(r),n=Array(16).fill(null),i=Math.floor(r/4)%2;return sT.forEach(([s,o])=>{n[(s+i*2)%16]=e+24+t[(o+i)%t.length]}),n}const aT=[[2,0,2],[4,0,1],[6,4,2],[8,7,2],[11,4,1],[12,2,2],[14,0,2]],lT=[[2,0,3],[6,0,1],[7,2,1],[8,4,2],[10,7,2],[13,5,1],[14,4,2]];function cT(r){let e=ar(r)[0];e>47&&(e-=12);const t=ar(r)[1][1];return(r%2?lT:aT).map(([n,i,s])=>[n,e+(i===4?t:i),s])}function uT(r){const e=(r%8+8)%8;return{fill:e===7,ghost:e%2===1}}const jo=r=>440*Math.pow(2,(r-69)/12);function hT(r,e,{sampler:t=null}={}){const n=r.createGain();n.gain.value=0;const i=r.createBiquadFilter();i.type="highshelf",i.frequency.value=3500,i.gain.value=3;const s=r.createBiquadFilter();s.type="lowshelf",s.frequency.value=110,s.gain.value=-4;const o=r.createDynamicsCompressor();o.threshold.value=-16,o.ratio.value=3,o.attack.value=.01,o.release.value=.2,n.connect(s),s.connect(i),i.connect(o),o.connect(e);const a=60/tT,l=a/4,c=l*16,u=l*.14,h=r.createConvolver(),d=Math.floor(r.sampleRate*2.2),f=r.createBuffer(2,d,r.sampleRate);for(let C=0;C<2;C++){const X=f.getChannelData(C);for(let J=0;J<d;J++)X[J]=(Math.random()*2-1)*Math.pow(1-J/d,3.2)}h.buffer=f;const _=r.createGain();_.gain.value=1;const g=r.createBiquadFilter();g.type="lowpass",g.frequency.value=7500;const m=r.createGain();m.gain.value=.26,_.connect(g),g.connect(h),h.connect(m),m.connect(n);const p=r.createDelay(3),M=r.createDelay(3);p.delayTime.value=a*.75,M.delayTime.value=a*1.5;const v=r.createGain(),x=r.createGain();v.gain.value=.38,x.gain.value=.38;const w=r.createBiquadFilter();w.type="highpass",w.frequency.value=380;const b=r.createBiquadFilter();b.type="lowpass",b.frequency.value=4200;const T=r.createStereoPanner?r.createStereoPanner():r.createGain(),P=r.createStereoPanner?r.createStereoPanner():r.createGain();T.pan&&(T.pan.value=-.7,P.pan.value=.7);const S=r.createGain();S.connect(w),w.connect(b),b.connect(p),p.connect(v),v.connect(M),M.connect(x),x.connect(p),p.connect(T),M.connect(P);const y=r.createGain();y.gain.value=.42,T.connect(y),P.connect(y),y.connect(n),y.connect(_);const D=r.createOscillator(),U=r.createGain();D.frequency.value=.35,U.gain.value=.0025,D.connect(U),U.connect(p.delayTime),U.connect(M.delayTime),D.start();const V=r.createGain();V.gain.value=1,V.connect(n),V.connect(_);const G=new Set(["pad"]),$={},B={},k={},z={pad:.35,skank:.2,drop:.18,bass:0,bubble:.1,perc:.15,flute:.35,keys:.25,pluck:.3,bells:.35,dub:.4,shaker:.05,steppers:.03};for(const C of Sa){const X=r.createGain();X.gain.value=0,X.connect(G.has(C)?V:n),$[C]=X;const J=r.createGain();J.gain.value=0,J.connect(S),B[C]=J;const Q=r.createGain();Q.gain.value=0,Q.connect(_),k[C]=Q}const Y=C=>C+(Math.random()-.5)*.01,I=C=>C*(.82+Math.random()*.28);let ue=null;const Le=()=>{if(ue)return ue;ue=r.createBuffer(1,r.sampleRate,r.sampleRate);const C=ue.getChannelData(0);for(let X=0;X<C.length;X++)C[X]=Math.random()*2-1;return ue},ke=(C,X,J,Q,A)=>{C.gain.setValueAtTime(1e-4,X),C.gain.exponentialRampToValueAtTime(Math.max(Q,2e-4),X+J),C.gain.exponentialRampToValueAtTime(1e-4,X+J+A)},Z=(C,X,J,Q,A,E=0)=>{const H=r.createOscillator();return H.type=C,H.frequency.setValueAtTime(X,J),H.detune.value=E,H.connect(A),H.start(J),H.stop(J+Q+.1),H},oe=(C,X,J,Q,A,E,H=1.1)=>{const ee=r.createBufferSource();ee.buffer=Le();const ie=r.createBiquadFilter();ie.type=J,ie.frequency.value=Q,ie.Q.value=H;const re=r.createGain();ke(re,C,.002,A,X),ee.connect(ie),ie.connect(re),re.connect(E),ee.start(C,Math.random()*.5),ee.stop(C+X+.05)},fe=(C,X=0,J=z[C]||0)=>{const Q=r.createGain();if(Q.connect($[C]),X){const A=r.createGain();A.gain.value=X,Q.connect(A),A.connect(B[C])}if(J){const A=r.createGain();A.gain.value=J,Q.connect(A),A.connect(k[C])}return Q},ce=(C,X,J,Q,A,E)=>{const H=r.createGain();H.connect(E),ke(H,C,.003,A,Q),Z("sine",X,C,Q+.05,H).frequency.exponentialRampToValueAtTime(J,C+Q*.45)},ve=(C,X,J,Q,A,E,H)=>{if(t!=null&&t.ready&&t.play(C,X,J,Q,A,E,H))return;const ee=r.createGain();ke(ee,J,(H==null?void 0:H.attack)||.01,A*.45,Q),ee.connect(E);const ie=r.createBiquadFilter();ie.type="lowpass",ie.frequency.value=2200,ie.connect(ee),Z("triangle",jo(X),J,Q,ie)},De=C=>{V.gain.cancelScheduledValues(C),V.gain.setValueAtTime(.7,C),V.gain.linearRampToValueAtTime(1,C+a*.7)},Oe={pad(C,X,J){if(X)return;const[Q,A]=ar(J),E=fe("pad",0),H=r.createBiquadFilter();H.type="lowpass",H.frequency.value=3200,H.connect(E);const ee=r.createBiquadFilter();ee.type="highpass",ee.frequency.value=260,ee.connect(H),A.forEach((ie,re)=>{const me=r.createGain();me.gain.setValueAtTime(1e-4,C),me.gain.linearRampToValueAtTime(.026,C+.6),me.gain.linearRampToValueAtTime(1e-4,C+c+.5),me.connect(ee),Z("triangle",jo(Q+12+ie),C,c+.6,me,re%2?6:-6);const pe=r.createGain();pe.gain.value=.35,pe.connect(me),Z("sawtooth",jo(Q+24+ie),C,c+.6,pe,re%2?-9:9)})},skank(C,X,J){if(!(X===4||X===12||J%2===1&&X===14))return;const[A,E]=ar(J),H=fe("skank",J%4===3&&X===12?.55:.18);E.slice(1,4).forEach((ee,ie)=>ve(Ar.skank,A+24+ee%12,Y(C)+ie*.006,.1,I(X===14?.32:.5),H,{release:.05})),ve(Ar.bubble,A+24+E[1],C,.09,I(.16),H,{release:.04})},drop(C,X,J){const Q=uT(J);if(Q.fill&&X>=10){(X%2===0||X===15)&&ce(Y(C),260-(X-10)*20,120,.16,I(.24),fe("drop",X===15?.5:0));return}if(X===8){ce(C,110,50,.3,.46,$.drop),De(C);const A=fe("drop",Q.ghost?.3:0);ve("woodblock",76,C,.05,.3,A,{release:.03}),oe(C,.06,"bandpass",2600,.12,A,2.5)}Q.ghost&&(X===3||X===14)&&oe(Y(C),.025,"bandpass",2800,.04,$.drop,2.5),X%2===0&&oe(Y(C),X%4===2?.07:.025,"highpass",8200,I(X%4===2?.04:.02),$.drop)},bass(C,X,J){const Q=cT(J).find(([A])=>A===X);Q&&ve(Ar.bass,Q[1],Y(C),Q[2]*l*.9,I(.8),fe("bass"),{release:.07})},bubble(C,X,J){if(X%2===0)return;const[Q,A]=ar(J),E=X%4===3,H=fe("bubble");(E?A.slice(1,3):[A[0]]).forEach(ee=>ve(Ar.bubble,Q+12+(E?12:0)+ee%12,Y(C),.07,I(E?.17:.13),H,{release:.04}))},perc(C,X,J){if(!(J%2?[3,6,7,11,14]:[2,5,10,13,15]).includes(X))return;const A=X%2===1;ce(Y(C),A?620:420,A?520:330,.08,I(.09),fe("perc")),oe(C,.01,"bandpass",A?4200:2600,.02,$.perc,4)},flute(C,X,J){if(Math.floor(J/4)%2===1&&J%4!==3)return;const Q=rT(J).find(([A])=>A===X);Q&&ve(Ar.flute,Q[1],Y(C),Q[2]*l,I(.42),fe("flute",.3),{attack:.03,release:.25})},keys(C,X,J){if(X!==2&&X!==10)return;const[Q,A]=ar(J),E=fe("keys",.12);A.slice(1).forEach((H,ee)=>ve(Ar.keys,Q+12+H,Y(C)+ee*.01,a*.8,I(.2),E,{release:.3}))},pluck(C,X,J){const Q=oT(J)[X];if(!Q)return;const A=r.createBiquadFilter();A.type="lowpass",A.Q.value=3;const E=.5-.5*Math.cos(J%16/16*Math.PI*2);A.frequency.setValueAtTime(1800+E*3500,C),A.frequency.exponentialRampToValueAtTime(700,C+.25);const H=r.createGain();ke(H,C,.003,I(.06),.28),A.connect(H),H.connect(fe("pluck",.35)),Z("square",jo(Q),C,.32,A),Z("triangle",jo(Q+12),C,.32,A,4)},bells(C,X,J){if(J%2===0||![3,6,11].includes(X))return;const[Q,A]=ar(J);ve(Ar.bells,Q+24+A[[1,2,3][[3,6,11].indexOf(X)]]%24,Y(C),.4,I(.22),fe("bells",.3),{release:.6})},dub(C,X,J){if(J%2===0&&X===15&&ve(Ar.dub,ar(J)[0]+31,C,.1,.3,B.dub,{release:.05}),J%8===6&&X===8){const Q=c*1.5,A=r.createBufferSource();A.buffer=Le(),A.loop=!0;const E=r.createBiquadFilter();E.type="bandpass",E.Q.value=3,E.frequency.setValueAtTime(800,C),E.frequency.exponentialRampToValueAtTime(7e3,C+Q);const H=r.createGain();H.gain.setValueAtTime(1e-4,C),H.gain.linearRampToValueAtTime(.03,C+Q*.95),H.gain.linearRampToValueAtTime(1e-4,C+Q),A.connect(E),E.connect(H),H.connect(fe("dub",.2)),A.start(C),A.stop(C+Q+.1)}},shaker(C,X){oe(Y(C),.035,"highpass",6500,I(X%2?.014:.024),$.shaker)},steppers(C,X){X%4===0&&ce(C,105,50,.22,.22,$.steppers),X%4===2&&oe(Y(C),.1,"highpass",7400,.026,$.steppers)}};let Fe=null,se=0,N=0,L=0;function le(C){const X=new Set(Zp(L));for(const J of Sa){const Q=X.has(J)?1:0;$[J].gain.setTargetAtTime(Q,C,1.6),B[J].gain.setTargetAtTime(Q,C,1.6),k[J].gain.setTargetAtTime(Q,C,1.6)}}function te(C=r.currentTime+.12){for(;N<C;){const X=Math.floor(se/16),J=se%16,Q=N+(J%2?u:0);J===0&&le(N);const A=Zp(L);for(const E of Sa)(A.includes(E)||$[E].gain.value>.02)&&Oe[E](Q,J,X);N+=l,se++}}return{get playing(){return!!Fe},setProgress(C){L=Math.min(1,Math.max(0,C))},start(){Fe||(se=0,N=r.currentTime+.05,le(r.currentTime),n.gain.cancelScheduledValues(r.currentTime),n.gain.setTargetAtTime(1.3,r.currentTime,.9),Fe=setInterval(te,25),te())},render(C){for(se=0,N=.05,n.gain.setValueAtTime(1.3,0);N<C;)L=N/C,te(N+l*16)},stop(C=!1){Fe&&(clearInterval(Fe),Fe=null,n.gain.cancelScheduledValues(r.currentTime),n.gain.setTargetAtTime(1e-4,r.currentTime,C?.02:.8))}}}const Cu={electric_guitar_muted:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5"],electric_guitar_clean:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5"],drawbar_organ:["A2","C3","Eb3","Gb3","A3","C4","Eb4","Gb4","A4","C5"],electric_piano_1:["A3","C4","Eb4","Gb4","A4","C5","Eb5"],pan_flute:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5","A5"],electric_bass_finger:["A1","C2","Eb2","Gb2","A2","C3","Eb3"],kalimba:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5","A5"],woodblock:["C5"]},fT={C:0,Db:1,D:2,Eb:3,E:4,F:5,Gb:6,G:7,Ab:8,A:9,Bb:10,B:11};function Jp(r){const e=/^([A-G]b?)(-?\d)$/.exec(r);return e?fT[e[1]]+(Number(e[2])+1)*12:NaN}function dT(r,e){let t=e[0],n=1/0;for(const i of e){const s=Math.abs(Jp(i)-r);s<n&&(n=s,t=i)}return{note:t,rate:Math.pow(2,(r-Jp(t))/12)}}function pT(r,e="audio/"){const t={};let n=!1;async function i(o=Object.keys(Cu)){const a=[];for(const l of o)for(const c of Cu[l])a.push(fetch(`${e}${l}/${c}.mp3`).then(u=>u.arrayBuffer()).then(u=>r.decodeAudioData(u)).then(u=>{t[l+"/"+c]=u}).catch(()=>{}));return await Promise.all(a),n=Object.keys(t).length>0,n}function s(o,a,l,c,u,h,{attack:d=.004,release:f=.12,detune:_=0}={}){const g=Cu[o];if(!g)return!1;const{note:m,rate:p}=dT(a,g),M=t[o+"/"+m];if(!M)return!1;const v=r.createBufferSource();v.buffer=M,v.playbackRate.value=p,v.detune.value=_;const x=r.createGain();return x.gain.setValueAtTime(1e-4,l),x.gain.linearRampToValueAtTime(u,l+d),x.gain.setValueAtTime(u,l+Math.max(d,c)),x.gain.exponentialRampToValueAtTime(1e-4,l+c+f),v.connect(x),x.connect(h),v.start(l),v.stop(l+c+f+.05),!0}return{load:i,play:s,get ready(){return n}}}function mT(){let r=null,e=null,t=!1,n=0,i=null;const s={get enabled(){return t},enable(){var o;try{const a=window.AudioContext||window.webkitAudioContext;if(!a)return;r=r||new a,(o=r.resume)==null||o.call(r),t=!0,i||(i=pT(r,"./audio/"),i.load())}catch{t=!1}},disable(){s.music(!1),t=!1},setProgress(o){n=o,e==null||e.setProgress(o)},music(o,a=!1){!t||!r||(e||(e=hT(r,r.destination,{sampler:i})),e.setProgress(n),o?e.start():e.stop(a))},clack(){if(!t||!r)return;const o=.08,a=r.createBuffer(1,r.sampleRate*o,r.sampleRate),l=a.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=(Math.random()*2-1)*Math.pow(1-d/l.length,4);const c=r.createBufferSource(),u=r.createGain(),h=r.createBiquadFilter();h.type="bandpass",h.frequency.value=1800,u.gain.value=.25,c.buffer=a,c.connect(h),h.connect(u),u.connect(r.destination),c.start()},alarm(){if(!t||!r)return;const o=r.createOscillator(),a=r.createGain();o.type="square",o.frequency.value=880,a.gain.value=.04,o.connect(a),a.connect(r.destination),o.start(),[.25,.5,.75].forEach((l,c)=>o.frequency.setValueAtTime(c%2?880:660,r.currentTime+l)),o.stop(r.currentTime+1)}};return s}function _T(r=document){r.querySelectorAll(".game").forEach(e=>e.remove()),r.querySelectorAll(".ch-body").forEach(e=>e.classList.add("open"))}const $n=q_();let S_=()=>0;const gT=r=>{S_=r,vo==null||vo.render()};let vo=null,Zh=null;const Oa=Y0(),E_=$0();let hr=null,An="en";const hc={get(r){try{return localStorage.getItem(r)}catch{return null}},set(r,e){try{localStorage.setItem(r,e)}catch{}}},b_=[],T_=r=>b_.push(r),za=()=>An;function Jh(r){An=r,z_(An),document.querySelectorAll("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.lang===An))),hc.set("fp-lang",An),location.hash.slice(1)!==An&&history.replaceState(null,"","#"+An),xT(),b_.forEach(e=>e(An))}function vT(){const r=e=>e.map(t=>`<span class="chip">${ft(t)}</span>`).join("");document.getElementById("m-blister").innerHTML=r(Gr.machines.blister),document.getElementById("m-sealing").innerHTML=r(Gr.machines.sealing)}function xT(){const r=Gr.stack,e=[["sk_auto",r.automation],["sk_hmi",r.hmi],["sk_field",r.field],["sk_ai",r.ai],["sk_cab",[Ti(An,"cab")]]];document.getElementById("gauges").innerHTML=e.map(([t,n])=>`<div class="gauge"><b>${ft(Ti(An,t))}</b><div class="chips">${n.map(i=>`<span class="chip${i.length>40?" wrap":""}">${ft(i)}</span>`).join("")}</div></div>`).join("")}function yT(){var e;document.querySelectorAll("[data-go]").forEach(t=>t.addEventListener("click",n=>{var i;n.preventDefault(),Zh?Zh.goTo(t.dataset.go):(i=document.getElementById(t.dataset.go))==null||i.scrollIntoView({behavior:"smooth"})}));const r=document.getElementById("btn-start");r==null||r.addEventListener("click",()=>$n.state==="running"?$n.stop():$n.start()),$n.on(t=>{r&&(r.textContent=Ti(An,t==="running"?"btn_stop":"btn_start"))}),document.querySelectorAll("[data-lang]").forEach(t=>t.addEventListener("click",()=>Jh(t.dataset.lang))),addEventListener("hashchange",()=>{const t=location.hash.slice(1);["de","en","es"].includes(t)&&t!==An&&Jh(t)}),(e=document.getElementById("btn-copy"))==null||e.addEventListener("click",async t=>{const n=t.currentTarget;try{await navigator.clipboard.writeText(Gr.email),n.textContent=Ti(An,"copied"),setTimeout(()=>n.textContent=Ti(An,"btn_copy"),1600)}catch{}})}document.documentElement.classList.add("js");vT();Y_($n);vo=$_($n,()=>S_(),za);T_(()=>vo.render());yT();H_(za,Gr);Jh(B_({hash:location.hash,stored:hc.get("fp-lang"),nav:navigator.language}));const Gn=mT();hr=pb(document.getElementById("gl"),$n,{light:Oa,lite:E_,onBreak:()=>{const r=document.documentElement;r.classList.remove("broke"),r.offsetWidth,r.classList.add("broke"),setTimeout(()=>r.classList.remove("broke"),900),[0,120,260].forEach(e=>setTimeout(()=>Gn.clack(),e))}});location.search.includes("debug")&&(window.__scene=hr);Zh=Gb(hr,{light:Oa,lite:E_,onProgress:r=>{Gn.setProgress(r),hr==null||hr.setProgress(r)}});const xo=document.getElementById("btn-sound"),w_=()=>{xo&&(xo.textContent=Gn.enabled?"SOUND ON":"SOUND OFF",xo.setAttribute("aria-pressed",String(Gn.enabled)))};xo==null||xo.addEventListener("click",()=>{Gn.enabled?Gn.disable():(Gn.enable(),Gn.music($n.state==="running")),w_()});$n.on(r=>{Gn.music(r==="running",r==="estop"),r==="estop"&&Gn.alarm()});eT(za,()=>Gn.clack());X_(za,{onOpen:()=>Gn.music(!1,!0),onClose:()=>Gn.music($n.state==="running")});Qb($n,za,r=>{r&&Gn.enable(),w_(),hr?hr.assemble({instant:Oa}).eventCallback("onComplete",()=>$n.start()):$n.stop()});const MT={getItem:r=>hc.get(r),setItem:(r,e)=>hc.set(r,e)},Ds=$b(Object.values(Gr.countries).flat(),MT),A_=document.getElementById("country-list"),C_=document.getElementById("seal-count");let ms=null;const Zo=document.getElementById("country-card");let Qh=null;const R_=r=>{Qh=r,Zo.innerHTML=r?Zb(r,An):"",Zo.classList.toggle("on",!!r),r&&(Zo.classList.remove("pop"),Zo.offsetWidth,Zo.classList.add("pop"))},P_=r=>{const e=Ds.toggle(r);ms==null||ms.focus(r),R_(e?r:null)},L_=()=>Kb(A_,Gr.countries,Ds,An,P_);Ds.on((r,e,t)=>{Gn.clack(),jb(A_,r,t!==!1),C_.textContent=Ds.count,vo.render()});C_.textContent=Ds.count;gT(()=>Ds.count);T_(()=>{L_(),Qh&&R_(Qh)});L_();if(hr){ms=Wb(document.getElementById("globe"),Gr.geo,Ds,{light:Oa,onPick:P_});const r=Yb(document.getElementById("hero-pills"),"F.PLAZA",{light:Oa});$n.on(e=>{ms==null||ms.setPaused(e==="estop"),r==null||r.setPaused(e==="estop")})}_T(document);
