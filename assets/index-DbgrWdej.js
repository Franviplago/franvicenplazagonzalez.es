var y_=Object.defineProperty;var M_=(r,e,t)=>e in r?y_(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Ge=(r,e,t)=>M_(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Ur={name:"Francisco Vicente Plaza González",short:"F. PLAZA",roleLine:"Automation Software Engineer × AI Integration",email:"franvi@hotmail.com",web:"https://franvicenplazagonzalez.es",photo:"img/fran-portrait.jpg",linkedin:"https://www.linkedin.com/in/francisco-vicente-plaza-gonzalez-13a93b105",countries:{europe:["ES","PT","DE","CH","AT","GB","GR","TR"],americas:["US","MX","PA","BR","AR"],asia:["IN","CN","ID"],oceania:["FJ"]},geo:{ES:[40.4,-3.7],PT:[38.7,-9.1],DE:[49,8.4],CH:[46.9,7.4],AT:[48.2,16.4],GB:[55.9,-3.2],GR:[37.98,23.7],TR:[39.9,32.9],US:[39.8,-98.6],MX:[19.4,-99.1],PA:[8.98,-79.5],BR:[-15.8,-47.9],AR:[-34.6,-58.4],IN:[19.1,72.9],CN:[31.2,121.5],ID:[-6.2,106.8],FJ:[-18.1,178.4]},jobs:[{id:"insece",from:"11/2026",to:null,org:"Insece S.L.",place:"Albacete"},{id:"romaco",from:"01/2015",to:"10/2026",org:"Romaco Pharmatechnik GmbH",place:"Karlsruhe"},{id:"edinburgh",from:"2013",to:"2014",org:"Edinburgh",place:"UK"},{id:"teacher",from:"11/2008",to:"06/2012",org:"Consejería de Educación CLM",place:"Albacete"},{id:"site",from:"02/2008",to:"11/2008",org:"SEMI-MAESSA",place:"Madrid"},{id:"tunnel",from:"10/2007",to:"02/2008",org:"ACCIONA",place:"Albacete"}],education:[{id:"ai-master",from:"2026",to:"06/2027",org:"Visual Business School · UTAMED"},{id:"med",from:"2010",to:"2011",org:"UCLM"},{id:"eng",from:"2005",to:"2008",org:"Universitat Politècnica de València"},{id:"ts",from:"2003",to:"2005",org:"CIPFP José Viguer · Valencia"}],machines:{blister:["N 760","N 920","N 921","N 950","N 960","Unity"],sealing:["HM 230","HM 350","HM 500","HM 600","HM 750"]},languages:[{id:"es",level:"native"},{id:"en",level:"fluent"},{id:"de",level:"B2"}],stack:{automation:["Schneider Machine Expert","LMC Motion","SoMachine","CODESYS","TIA Portal","Panasonic FPWIN","Lenze i500"],hmi:["zenon SCADA","Beijer X2 · iX Developer","Web HMI"],field:["Modbus TCP","Industrial Ethernet","VFD","Solar inverters","Irrigation pivots"],ai:["AI agents","Process automation"]}},S_={ch1:"FORMEN",ch2:"FÜLLEN",ch3:"SIEGELN",nav_contact:"Kontakt",hero_sub:"Elf Jahre Programmierung und Inbetriebnahme von Pharma-Verpackungsmaschinen in siebzehn Ländern. Heute bringe ich künstliche Intelligenz aufs Feld und in die Industrie.",hero_hint:"Scrollen, um die Linie zu starten",btn_start:"Start",btn_stop:"Stop",btn_story:"▶ Meine Geschichte in 1 Minute",story_close:"Schließen",btn_recruiter:"Lebenslauf in 30 Sekunden",drag_hint:"Ziehen, um die Maschine zu drehen",f_p1:"Aufgewachsen bin ich in einem Dorf in der Mancha. Dort habe ich gelernt, was ich seitdem an jeder Maschine anwende: beobachten, verstehen, wie sie funktioniert, und mit dem reparieren, was zur Hand ist.",f_p2:"Abitur und eine pragmatische Entscheidung: zuerst ein Handwerk. Staatlich geprüfter Techniker für Elektroinstallationen, danach das Ingenieurstudium.",f_p3:"Seitdem passe ich mich schnell an, was auch kommt, im Leben wie im Beruf: neue Sprache, neues Land, neue Technologie. Und ich gehe erst, wenn es läuft.",l_p1:"Elektrotechnik an der Polytechnischen Universität Valencia. Um es zu finanzieren, Elektriker-Geselle im Tunnel der Hochgeschwindigkeitsbahn: tagsüber Kabel, nachts die Abschlussarbeit.",l_p2:"Bauleiter in Madrid. Berufsschullehrer für angehende Elektriker. Als die Krise kam, Edinburgh: ein Jahr arbeiten, was es gab, und Englisch lernen.",l_p3:"Dann Deutschland. Ich kam ohne Deutschkenntnisse und fast ohne Praxis in der Automatisierung. Ich lernte beides gleichzeitig: morgens Maschinen, abends die Sprache.",l_p4:"Elf Jahre bei Romaco Pharmatechnik: Software für Blister- und Siegelmaschinen, Neuanlagen und SPS-Upgrades, Inbetriebnahmen auf vier Kontinenten. Jede Maschine lief, als ich ging.",st_years:"Jahre Automatisierung von Pharma-Verpackung",st_countries:"Länder mit Inbetriebnahmen",st_continents:"Kontinente",st_running:"Maschinen stillstehend hinterlassen",globe_title:"Siebzehn Länder. Tippe jedes an, um es zu versiegeln.",globe_hint:"Ziehen zum Drehen · Punkt antippen",globe_count:"versiegelt",cc_clients:"Kunden",cc_none:"Inbetriebnahmen und Service",cc_hint:"Nochmals tippen, um das Siegel zu entfernen",g_skip:"Überspringen",g_done:"Nächste Station ↓",g_title1:"Baue die Formstation zusammen",g_help1:"Ziehe jedes Teil an seinen Platz oder tippe es an und dann den Platz.",g1_heater:"Heizplatte",g1_die:"Formwerkzeug",g1_servo:"Hubservo",g1_sensor:"Temperatursensor",g_ok1:"Station montiert · Formen OK",g_title2:"Fülle den Blister",g_help2:"Ziehe die Tabletten in die Näpfe oder tippe jeden Napf an.",g_ok2:"10/10 · Füllen OK",g_title3:"Siegle den Blister",g_help3:"Ziehe die Alufolie über den Blister und halte „Siegeln“ gedrückt.",g_press:"Zum Siegeln halten",g_ok3:"Siegeln OK · 180 °C",g_foil:"Alu-Deckfolie",g_place:"Folie auflegen",ct_europe:"Europa",ct_americas:"Amerika",ct_asia:"Asien",ct_oceania:"Ozeanien",m_title:"Die Maschinen, die ich programmiert habe",m_blister:"Blistermaschinen",m_sealing:"Siegelmaschinen",m_note:"Neuanlagen und SPS-Upgrades: aktuelle Software auf Hardware früherer Generationen zum Laufen bringen.",cab:"Qualifiziert für Arbeiten an Schaltschränken, was ein reines Software-Profil nicht bieten kann.",fo_label:"PROJECT_FILES / DO_NOT_OPEN",fo_open:"Öffnen",fo_close:"Schließen",fo_title:"Zwischenzeugnis · Romaco Pharmatechnik GmbH · 03/2026",fo_q1:"Seine Arbeitsmoral und Einsatzbereitschaft sind immer herausragend.",fo_q2:"Auch schwierigste Sachverhalte kann er jederzeit vollständig erfassen und immer zutreffend lösen.",fo_q3:"Herr Plaza hat Projekte in zahlreichen Ländern und auf verschiedenen Kontinenten erfolgreich abgewickelt.",fo_tr:"Originalwortlaut",s_p1:"Heute koordiniere ich bei Insece S.L. die Engineering-Abteilung und entwickle neue Anwendungen. Bewässerungsautomation rund um Albacete und La Roda: Kreisberegnung, Sektoren, Pumpen, Frequenzumrichter, Solarfelder und Wechselrichter sowie webbasierte Bewässerungs- und Anbausteuerung.",s_p2:"Parallel absolviere ich den Master in angewandter KI und Optimierung von Produktionsprozessen. Wieder neues Terrain. Wie immer.",s_seek:"Ich suche eine Position als Automation Software Engineer oder für KI-Integration in industriellen Prozessen. Europa, Vereinigtes Königreich oder USA.",sk_title:"Bedienfeld",sk_auto:"SPS & Motion",sk_hmi:"HMI & SCADA",sk_field:"Feld & Energie",sk_ai:"Künstliche Intelligenz",sk_cab:"Schaltschränke",fin_seal:"Released · 2026 · Status: Available",contact_title:"Sprechen wir.",contact_text:"Ich antworte auf Deutsch, Englisch oder Spanisch.",btn_email:"E-Mail senden",btn_copy:"E-Mail kopieren",copied:"Kopiert",btn_linkedin:"LinkedIn",hmi_booting:"HOCHFAHREN",hmi_idle:"BEREIT",hmi_running:"IN BETRIEB",hmi_estop:"NOT-AUS",hmi_countries:"Länder",hmi_status:"Status",hmi_available:"VERFÜGBAR",es_label:"Not-Aus",es_title:"Not-Aus ausgelöst",es_text:"Alles steht. Wie in der Produktion: Nichts bewegt sich bis zur Quittierung.",es_reset:"Quittieren",rc_summary:"Profil",rc_skills:"Kenntnisse",rc_machines:"Maschinen",rc_countries:"Länder & Kunden",rc_blister:"Blistermaschinen",rc_sealing:"Siegelmaschinen",rc_loc:"Villarta (Cuenca), Spanien",rc_profile:"Automatisierungsingenieur mit über elf Jahren Erfahrung in Programmierung und Inbetriebnahme pharmazeutischer Verpackungsmaschinen (Blister- und Siegelmaschinen) in 17 Ländern. Verbindet SPS und Motion, HMI/SCADA und Schaltschränke mit der Integration von KI in Produktionsprozesse. Derzeit Koordination von Engineering und F&E bei Insece.",jd_edinburgh:"Arbeit in Schottland, um mein Englisch auf professionelles Niveau zu bringen.",jd_teacher:"Unterricht in Elektroinstallation und Automatisierung: Schaltschränke, SPS und Normen.",jd_site:"Bauleitung Elektroinstallationen: Planung, Teams und Subunternehmer.",jd_tunnel:"Elektroinstallation im Hochgeschwindigkeits-Bahntunnel parallel zum Ingenieurstudium.",rc_title:"Lebenslauf in 30 Sekunden",rc_close:"Schließen",rc_exp:"Erfahrung",rc_edu:"Ausbildung",rc_lang:"Sprachen",rc_contact:"Kontakt",rc_print:"Drucken / PDF",rc_now:"heute",jt_insece:"Koordination Engineering & F&E",jt_romaco:"Automation Engineer",jt_edinburgh:"Arbeits- und Sprachjahr",jt_teacher:"Berufsschullehrer Elektroinstallation",jt_site:"Bauleiter",jt_tunnel:"Elektriker-Geselle, Tunnel der Hochgeschwindigkeitsbahn",jd_insece:"Bewässerungs- und Solarautomation (Panasonic FPWIN, Beijer X2 / iX Developer, Websteuerung). KI-Anwendungen.",jd_romaco:"Software für Blister- und Siegelmaschinen (Schneider Machine Expert / LMC, CODESYS, zenon). SPS-Upgrades, Inbetriebnahme und Schulung in 17 Ländern.",e_ai:"Master in angewandter KI und Optimierung von Produktionsprozessen",e_ai_to:"Abschluss 06/2027",e_med:"Master of Education (Sekundarstufe & Berufsbildung)",e_eng:"Elektrotechnik (Ingeniería Técnica)",e_ts:"Staatlich geprüfter Techniker für Elektroinstallationen",lg_es:"Spanisch",lg_en:"Englisch",lg_de:"Deutsch",lv_native:"Muttersprache",lv_fluent:"fließend",lv_b2:"B2, sichere Konversation",pl_hello:"Hola · Hallo · Hello",pl_sound:"Mit Ton starten",pl_mute:"Ohne Ton starten",pl_ready:"Linie bereit",foot:"Entworfen und gebaut wie eine Maschine: damit sie läuft."},E_={ch1:"FORMING",ch2:"FILLING",ch3:"SEALING",nav_contact:"Contact",hero_sub:"Eleven years programming and commissioning pharmaceutical packaging machines in seventeen countries. Now I bring artificial intelligence to farms and factories.",hero_hint:"Scroll to start the line",btn_start:"Start",btn_stop:"Stop",btn_story:"▶ My story in 1 minute",story_close:"Close",btn_recruiter:"CV in 30 seconds",drag_hint:"Drag to rotate the machine",f_p1:"I grew up in a village in La Mancha. That is where I learned what I have since applied to every machine: observe, understand how it works and fix it with whatever is at hand.",f_p2:"Sixth form and a practical decision: learn a trade first. Higher Technician in Electrical Installations, then engineering.",f_p3:"Ever since, I adapt quickly to whatever comes, in life and at work: a new language, a new country, a new technology. And I don't leave until it runs.",l_p1:"Electrical Engineering at the Polytechnic University of Valencia. To pay for it, qualified electrician in the high-speed rail tunnel: cable by day, thesis by night.",l_p2:"Site manager in Madrid. Vocational teacher training new electricians. When the crisis hit, Edinburgh: a year working whatever came along and learning English.",l_p3:"Then Germany. I arrived without speaking German and with almost no hands-on automation experience. I learned both at once: machines in the morning, language in the evening.",l_p4:"Eleven years at Romaco Pharmatechnik: software for blister and sealing machines, new builds and PLC upgrades, commissioning on four continents. Every machine was left running.",st_years:"years automating pharma packaging",st_countries:"countries commissioned",st_continents:"continents",st_running:"machines left stopped",globe_title:"Seventeen countries. Tap each one to seal it.",globe_hint:"Drag to spin · tap a point",globe_count:"sealed",cc_clients:"Clients",cc_none:"Commissioning and service",cc_hint:"Tap again to remove the seal",g_skip:"Skip",g_done:"Next station ↓",g_title1:"Assemble the forming station",g_help1:"Drag each part into its slot, or tap it and then tap the slot.",g1_heater:"Heating plate",g1_die:"Forming die",g1_servo:"Lift servo",g1_sensor:"Temperature sensor",g_ok1:"Station assembled · Forming OK",g_title2:"Fill the blister",g_help2:"Drag the tablets into the cavities, or tap each cavity.",g_ok2:"10/10 · Filling OK",g_title3:"Seal the blister",g_help3:"Drag the aluminium foil over the blister and hold “Seal”.",g_press:"Hold to seal",g_ok3:"Sealing OK · 180 °C",g_foil:"Aluminium foil",g_place:"Place foil",ct_europe:"Europe",ct_americas:"Americas",ct_asia:"Asia",ct_oceania:"Oceania",m_title:"The machines I programmed",m_blister:"Blister machines",m_sealing:"Sealing machines",m_note:"New machines and PLC upgrades: making today's software run on previous-generation hardware.",cab:"Qualified to work on electrical control cabinets, something a pure software profile cannot offer.",fo_label:"PROJECT_FILES / DO_NOT_OPEN",fo_open:"Open",fo_close:"Close",fo_title:"Interim reference · Romaco Pharmatechnik GmbH · 03/2026",fo_q1:"His work ethic and commitment are always outstanding.",fo_q2:"He fully grasps even the most difficult matters at any time and always solves them correctly.",fo_q3:"He has successfully completed projects in numerous countries and on different continents.",fo_tr:"Translated from the German original",s_p1:"Today, at Insece S.L., I coordinate the engineering department and develop new applications. Irrigation automation around Albacete and La Roda: pivots, sectors, pumps, drives, solar fields and inverters, plus web-based irrigation and crop control.",s_p2:"At the same time I am studying a Master's in Applied AI and Production Process Optimisation. New ground again. As always.",s_seek:"Looking for an Automation Software Engineer role or AI integration in industrial processes. Europe, the UK or the US.",sk_title:"Control panel",sk_auto:"PLC & motion",sk_hmi:"HMI & SCADA",sk_field:"Field & energy",sk_ai:"Artificial intelligence",sk_cab:"Control cabinets",fin_seal:"Released · 2026 · Status: Available",contact_title:"Let's talk.",contact_text:"I answer in English, German or Spanish.",btn_email:"Send email",btn_copy:"Copy email",copied:"Copied",btn_linkedin:"LinkedIn",hmi_booting:"BOOTING",hmi_idle:"READY",hmi_running:"RUNNING",hmi_estop:"EMERGENCY STOP",hmi_countries:"Countries",hmi_status:"Status",hmi_available:"AVAILABLE",es_label:"Emergency stop",es_title:"Emergency stop activated",es_text:"Everything halted. Just like on the shop floor: nothing moves until reset.",es_reset:"Reset",rc_summary:"Profile",rc_skills:"Skills",rc_machines:"Machines",rc_countries:"Countries & clients",rc_blister:"Blister machines",rc_sealing:"Sealing machines",rc_loc:"Villarta (Cuenca), Spain",rc_profile:"Automation engineer with more than eleven years programming and commissioning pharmaceutical packaging machinery (blister and sealing machines) in 17 countries. Combines PLC and motion, HMI/SCADA and control cabinets with AI integration in production processes. Currently coordinating engineering and R&D at Insece.",jd_edinburgh:"Worked in Scotland to bring my English to a professional level.",jd_teacher:"Taught electrical installations and automation: control cabinets, PLC and regulations.",jd_site:"Site management of electrical installations: planning, crews and subcontractors.",jd_tunnel:"Electrical installation in the high-speed rail tunnel while finishing my engineering degree.",rc_title:"CV in 30 seconds",rc_close:"Close",rc_exp:"Experience",rc_edu:"Education",rc_lang:"Languages",rc_contact:"Contact",rc_print:"Print / PDF",rc_now:"now",jt_insece:"Engineering coordination & R&D",jt_romaco:"Automation Engineer",jt_edinburgh:"Work & English year",jt_teacher:"Vocational teacher, electrical installations",jt_site:"Site manager",jt_tunnel:"Qualified electrician, high-speed rail tunnel",jd_insece:"Irrigation and solar automation (Panasonic FPWIN, Beijer X2 / iX Developer, web control). AI applications.",jd_romaco:"Software for blister and sealing machines (Schneider Machine Expert / LMC, CODESYS, zenon). PLC upgrades, commissioning and training in 17 countries.",e_ai:"Master's in Applied AI and Production Process Optimisation",e_ai_to:"completing 06/2027",e_med:"Master of Education (secondary & vocational)",e_eng:"Electrical Engineering (Ingeniería Técnica)",e_ts:"Higher Technician in Electrical Installations",lg_es:"Spanish",lg_en:"English",lg_de:"German",lv_native:"native",lv_fluent:"fluent",lv_b2:"B2, fluent conversation",pl_hello:"Hola · Hallo · Hello",pl_sound:"Enter with sound",pl_mute:"Enter without sound",pl_ready:"Line ready",foot:"Designed and built like a machine: to keep running."},b_={ch1:"FORMADO",ch2:"LLENADO",ch3:"SELLADO",nav_contact:"Contacto",hero_sub:"Once años programando y poniendo en marcha máquinas de packaging farmacéutico en diecisiete países. Ahora llevo la inteligencia artificial al campo y a la industria.",hero_hint:"Haz scroll para arrancar la línea",btn_start:"Start",btn_stop:"Stop",btn_story:"▶ Mi historia en 1 minuto",story_close:"Cerrar",btn_recruiter:"CV en 30 segundos",drag_hint:"Arrastra para girar la máquina",f_p1:"Crecí en un pueblo de La Mancha. Allí aprendí lo que después he aplicado en cada máquina: observar, entender cómo funciona y arreglarlo con lo que tienes a mano.",f_p2:"Bachillerato y una decisión práctica: aprender primero un oficio. Técnico Superior en Instalaciones Electrotécnicas, y después la ingeniería.",f_p3:"Desde entonces me adapto rápido a lo que venga, en la vida y en el trabajo: idioma nuevo, país nuevo, tecnología nueva. Y no me voy hasta que funciona.",l_p1:"Ingeniería Técnica en Electricidad en la UPV. Para pagarla, oficial de primera electricista en el túnel del AVE: de día cable, de noche el proyecto.",l_p2:"Jefe de obra en Madrid. Profesor de FP formando a nuevos electricistas. Cuando llegó la crisis, Edimburgo: un año trabajando de lo que hubiera y aprendiendo inglés.",l_p3:"Después, Alemania. Llegué sin hablar alemán y casi sin experiencia en automatización. Aprendí las dos cosas a la vez: máquinas por la mañana, idioma por la tarde.",l_p4:"Once años en Romaco Pharmatechnik: software de blisteras y selladoras, máquinas nuevas y PLC upgrades, puestas en marcha en cuatro continentes. Todas las máquinas se quedaron funcionando.",st_years:"años automatizando packaging farmacéutico",st_countries:"países con puestas en marcha",st_continents:"continentes",st_running:"máquinas paradas al irme",globe_title:"Diecisiete países. Toca cada uno para sellarlo.",globe_hint:"Arrastra para girar · toca un punto",globe_count:"sellados",cc_clients:"Clientes",cc_none:"Puestas en marcha y servicio",cc_hint:"Toca de nuevo para quitar el sello",g_skip:"Saltar",g_done:"Siguiente estación ↓",g_title1:"Monta la estación de formado",g_help1:"Arrastra cada pieza a su hueco, o tócala y después toca el hueco.",g1_heater:"Placa calefactora",g1_die:"Molde de formado",g1_servo:"Servo de elevación",g1_sensor:"Sensor de temperatura",g_ok1:"Estación montada · Formado OK",g_title2:"Llena el blíster",g_help2:"Arrastra las tabletas a los alvéolos, o toca cada alvéolo.",g_ok2:"10/10 · Llenado OK",g_title3:"Sella el blíster",g_help3:"Arrastra la lámina de aluminio encima del blíster y mantén pulsado «Sellar».",g_press:"Mantén para sellar",g_ok3:"Sellado OK · 180 °C",g_foil:"Lámina de aluminio",g_place:"Colocar lámina",ct_europe:"Europa",ct_americas:"América",ct_asia:"Asia",ct_oceania:"Oceanía",m_title:"Las máquinas que he programado",m_blister:"Blisteras",m_sealing:"Selladoras",m_note:"Máquinas nuevas y PLC upgrades: hacer que el software actual funcione en hardware de generaciones anteriores.",cab:"Cualificado para actuar sobre cuadros eléctricos, algo que un perfil solo de software no puede ofrecer.",fo_label:"PROJECT_FILES / DO_NOT_OPEN",fo_open:"Abrir",fo_close:"Cerrar",fo_title:"Zwischenzeugnis · Romaco Pharmatechnik GmbH · 03/2026",fo_q1:"Su ética de trabajo y su compromiso son siempre sobresalientes.",fo_q2:"Comprende por completo incluso las cuestiones más difíciles y siempre las resuelve correctamente.",fo_q3:"Ha completado con éxito proyectos en numerosos países y en distintos continentes.",fo_tr:"Traducción del original alemán",s_p1:"Hoy, en Insece S.L., coordino el departamento de ingeniería y desarrollo nuevas aplicaciones. Automatización de riego en Albacete y La Roda: pivots, sectores, bombas, variadores, campos solares e inversores, y control de riego y cultivos por web.",s_p2:"Al mismo tiempo curso el Máster en IA Aplicada y Optimización de Procesos Productivos. Un terreno nuevo otra vez. Como siempre.",s_seek:"Busco un puesto de Automation Software Engineer o de integración de IA en procesos industriales. Europa, Reino Unido o EE. UU.",sk_title:"Cuadro de mando",sk_auto:"PLC y Motion",sk_hmi:"HMI y SCADA",sk_field:"Campo y energía",sk_ai:"Inteligencia artificial",sk_cab:"Cuadros eléctricos",fin_seal:"Released · 2026 · Status: Available",contact_title:"Hablemos.",contact_text:"Respondo en español, alemán o inglés.",btn_email:"Enviar email",btn_copy:"Copiar email",copied:"Copiado",btn_linkedin:"LinkedIn",hmi_booting:"ARRANCANDO",hmi_idle:"PREPARADA",hmi_running:"EN MARCHA",hmi_estop:"PARADA DE EMERGENCIA",hmi_countries:"Países",hmi_status:"Estado",hmi_available:"DISPONIBLE",es_label:"Parada de emergencia",es_title:"Parada de emergencia activada",es_text:"Todo detenido. Como en planta: nada se mueve hasta rearmar.",es_reset:"Rearmar",rc_summary:"Perfil",rc_skills:"Competencias",rc_machines:"Máquinas",rc_countries:"Países y clientes",rc_blister:"Blisteras",rc_sealing:"Selladoras",rc_loc:"Villarta (Cuenca), España",rc_profile:"Ingeniero de automatización con más de once años programando y poniendo en marcha maquinaria farmacéutica de packaging (blisteras y selladoras) en 17 países. Une PLC y Motion, HMI/SCADA y cuadros eléctricos con la integración de IA en procesos productivos. Hoy coordina ingeniería e I+D+i en Insece.",jd_edinburgh:"Trabajo en Escocia para llevar el inglés a nivel profesional.",jd_teacher:"Docencia en instalaciones eléctricas y automatismos: cuadros, PLC y normativa.",jd_site:"Jefatura de obra de instalaciones eléctricas: planificación, equipos y subcontratas.",jd_tunnel:"Instalación eléctrica en el túnel del AVE mientras terminaba la ingeniería.",rc_title:"CV en 30 segundos",rc_close:"Cerrar",rc_exp:"Experiencia",rc_edu:"Formación",rc_lang:"Idiomas",rc_contact:"Contacto",rc_print:"Imprimir / PDF",rc_now:"hoy",jt_insece:"Coordinación de ingeniería e I+D+i",jt_romaco:"Automation Engineer",jt_edinburgh:"Año de trabajo e inglés",jt_teacher:"Profesor de FP, instalaciones eléctricas",jt_site:"Jefe de obra",jt_tunnel:"Oficial 1ª electricista, túnel del AVE",jd_insece:"Automatización de riego y energía solar (Panasonic FPWIN, Beijer X2 / iX Developer, control web). Aplicaciones de IA.",jd_romaco:"Software de blisteras y selladoras (Schneider Machine Expert / LMC, CODESYS, zenon). PLC upgrades, puestas en marcha y formación en 17 países.",e_ai:"Máster en IA Aplicada y Optimización de Procesos Productivos",e_ai_to:"finaliza 06/2027",e_med:"Máster en Educación Secundaria y FP",e_eng:"Ingeniería Técnica en Electricidad",e_ts:"Técnico Superior en Instalaciones Electrotécnicas",lg_es:"Español",lg_en:"Inglés",lg_de:"Alemán",lv_native:"nativo",lv_fluent:"fluido",lv_b2:"B2, conversación fluida",pl_hello:"Hola · Hallo · Hello",pl_sound:"Entrar con sonido",pl_mute:"Entrar sin sonido",pl_ready:"Línea lista",foot:"Diseñado y programado como una máquina: para seguir funcionando."},Bl={de:S_,en:E_,es:b_},T_=["de","en","es"],_c=r=>T_.includes(r)?r:null;function w_({hash:r,stored:e,nav:t}={}){return _c((r||"").replace("#",""))||_c(e)||_c((t||"").slice(0,2).toLowerCase())||"en"}function gi(r,e){var t;return((t=Bl[r])==null?void 0:t[e])??Bl.en[e]??e}function A_(r,e=document){const t=Bl[r]||Bl.en;e.documentElement&&(e.documentElement.lang=r),e.querySelectorAll("[data-i18n]").forEach(n=>{const i=t[n.dataset.i18n];i!=null&&(n.textContent=i)}),e.querySelectorAll("[data-i18n-aria]").forEach(n=>{const i=t[n.dataset.i18nAria];i!=null&&n.setAttribute("aria-label",i)})}const cn=r=>`<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}<path d="M6 74h108" opacity=".35"/></svg>`,un={windmill:cn('<path d="M52 74l4-40h8l4 40z"/><path d="M50 34h20l-10-10z"/><path d="M60 30L36 12M60 30l22-20M60 30l20 22M60 30L40 50"/><circle cx="60" cy="30" r="3"/><path d="M57 74v-10h6v10"/>'),tram:cn('<rect x="34" y="28" width="52" height="34" rx="6"/><path d="M34 44h52M46 28v16M60 28v16M74 28v16"/><path d="M60 28V14M52 14h16"/><circle cx="46" cy="66" r="4"/><circle cx="74" cy="66" r="4"/>'),gate:cn('<path d="M24 30h72M28 30v44M40 30v44M54 30v44M66 30v44M80 30v44M92 30v44"/><path d="M22 24h76v6H22z"/><path d="M50 24l6-10h8l6 10"/><path d="M56 14l4-4 4 4"/>'),matterhorn:cn('<path d="M14 74l30-34 10 8 16-36 34 62"/><path d="M62 30l6 6 6-4" opacity=".7"/><path d="M8 74l20-18 10 8"/>'),wheel:cn('<circle cx="60" cy="38" r="26"/><circle cx="60" cy="38" r="3"/><path d="M60 12v52M34 38h52M42 20l36 36M78 20L42 56"/><path d="M50 64l10 10 10-10"/>'),castle:cn('<path d="M10 74c10-14 22-18 38-18h28c16 0 26 6 34 18"/><path d="M38 56V38h12v-6h6v6h8v-6h6v6h12v18"/><path d="M38 38v-6h4v6M76 38v-6h4v6"/><path d="M58 56v-8h4v8"/>'),parthenon:cn('<path d="M20 30l40-16 40 16z"/><path d="M18 30h84v5H18z"/><path d="M26 35v32M38 35v32M50 35v32M62 35v32M74 35v32M86 35v32M98 35v32" opacity=".9"/><path d="M16 67h88v7H16z"/>'),balloon:cn('<path d="M60 12c14 0 22 10 22 22 0 12-12 20-16 26h-12c-4-6-16-14-16-26 0-12 8-22 22-22z"/><path d="M54 60v8h12v-8"/><path d="M60 12c-6 8-6 40 0 48M60 12c6 8 6 40 0 48"/><circle cx="26" cy="30" r="7"/><path d="M24 37v6h4v-6"/><circle cx="96" cy="22" r="6"/><path d="M94 28v5h4v-5"/>'),liberty:cn('<path d="M60 74V58"/><path d="M48 74l4-16h16l4 16"/><path d="M54 58l2-22h8l2 22"/><circle cx="60" cy="30" r="5"/><path d="M52 24l8-8 8 8M56 22l4-10 4 10"/><path d="M64 34l10-14"/><path d="M72 14l4 4-4 4-4-4z"/>'),pyramid:cn('<path d="M16 74l14-12h60l14 12"/><path d="M30 62l10-12h40l10 12"/><path d="M40 50l8-12h24l8 12"/><path d="M48 38v-10h24v10"/><path d="M56 74V40h8v34" opacity=".8"/>'),canal:cn('<path d="M8 60h104"/><path d="M8 68c8 4 16 4 24 0s16-4 24 0 16 4 24 0 16-4 24 0"/><path d="M28 60l6-12h48l6 12"/><path d="M40 48v-10h28v10M50 38v-8h10"/><path d="M8 40v20M112 40v20"/>'),sugarloaf:cn('<path d="M10 74c6-20 14-34 24-34 10 0 12 34 12 34"/><path d="M46 74c4-30 14-52 30-52 16 0 24 30 28 52"/><path d="M34 40L76 22"/><rect x="52" y="30" width="6" height="5" rx="1"/>'),obelisk:cn('<path d="M54 74l2-54 4-8 4 8 2 54z"/><path d="M48 74h24"/><path d="M57 40h6" opacity=".6"/><path d="M20 74V54h12v20M88 74V50h12v24" opacity=".6"/>'),wall:cn('<path d="M4 58c14-10 22-20 36-20s20 14 34 14 24-14 42-20"/><path d="M4 66c14-10 22-20 36-20s20 14 34 14 24-14 42-20"/><path d="M38 38v-6h6v6M76 52v-6h6v6M100 36v-6h6v6"/>'),stupa:cn('<path d="M18 74h84M24 74v-8h72v8M32 66v-8h56v8M40 58v-8h40v8"/><path d="M46 50c0-10 6-16 14-16s14 6 14 16"/><path d="M60 34V20"/><circle cx="60" cy="18" r="2"/>'),taj:cn('<path d="M40 74V44h40v30"/><path d="M44 44c0-12 7-20 16-26 9 6 16 14 16 26"/><path d="M60 18v-6"/><circle cx="60" cy="11" r="1.5"/><path d="M54 74V58c0-4 3-7 6-7s6 3 6 7v16"/><path d="M22 74V34M98 74V34"/><path d="M19 34h6M95 34h6M22 34c0-4 1-6 0-8M98 34c0-4-1-6 0-8" opacity=".8"/><path d="M32 74V52h8M88 74V52h-8"/>'),palm:cn('<path d="M60 74c2-14 4-28 2-44"/><path d="M62 30c-8-8-20-8-28-2M62 30c8-10 20-10 28-4M62 30c-2-10-10-16-18-16M62 30c4-10 14-14 22-12"/><path d="M20 74c10-6 24-8 40-8s30 2 40 8"/><circle cx="60" cy="34" r="2.5"/>')},Gp={ES:{landmark:"Molinos de La Mancha",icon:un.windmill,clients:["Alter","Cinfa"]},PT:{landmark:"Elétrico de Lisboa",icon:un.tram,clients:["Bial"]},DE:{landmark:"Brandenburger Tor",icon:un.gate,clients:["Kukident","Bayer"]},CH:{landmark:"Matterhorn",icon:un.matterhorn,clients:["Ferring","Konnapharma"]},AT:{landmark:"Wiener Riesenrad",icon:un.wheel,clients:["Sandoz"]},GB:{landmark:"Edinburgh Castle",icon:un.castle,clients:["Aspar"]},GR:{landmark:"Parthenon",icon:un.parthenon,clients:["Elpen","Rontis"]},TR:{landmark:"Kapadokya",icon:un.balloon,clients:["Sanofi"]},US:{landmark:"Statue of Liberty",icon:un.liberty,clients:["GSK"]},MX:{landmark:"Chichén Itzá",icon:un.pyramid,clients:["Bayer","Progela","Takeda"]},PA:{landmark:"Canal de Panamá",icon:un.canal,clients:["GSK"]},BR:{landmark:"Pão de Açúcar",icon:un.sugarloaf,clients:["Brainfarma"]},AR:{landmark:"Obelisco de Buenos Aires",icon:un.obelisk,clients:["Bagó","Bernabó"]},IN:{landmark:"Taj Mahal",icon:un.taj,clients:["Ajanta"]},CN:{landmark:"长城 · Great Wall",icon:un.wall,clients:["Chengde"]},ID:{landmark:"Borobudur",icon:un.stupa,clients:["Konimex","Supra"]},FJ:{landmark:"Fiji Islands",icon:un.palm,clients:["Douglas"]}},ut=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),C_=(r,e)=>{try{return new Intl.DisplayNames([e],{type:"region"}).of(r)}catch{return r}};function R_(r,e){const t=h=>ut(gi(e,h)),n=r.jobs.map(h=>`
    <li data-job="${ut(h.id)}"><span class="rc-when">${ut(h.from)} – ${h.to?ut(h.to):t("rc_now")}</span>
      <div><b>${t("jt_"+h.id)}</b><span class="rc-org">${ut(h.org)} · ${ut(h.place)}</span>
      <p class="rc-desc">${t("jd_"+h.id)}</p></div></li>`).join(""),i=r.education.map(h=>`
    <li><span class="rc-when">${h.id==="ai-master"?t("e_ai_to"):ut(h.from)+" – "+ut(h.to)}</span>
      <div><b>${t("e_"+h.id.replace("-master",""))}</b><span class="rc-org">${ut(h.org)}</span></div></li>`).join(""),s={native:"lv_native",fluent:"lv_fluent",B2:"lv_b2"},o=r.languages.map(h=>`<li><b>${t("lg_"+h.id)}</b> · ${t(s[h.level])}</li>`).join(""),a=[["auto","automation"],["hmi","hmi"],["field","field"],["ai","ai"]].map(([h,d])=>`<li><b>${t("sk_"+h)}</b> ${r.stack[d].map(ut).join(" · ")}</li>`).join(""),l=Object.values(r.countries).flat().map(h=>{var f;const d=((f=Gp[h])==null?void 0:f.clients)||[];return`<li><b>${ut(C_(h,e))}</b>${d.length?" · "+d.map(ut).join(", "):""}</li>`}).join(""),c=ut(r.web||""),u=ut((r.web||"").replace(/^https?:\/\//,""));return`
  <header class="rc-head">
    ${r.photo?`<img class="rc-photo" src="${ut(r.photo)}" alt="${ut(r.name)}" width="120" height="144">`:""}
    <div class="rc-id"><h2>${ut(r.name)}</h2><p class="rc-role">${ut(r.roleLine)}</p>
      <ul class="rc-contact">
        <li>${t("rc_loc")}</li>
        <li><a href="mailto:${ut(r.email)}">${ut(r.email)}</a></li>
        ${c?`<li><a href="${c}">${u}</a></li>`:""}
        <li><a href="${ut(r.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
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
        <li><b>${t("rc_blister")}</b> ${r.machines.blister.map(ut).join(" · ")}</li>
        <li><b>${t("rc_sealing")}</b> ${r.machines.sealing.map(ut).join(" · ")}</li></ul></section>
      <section><h3>${t("rc_countries")}</h3><ul class="rc-countries">${l}</ul></section>
    </aside>
  </div>`}function P_(r,e){var s,o;const t=document.getElementById("recruiter"),n=document.getElementById("recruiter-body");if(!t||!n)return;const i=()=>{n.innerHTML=R_(e,r()),t.showModal?t.showModal():t.setAttribute("open","")};return document.querySelectorAll("[data-open-recruiter]").forEach(a=>a.addEventListener("click",i)),(s=document.getElementById("recruiter-close"))==null||s.addEventListener("click",()=>{var a;return(a=t.close)==null?void 0:a.call(t)}),(o=document.getElementById("recruiter-print"))==null||o.addEventListener("click",()=>{try{window.print()}catch{}}),t.addEventListener("click",a=>{var l;a.target===t&&((l=t.close)==null||l.call(t))}),{open:i}}const L_={es:"Español",en:"English",de:"Deutsch"};function D_(r){return`<video class="story-video" controls playsinline preload="metadata" poster="film/poster.jpg" width="1280" height="720">
    <source src="film/story.mp4" type="video/mp4">${Object.entries(L_).map(([t,n])=>`<track kind="subtitles" src="film/story.${t}.vtt" srclang="${t}" label="${n}"${t===r?" default":""}>`).join("")}</video>`}function I_(r,{onOpen:e=()=>{},onClose:t=()=>{}}={}){var a;const n=document.getElementById("story"),i=document.getElementById("story-body");if(!n||!i)return;const s=()=>{var l,c;(l=i.querySelector("video"))==null||l.pause(),(c=n.close)==null||c.call(n)},o=()=>{var c,u;i.innerHTML=D_(r()),n.showModal?n.showModal():n.setAttribute("open",""),e();const l=i.querySelector("video");try{const h=(c=l==null?void 0:l.play)==null?void 0:c.call(l);(u=h==null?void 0:h.catch)==null||u.call(h,()=>{})}catch{}};return document.querySelectorAll("[data-open-story]").forEach(l=>l.addEventListener("click",o)),(a=document.getElementById("story-close"))==null||a.addEventListener("click",s),n.addEventListener("click",l=>{l.target===n&&s()}),n.addEventListener("close",()=>{i.innerHTML="",t()}),{open:o,close:s}}function U_(){const r=[],e={state:"booting",prev:null,on(n){return r.push(n),()=>r.splice(r.indexOf(n),1)},start(){t("running")},stop(){t("idle")},estop(){e.state!=="estop"&&(e.prev=e.state,t("estop",!0))},reset(){if(e.state!=="estop")return;const n=e.prev||"idle";e.prev=null,t(n,!0)}};function t(n,i=!1){if(!i&&e.state==="estop"||n===e.state)return;const s=e.state;e.state=n,r.forEach(o=>o(n,s))}return e}function N_(r){const e=document.getElementById("estop"),t=document.getElementById("estop-overlay"),n=document.getElementById("estop-reset");!e||!t||!n||(e.addEventListener("click",()=>r.estop()),n.addEventListener("click",()=>r.reset()),r.on(i=>{const s=i==="estop";document.documentElement.classList.toggle("is-estop",s),t.hidden=!s,e.setAttribute("aria-pressed",String(s)),s?n.focus():e.focus({preventScroll:!0})}))}function O_(r,e,t,n=17){const i=document.getElementById("hmi-led"),s=document.getElementById("hmi-state"),o=document.getElementById("hmi-count"),a=document.getElementById("hmi-clock"),l=()=>{s&&(s.textContent=gi(t(),"hmi_"+r.state)),i&&(i.className="led "+r.state),o&&(o.textContent=`${e()}/${n}`)};if(r.on(l),l(),a){const c=()=>{a.textContent=new Date().toLocaleTimeString("de-DE",{hour12:!1})};c(),setInterval(()=>{r.state!=="estop"&&c()},1e3)}return{render:l}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vh="170",F_=0,Hf=1,B_=2,Wp=1,Xp=2,ji=3,Nr=0,Nn=1,fi=2,Cr=0,no=1,Vf=2,Gf=3,Wf=4,z_=5,ts=100,k_=101,H_=102,V_=103,G_=104,W_=200,X_=201,q_=202,Y_=203,vu=204,xu=205,$_=206,K_=207,j_=208,Z_=209,J_=210,Q_=211,eg=212,tg=213,ng=214,yu=0,Mu=1,Su=2,po=3,Eu=4,bu=5,Tu=6,wu=7,qp=0,ig=1,rg=2,Rr=0,sg=1,og=2,ag=3,Gh=4,lg=5,cg=6,ug=7,Yp=300,mo=301,_o=302,Au=303,Cu=304,rc=306,Ru=1e3,is=1001,Pu=1002,ii=1003,hg=1004,Ua=1005,Ni=1006,gc=1007,rs=1008,ar=1009,$p=1010,Kp=1011,ga=1012,Wh=1013,_s=1014,Oi=1015,La=1016,Xh=1017,qh=1018,go=1020,jp=35902,Zp=1021,Jp=1022,Ci=1023,Qp=1024,em=1025,io=1026,vo=1027,Yh=1028,$h=1029,tm=1030,Kh=1031,jh=1033,El=33776,bl=33777,Tl=33778,wl=33779,Lu=35840,Du=35841,Iu=35842,Uu=35843,Nu=36196,Ou=37492,Fu=37496,Bu=37808,zu=37809,ku=37810,Hu=37811,Vu=37812,Gu=37813,Wu=37814,Xu=37815,qu=37816,Yu=37817,$u=37818,Ku=37819,ju=37820,Zu=37821,Al=36492,Ju=36494,Qu=36495,nm=36283,eh=36284,th=36285,nh=36286,fg=3200,dg=3201,im=0,pg=1,Sr="",vn="srgb",wo="srgb-linear",sc="linear",Et="srgb",Rs=7680,Xf=519,mg=512,_g=513,gg=514,rm=515,vg=516,xg=517,yg=518,Mg=519,qf=35044,Yf="300 es",nr=2e3,zl=2001;class Ao{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vc=Math.PI/180,ih=180/Math.PI;function Co(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function fn(r,e,t){return Math.max(e,Math.min(t,r))}function Sg(r,e){return(r%e+e)%e}function xc(r,e,t){return(1-t)*r+t*e}function Do(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function On(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,n,i,s,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],S=i[1],v=i[4],x=i[7],A=i[2],b=i[5],T=i[8];return s[0]=o*g+a*S+l*A,s[3]=o*m+a*v+l*b,s[6]=o*p+a*x+l*T,s[1]=c*g+u*S+h*A,s[4]=c*m+u*v+h*b,s[7]=c*p+u*x+h*T,s[2]=d*g+f*S+_*A,s[5]=d*m+f*v+_*b,s[8]=d*p+f*x+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yc.makeScale(e,t)),this}rotate(e){return this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new et;function sm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function kl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Eg(){const r=kl("canvas");return r.style.display="block",r}const $f={};function qo(r){r in $f||($f[r]=!0,console.warn(r))}function bg(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Tg(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wg(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const mt={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Et&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Et&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?sc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function sr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ro(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Kf=[.64,.33,.3,.6,.15,.06],jf=[.2126,.7152,.0722],Zf=[.3127,.329],Jf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[wo]:{primaries:Kf,whitePoint:Zf,transfer:sc,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:jf,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Kf,whitePoint:Zf,transfer:Et,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:jf,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});let Ps;class Ag{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=kl("canvas")),Ps.width=e.width,Ps.height=e.height;const n=Ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cg=0;class om{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Mc(i[o].image)):s.push(Mc(i[o]))}else s=Mc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Mc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ag.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rg=0;class Mn extends Ao{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=is,i=is,s=Ni,o=rs,a=Ci,l=ar,c=Mn.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Co(),this.name="",this.source=new om(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ru:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Pu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ru:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Pu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Yp;Mn.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,i=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,x=(f+1)/2,A=(p+1)/2,b=(u+d)/4,T=(h+g)/4,R=(_+m)/4;return v>x&&v>A?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=b/n,s=T/n):x>A?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=R/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=T/s,i=R/s),this.set(n,i,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(h-g)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pg extends Ao{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new om(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gs extends Pg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class am extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ii,this.minFilter=ii,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lg extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ii,this.minFilter=ii,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==_){let m=1-a;const p=l*d+c*f+u*_+h*g,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const A=Math.sqrt(v),b=Math.atan2(A,p*S);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const x=a*S;if(l=l*m+d*x,c=c*m+f*x,u=u*m+_*x,h=h*m+g*x,m===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],_=s[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,n=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sc=new B,ed=new vs;class kr{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),Oa.subVectors(this.max,Io),Ls.subVectors(e.a,Io),Ds.subVectors(e.b,Io),Is.subVectors(e.c,Io),fr.subVectors(Ds,Ls),dr.subVectors(Is,Ds),Gr.subVectors(Ls,Is);let t=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Gr.z,Gr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Gr.z,0,-Gr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Gr.y,Gr.x,0];return!Ec(t,Ls,Ds,Is,Oa)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Ls,Ds,Is,Oa))?!1:(Fa.crossVectors(fr,dr),t=[Fa.x,Fa.y,Fa.z],Ec(t,Ls,Ds,Is,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Xi=[new B,new B,new B,new B,new B,new B,new B,new B],Mi=new B,Na=new kr,Ls=new B,Ds=new B,Is=new B,fr=new B,dr=new B,Gr=new B,Io=new B,Oa=new B,Fa=new B,Wr=new B;function Ec(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Wr.fromArray(r,s);const a=i.x*Math.abs(Wr.x)+i.y*Math.abs(Wr.y)+i.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Dg=new kr,Uo=new B,bc=new B;class ws{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);const t=Uo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(bc)),this.expandByPoint(Uo.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new B,Tc=new B,Ba=new B,pr=new B,wc=new B,za=new B,Ac=new B;class oc{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tc.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Tc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=pr.dot(this.direction),l=-pr.dot(Ba),c=pr.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tc).addScaledVector(Ba,d),f}intersectSphere(e,t){qi.subVectors(e.center,this.origin);const n=qi.dot(this.direction),i=qi.dot(qi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,i,s){wc.subVectors(t,e),za.subVectors(n,e),Ac.crossVectors(wc,za);let o=this.direction.dot(Ac),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);const l=a*this.direction.dot(za.crossVectors(pr,za));if(l<0)return null;const c=a*this.direction.dot(wc.cross(pr));if(c<0||l+c>o)return null;const u=-a*pr.dot(Ac);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Ug)}lookAt(e,t,n){const i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),mr.crossVectors(n,Kn),mr.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),mr.crossVectors(n,Kn)),mr.normalize(),ka.crossVectors(Kn,mr),i[0]=mr.x,i[4]=ka.x,i[8]=Kn.x,i[1]=mr.y,i[5]=ka.y,i[9]=Kn.y,i[2]=mr.z,i[6]=ka.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],S=n[3],v=n[7],x=n[11],A=n[15],b=i[0],T=i[4],R=i[8],M=i[12],y=i[1],L=i[5],N=i[9],k=i[13],X=i[2],Y=i[6],F=i[10],H=i[14],U=i[3],V=i[7],D=i[11],oe=i[15];return s[0]=o*b+a*y+l*X+c*U,s[4]=o*T+a*L+l*Y+c*V,s[8]=o*R+a*N+l*F+c*D,s[12]=o*M+a*k+l*H+c*oe,s[1]=u*b+h*y+d*X+f*U,s[5]=u*T+h*L+d*Y+f*V,s[9]=u*R+h*N+d*F+f*D,s[13]=u*M+h*k+d*H+f*oe,s[2]=_*b+g*y+m*X+p*U,s[6]=_*T+g*L+m*Y+p*V,s[10]=_*R+g*N+m*F+p*D,s[14]=_*M+g*k+m*H+p*oe,s[3]=S*b+v*y+x*X+A*U,s[7]=S*T+v*L+x*Y+A*V,s[11]=S*R+v*N+x*F+A*D,s[15]=S*M+v*k+x*H+A*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+m*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],S=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,v=_*d*c-u*m*c-_*l*f+o*m*f+u*l*p-o*d*p,x=u*g*c-_*h*c+_*a*f-o*g*f-u*a*p+o*h*p,A=_*h*l-u*g*l-_*a*d+o*g*d+u*a*m-o*h*m,b=t*S+n*v+i*x+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=S*T,e[1]=(g*d*s-h*m*s-g*i*f+n*m*f+h*i*p-n*d*p)*T,e[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=v*T,e[5]=(u*m*s-_*d*s+_*i*f-t*m*f-u*i*p+t*d*p)*T,e[6]=(_*l*s-o*m*s-_*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=x*T,e[9]=(_*h*s-u*g*s-_*n*f+t*g*f+u*n*p-t*h*p)*T,e[10]=(o*g*s-_*a*s+_*n*c-t*g*c-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=A*T,e[13]=(u*g*i-_*h*i+_*n*d-t*g*d-u*n*m+t*h*m)*T,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,_=s*h,g=o*u,m=o*h,p=a*h,S=l*c,v=l*u,x=l*h,A=n.x,b=n.y,T=n.z;return i[0]=(1-(g+p))*A,i[1]=(f+x)*A,i[2]=(_-v)*A,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+p))*b,i[6]=(m+S)*b,i[7]=0,i[8]=(_+v)*T,i[9]=(m-S)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Us.set(i[0],i[1],i[2]).length();const o=Us.set(i[4],i[5],i[6]).length(),a=Us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Si.copy(this);const c=1/s,u=1/o,h=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=nr){const l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===nr)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===zl)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=nr){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),d=(t+e)*c,f=(n+i)*u;let _,g;if(a===nr)_=(o+s)*h,g=-2*h;else if(a===zl)_=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Us=new B,Si=new vt,Ig=new B(0,0,0),Ug=new B(1,1,1),mr=new B,ka=new B,Kn=new B,td=new vt,nd=new vs;class ri{constructor(e=0,t=0,n=0,i=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ng=0;const id=new B,Ns=new vs,Yi=new vt,Ha=new B,No=new B,Og=new B,Fg=new vs,rd=new B(1,0,0),sd=new B(0,1,0),od=new B(0,0,1),ad={type:"added"},Bg={type:"removed"},Os={type:"childadded",child:null},Cc={type:"childremoved",child:null};class jt extends Ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new B,t=new ri,n=new vs,i=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vt},normalMatrix:{value:new et}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(No,Ha,this.up):Yi.lookAt(Ha,No,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}jt.DEFAULT_UP=new B(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new B,$i=new B,Rc=new B,Ki=new B,Fs=new B,Bs=new B,ld=new B,Pc=new B,Lc=new B,Dc=new B,Ic=new bt,Uc=new bt,Nc=new bt;class Ai{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ei.subVectors(i,t),$i.subVectors(n,t),Rc.subVectors(e,t);const o=Ei.dot(Ei),a=Ei.dot($i),l=Ei.dot(Rc),c=$i.dot($i),u=$i.dot(Rc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Ic.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Ic.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ic,s.x),o.addScaledVector(Uc,s.y),o.addScaledVector(Nc,s.z),o}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),$i.subVectors(e,t),Ei.cross($i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ei.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Fs.subVectors(i,n),Bs.subVectors(s,n),Pc.subVectors(e,n);const l=Fs.dot(Pc),c=Bs.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,i);const u=Fs.dot(Lc),h=Bs.dot(Lc);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Fs,o);Dc.subVectors(e,s);const f=Fs.dot(Dc),_=Bs.dot(Dc);if(_>=0&&f<=_)return t.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Bs,a);const m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return ld.subVectors(s,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(ld,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Fs,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Oc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Sg(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Oc(o,s,e+1/3),this.g=Oc(o,s,e),this.b=Oc(o,s,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=vn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return mt.fromWorkingColorSpace(mn.copy(this),e),Math.round(fn(mn.r*255,0,255))*65536+Math.round(fn(mn.g*255,0,255))*256+Math.round(fn(mn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(mn.copy(this),t);const n=mn.r,i=mn.g,s=mn.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=vn){mt.fromWorkingColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,i=mn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Va);const n=xc(_r.h,Va.h,t),i=xc(_r.s,Va.s,t),s=xc(_r.l,Va.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new ct;ct.NAMES=lm;let zg=0;class Hr extends Ao{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Co(),this.name="",this.blending=no,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=xu,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(n.blending=this.blending),this.side!==Nr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vu&&(n.blendSrc=this.blendSrc),this.blendDst!==xu&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Di extends Hr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new B,Ga=new ve;class Hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Do(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=On(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Do(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Do(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Do(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Do(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),n=On(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),n=On(n,this.array),i=On(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),n=On(n,this.array),i=On(i,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qf&&(e.usage=this.usage),e}}class cm extends Hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class um extends Hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Tt extends Hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kg=0;const li=new vt,Fc=new jt,zs=new B,jn=new kr,Oo=new kr,nn=new B;class Xt extends Ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sm(e)?um:cm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(jn.min,Oo.min),jn.expandByPoint(nn),nn.addVectors(jn.max,Oo.max),jn.expandByPoint(nn)):(jn.expandByPoint(Oo.min),jn.expandByPoint(Oo.max))}jn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)nn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),nn.add(zs)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new B,l[R]=new B;const c=new B,u=new B,h=new B,d=new ve,f=new ve,_=new ve,g=new B,m=new B;function p(R,M,y){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),_.fromBufferAttribute(s,y),u.sub(c),h.sub(c),f.sub(d),_.sub(d);const L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(L),a[R].add(g),a[M].add(g),a[y].add(g),l[R].add(m),l[M].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,M=S.length;R<M;++R){const y=S[R],L=y.start,N=y.count;for(let k=L,X=L+N;k<X;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const v=new B,x=new B,A=new B,b=new B;function T(R){A.fromBufferAttribute(i,R),b.copy(A);const M=a[R];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),x.crossVectors(b,M);const L=x.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,M=S.length;R<M;++R){const y=S[R],L=y.start,N=y.count;for(let k=L,X=L+N;k<X;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new B,s=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Hn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cd=new vt,Xr=new oc,Wa=new ws,ud=new B,Xa=new B,qa=new B,Ya=new B,Bc=new B,$a=new B,hd=new B,Ka=new B;class lt extends jt{constructor(e=new Xt,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){$a.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Bc.fromBufferAttribute(h,e),o?$a.addScaledVector(Bc,u):$a.addScaledVector(Bc.sub(t),u))}t.add($a)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Xr.copy(e.ray).recast(e.near),!(Wa.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Wa,ud)===null||Xr.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(cd.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(cd),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,A=v;x<A;x+=3){const b=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);i=ja(this,p,e,n,c,u,h,b,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const S=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=ja(this,o,e,n,c,u,h,S,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,A=v;x<A;x+=3){const b=x,T=x+1,R=x+2;i=ja(this,p,e,n,c,u,h,b,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const S=m,v=m+1,x=m+2;i=ja(this,o,e,n,c,u,h,S,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Hg(r,e,t,n,i,s,o,a){let l;if(e.side===Nn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Nr,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:r}}function ja(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Xa),r.getVertexPosition(l,qa),r.getVertexPosition(c,Ya);const u=Hg(r,e,t,n,Xa,qa,Ya,hd);if(u){const h=new B;Ai.getBarycoord(hd,Xa,qa,Ya,h),i&&(u.uv=Ai.getInterpolatedAttribute(i,a,l,c,h,new ve)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,a,l,c,h,new ve)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new B,materialIndex:0};Ai.getNormal(Xa,qa,Ya,d.normal),u.face=d,u.barycoord=h}return u}class di extends Xt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2));function _(g,m,p,S,v,x,A,b,T,R,M){const y=x/T,L=A/R,N=x/2,k=A/2,X=b/2,Y=T+1,F=R+1;let H=0,U=0;const V=new B;for(let D=0;D<F;D++){const oe=D*L-k;for(let Le=0;Le<Y;Le++){const Oe=Le*y-N;V[g]=Oe*S,V[m]=oe*v,V[p]=X,c.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[p]=b>0?1:-1,u.push(V.x,V.y,V.z),h.push(Le/T),h.push(1-D/R),H+=1}}for(let D=0;D<R;D++)for(let oe=0;oe<T;oe++){const Le=d+oe+Y*D,Oe=d+oe+Y*(D+1),j=d+(oe+1)+Y*(D+1),ae=d+(oe+1)+Y*D;l.push(Le,Oe,ae),l.push(Oe,j,ae),U+=6}a.addGroup(f,U,M),f+=U,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(r){const e={};for(let t=0;t<r.length;t++){const n=xo(r[t]);for(const i in n)e[i]=n[i]}return e}function Vg(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function hm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Gg={clone:xo,merge:An};var Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends Hr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fm extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gr=new B,fd=new ve,dd=new ve;class Ln extends fm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ih*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ih*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,fd,dd),t.subVectors(dd,fd)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ks=-90,Hs=1;class qg extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ln(ks,Hs,e,t);i.layers=this.layers,this.add(i);const s=new Ln(ks,Hs,e,t);s.layers=this.layers,this.add(s);const o=new Ln(ks,Hs,e,t);o.layers=this.layers,this.add(o);const a=new Ln(ks,Hs,e,t);a.layers=this.layers,this.add(a);const l=new Ln(ks,Hs,e,t);l.layers=this.layers,this.add(l);const c=new Ln(ks,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===nr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class dm extends Mn{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yg extends gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new dm(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new di(5,5,5),s=new Or({name:"CubemapFromEquirect",uniforms:xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Cr});s.uniforms.tEquirect.value=t;const o=new lt(i,s),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=Ni),new qg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}const zc=new B,$g=new B,Kg=new et;class Mr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=zc.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Kg.getNormalMatrix(e),i=this.coplanarPoint(zc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qr=new ws,Za=new B;class Jh{constructor(e=new Mr,t=new Mr,n=new Mr,i=new Mr,s=new Mr,o=new Mr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nr){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],S=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-f,x-p).normalize(),n[1].setComponents(l+s,d+c,m+f,x+p).normalize(),n[2].setComponents(l+o,d+u,m+_,x+S).normalize(),n[3].setComponents(l-o,d-u,m-_,x-S).normalize(),n[4].setComponents(l-a,d-h,m-g,x-v).normalize(),t===nr)n[5].setComponents(l+a,d+h,m+g,x+v).normalize();else if(t===zl)n[5].setComponents(a,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Za.x=i.normal.x>0?e.max.x:e.min.x,Za.y=i.normal.y>0?e.max.y:e.min.y,Za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function jg(r){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class ls extends Xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const S=p*d-o;for(let v=0;v<c;v++){const x=v*h-s;_.push(x,-S,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const v=S+c*p,x=S+c*(p+1),A=S+1+c*(p+1),b=S+1+c*p;f.push(v,x,b),f.push(x,A,b)}this.setIndex(f),this.setAttribute("position",new Tt(_,3)),this.setAttribute("normal",new Tt(g,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,Mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Kv=`struct PhysicalMaterial {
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
}`,jv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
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
}`,iy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define LAMBERT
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
}`,py=`#define MATCAP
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
}`,my=`#define MATCAP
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
}`,_y=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,My=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,Ey=`#define TOON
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
}`,by=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:Qg,alphamap_pars_fragment:ev,alphatest_fragment:tv,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:rv,batching_pars_vertex:sv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:uv,bumpmap_pars_fragment:hv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:dv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:_v,color_pars_fragment:gv,color_pars_vertex:vv,color_vertex:xv,common:yv,cube_uv_reflection_fragment:Mv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:Ev,displacementmap_vertex:bv,emissivemap_fragment:Tv,emissivemap_pars_fragment:wv,colorspace_fragment:Av,colorspace_pars_fragment:Cv,envmap_fragment:Rv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Lv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Gv,envmap_vertex:Iv,fog_vertex:Uv,fog_pars_vertex:Nv,fog_fragment:Ov,fog_pars_fragment:Fv,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:zv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Vv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:$v,lights_physical_pars_fragment:Kv,lights_fragment_begin:jv,lights_fragment_maps:Zv,lights_fragment_end:Jv,logdepthbuf_fragment:Qv,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:rx,map_particle_fragment:sx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:ux,morphnormal_vertex:hx,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:_x,normal_pars_vertex:gx,normal_vertex:vx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Ex,opaque_fragment:bx,packing:Tx,premultiplied_alpha_fragment:wx,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Ux,shadowmask_pars_fragment:Nx,skinbase_vertex:Ox,skinning_pars_vertex:Fx,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Hx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:$x,worldpos_vertex:Kx,background_vert:jx,background_frag:Zx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:ey,cube_frag:ty,depth_vert:ny,depth_frag:iy,distanceRGBA_vert:ry,distanceRGBA_frag:sy,equirect_vert:oy,equirect_frag:ay,linedashed_vert:ly,linedashed_frag:cy,meshbasic_vert:uy,meshbasic_frag:hy,meshlambert_vert:fy,meshlambert_frag:dy,meshmatcap_vert:py,meshmatcap_frag:my,meshnormal_vert:_y,meshnormal_frag:gy,meshphong_vert:vy,meshphong_frag:xy,meshphysical_vert:yy,meshphysical_frag:My,meshtoon_vert:Sy,meshtoon_frag:Ey,points_vert:by,points_frag:Ty,shadow_vert:wy,shadow_frag:Ay,sprite_vert:Cy,sprite_frag:Ry},we={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ii={basic:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ct(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:An([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:An([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ct(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:An([we.points,we.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:An([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:An([we.common,we.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:An([we.sprite,we.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:An([we.common,we.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:An([we.lights,we.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ii.physical={uniforms:An([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Ja={r:0,b:0,g:0},Yr=new ri,Py=new vt;function Ly(r,e,t,n,i,s,o){const a=new ct(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function _(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function g(S){let v=!1;const x=_(S);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,v){const x=_(v);x&&(x.isCubeTexture||x.mapping===rc)?(u===void 0&&(u=new lt(new di(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:xo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Yr.copy(v.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Yr)),u.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,(h!==x||d!==x.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new lt(new ls(2,2),new Or({name:"BackgroundMaterial",uniforms:xo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Ja,hm(r)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:m}}function Dy(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(y,L,N,k,X){let Y=!1;const F=h(k,N,L);s!==F&&(s=F,c(s.object)),Y=f(y,k,N,X),Y&&_(y,k,N,X),X!==null&&e.update(X,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(y,L,N,k),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function h(y,L,N){const k=N.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let F=Y[k];return F===void 0&&(F=d(l()),Y[k]=F),F}function d(y){const L=[],N=[],k=[];for(let X=0;X<t;X++)L[X]=0,N[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,L,N,k){const X=s.attributes,Y=L.attributes;let F=0;const H=N.getAttributes();for(const U in H)if(H[U].location>=0){const D=X[U];let oe=Y[U];if(oe===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),D===void 0||D.attribute!==oe||oe&&D.data!==oe.data)return!0;F++}return s.attributesNum!==F||s.index!==k}function _(y,L,N,k){const X={},Y=L.attributes;let F=0;const H=N.getAttributes();for(const U in H)if(H[U].location>=0){let D=Y[U];D===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(D=y.instanceColor));const oe={};oe.attribute=D,D&&D.data&&(oe.data=D.data),X[U]=oe,F++}s.attributes=X,s.attributesNum=F,s.index=k}function g(){const y=s.newAttributes;for(let L=0,N=y.length;L<N;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const N=s.newAttributes,k=s.enabledAttributes,X=s.attributeDivisors;N[y]=1,k[y]===0&&(r.enableVertexAttribArray(y),k[y]=1),X[y]!==L&&(r.vertexAttribDivisor(y,L),X[y]=L)}function S(){const y=s.newAttributes,L=s.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==y[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function v(y,L,N,k,X,Y,F){F===!0?r.vertexAttribIPointer(y,L,N,X,Y):r.vertexAttribPointer(y,L,N,k,X,Y)}function x(y,L,N,k){g();const X=k.attributes,Y=N.getAttributes(),F=L.defaultAttributeValues;for(const H in Y){const U=Y[H];if(U.location>=0){let V=X[H];if(V===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),V!==void 0){const D=V.normalized,oe=V.itemSize,Le=e.get(V);if(Le===void 0)continue;const Oe=Le.buffer,j=Le.type,ae=Le.bytesPerElement,fe=j===r.INT||j===r.UNSIGNED_INT||V.gpuType===Wh;if(V.isInterleavedBufferAttribute){const ce=V.data,Me=ce.stride,Ue=V.offset;if(ce.isInstancedInterleavedBuffer){for(let Be=0;Be<U.locationSize;Be++)p(U.location+Be,ce.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<U.locationSize;Be++)m(U.location+Be);r.bindBuffer(r.ARRAY_BUFFER,Oe);for(let Be=0;Be<U.locationSize;Be++)v(U.location+Be,oe/U.locationSize,j,D,Me*ae,(Ue+oe/U.locationSize*Be)*ae,fe)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<U.locationSize;ce++)p(U.location+ce,V.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<U.locationSize;ce++)m(U.location+ce);r.bindBuffer(r.ARRAY_BUFFER,Oe);for(let ce=0;ce<U.locationSize;ce++)v(U.location+ce,oe/U.locationSize,j,D,oe*ae,oe/U.locationSize*ce*ae,fe)}}else if(F!==void 0){const D=F[H];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(U.location,D);break;case 3:r.vertexAttrib3fv(U.location,D);break;case 4:r.vertexAttrib4fv(U.location,D);break;default:r.vertexAttrib1fv(U.location,D)}}}}S()}function A(){R();for(const y in n){const L=n[y];for(const N in L){const k=L[N];for(const X in k)u(k[X].object),delete k[X];delete L[N]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const N in L){const k=L[N];for(const X in k)u(k[X].object),delete k[X];delete L[N]}delete n[y.id]}function T(y){for(const L in n){const N=n[L];if(N[y.id]===void 0)continue;const k=N[y.id];for(const X in k)u(k[X].object),delete k[X];delete N[y.id]}}function R(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Iy(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Uy(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Ci&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===La&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ar&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Oi&&!R)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:b}}function Ny(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Mr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=r.get(h);if(!i||_===null||_.length===0||s&&!m)s?u(null):c();else{const S=s?0:n,v=S*4;let x=p.clippingState||null;l.value=x,x=u(_,d,v,f);for(let A=0;A!==v;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==g;++v,x+=4)o.copy(h[v]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Oy(r){let e=new WeakMap;function t(o,a){return a===Au?o.mapping=mo:a===Cu&&(o.mapping=_o),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Au||a===Cu)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Yg(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class mm extends fm{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zs=4,pd=[.125,.215,.35,.446,.526,.582],ns=20,kc=new mm,md=new ct;let Hc=null,Vc=0,Gc=0,Wc=!1;const Zr=(1+Math.sqrt(5))/2,Vs=1/Zr,_d=[new B(-Zr,Vs,0),new B(Zr,Vs,0),new B(-Vs,0,Zr),new B(Vs,0,Zr),new B(0,Zr,-Vs),new B(0,Zr,Vs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Hc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hc,Vc,Gc),this._renderer.xr.enabled=Wc,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:La,format:Ci,colorSpace:wo,depthBuffer:!1},i=gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fy(s)),this._blurMaterial=By(s,e,t)}return i}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,kc)}_sceneToCubeUV(e,t,n,i){const a=new Ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(md),u.toneMapping=Rr,u.autoClear=!1;const f=new Di({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),_=new lt(new di,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(md),g=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const v=this._cubeSize;Qa(i,S*v,p>2?v:0,v,v),u.setRenderTarget(i),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===mo||e.mapping===_o;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Qa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,kc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_d[(i-s-1)%_d.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new lt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ns-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):ns;m>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);const p=[];let S=0;for(let T=0;T<ns;++T){const R=T/g,M=Math.exp(-R*R/2);p.push(M),T===0?S+=M:T<m&&(S+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;const x=this._sizeLods[i],A=3*x*(i>v-Zs?i-v+Zs:0),b=4*(this._cubeSize-x);Qa(t,A,b,3*x,2*x),l.setRenderTarget(t),l.render(h,kc)}}function Fy(r){const e=[],t=[],n=[];let i=r;const s=r-Zs+1+pd.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Zs?l=pd[o-r+Zs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,m=2,p=1,S=new Float32Array(g*_*f),v=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,R=b>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];S.set(M,g*_*b),v.set(d,m*_*b);const y=[b,b,b,b,b,b];x.set(y,p*_*b)}const A=new Xt;A.setAttribute("position",new Hn(S,g)),A.setAttribute("uv",new Hn(v,m)),A.setAttribute("faceIndex",new Hn(x,p)),e.push(A),i>Zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gd(r,e,t){const n=new gs(r,e,t);return n.texture.mapping=rc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function By(r,e,t){const n=new Float32Array(ns),i=new B(0,1,0);return new Or({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function vd(){return new Or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function xd(){return new Or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function zy(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Au||l===Cu,u=l===mo||l===_o;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new rh(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new rh(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ky(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&qo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hy(r,e,t,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const _ in d)e.update(d[_],r.ARRAY_BUFFER);const f=h.morphAttributes;for(const _ in f){const g=f[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],r.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,_=h.attributes.position;let g=0;if(f!==null){const S=f.array;g=f.version;for(let v=0,x=S.length;v<x;v+=3){const A=S[v+0],b=S[v+1],T=S[v+2];d.push(A,b,b,T,T,A)}}else if(_!==void 0){const S=_.array;g=_.version;for(let v=0,x=S.length/3-1;v<x;v+=3){const A=v+0,b=v+1,T=v+2;d.push(A,b,b,T,T,A)}}else return;const m=new(sm(d)?um:cm)(d,1);m.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Vy(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function h(d,f,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,_);let p=0;for(let S=0;S<_;S++)p+=f[S]*g[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gy(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wy(r,e,t){const n=new WeakMap,i=new bt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let A=a.attributes.position.count*x,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const T=new Float32Array(A*b*4*h),R=new am(T,A,b,h);R.type=Oi,R.needsUpdate=!0;const M=x*4;for(let L=0;L<h;L++){const N=p[L],k=S[L],X=v[L],Y=A*b*4*L;for(let F=0;F<N.count;F++){const H=F*M;_===!0&&(i.fromBufferAttribute(N,F),T[Y+H+0]=i.x,T[Y+H+1]=i.y,T[Y+H+2]=i.z,T[Y+H+3]=0),g===!0&&(i.fromBufferAttribute(k,F),T[Y+H+4]=i.x,T[Y+H+5]=i.y,T[Y+H+6]=i.z,T[Y+H+7]=0),m===!0&&(i.fromBufferAttribute(X,F),T[Y+H+8]=i.x,T[Y+H+9]=i.y,T[Y+H+10]=i.z,T[Y+H+11]=X.itemSize===4?i.w:1)}}d={count:h,texture:R,size:new ve(A,b)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Xy(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class _m extends Mn{constructor(e,t,n,i,s,o,a,l,c,u=io){if(u!==io&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===io&&(n=_s),n===void 0&&u===vo&&(n=go),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const gm=new Mn,yd=new _m(1,1),vm=new am,xm=new Lg,ym=new dm,Md=[],Sd=[],Ed=new Float32Array(16),bd=new Float32Array(9),Td=new Float32Array(4);function Ro(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Md[i];if(s===void 0&&(s=new Float32Array(i),Md[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function en(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function tn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ac(r,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function qy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Yy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;r.uniform2fv(this.addr,e),tn(t,e)}}function $y(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;r.uniform3fv(this.addr,e),tn(t,e)}}function Ky(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;r.uniform4fv(this.addr,e),tn(t,e)}}function jy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Td.set(n),r.uniformMatrix2fv(this.addr,!1,Td),tn(t,n)}}function Zy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;bd.set(n),r.uniformMatrix3fv(this.addr,!1,bd),tn(t,n)}}function Jy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Ed.set(n),r.uniformMatrix4fv(this.addr,!1,Ed),tn(t,n)}}function Qy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function eM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;r.uniform2iv(this.addr,e),tn(t,e)}}function tM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;r.uniform3iv(this.addr,e),tn(t,e)}}function nM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;r.uniform4iv(this.addr,e),tn(t,e)}}function iM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function rM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;r.uniform2uiv(this.addr,e),tn(t,e)}}function sM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;r.uniform3uiv(this.addr,e),tn(t,e)}}function oM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;r.uniform4uiv(this.addr,e),tn(t,e)}}function aM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(yd.compareFunction=rm,s=yd):s=gm,t.setTexture2D(e||s,i)}function lM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||xm,i)}function cM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ym,i)}function uM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vm,i)}function hM(r){switch(r){case 5126:return qy;case 35664:return Yy;case 35665:return $y;case 35666:return Ky;case 35674:return jy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return Qy;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return rM;case 36295:return sM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return uM}}function fM(r,e){r.uniform1fv(this.addr,e)}function dM(r,e){const t=Ro(e,this.size,2);r.uniform2fv(this.addr,t)}function pM(r,e){const t=Ro(e,this.size,3);r.uniform3fv(this.addr,t)}function mM(r,e){const t=Ro(e,this.size,4);r.uniform4fv(this.addr,t)}function _M(r,e){const t=Ro(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function gM(r,e){const t=Ro(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function vM(r,e){const t=Ro(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function xM(r,e){r.uniform1iv(this.addr,e)}function yM(r,e){r.uniform2iv(this.addr,e)}function MM(r,e){r.uniform3iv(this.addr,e)}function SM(r,e){r.uniform4iv(this.addr,e)}function EM(r,e){r.uniform1uiv(this.addr,e)}function bM(r,e){r.uniform2uiv(this.addr,e)}function TM(r,e){r.uniform3uiv(this.addr,e)}function wM(r,e){r.uniform4uiv(this.addr,e)}function AM(r,e,t){const n=this.cache,i=e.length,s=ac(t,i);en(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||gm,s[o])}function CM(r,e,t){const n=this.cache,i=e.length,s=ac(t,i);en(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||xm,s[o])}function RM(r,e,t){const n=this.cache,i=e.length,s=ac(t,i);en(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ym,s[o])}function PM(r,e,t){const n=this.cache,i=e.length,s=ac(t,i);en(n,s)||(r.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vm,s[o])}function LM(r){switch(r){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return _M;case 35675:return gM;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return EM;case 36294:return bM;case 36295:return TM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return PM}}class DM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}}class IM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}}class UM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function wd(r,e){r.seq.push(e),r.map[e.id]=e}function NM(r,e,t){const n=r.name,i=n.length;for(Xc.lastIndex=0;;){const s=Xc.exec(n),o=Xc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){wd(t,c===void 0?new DM(a,r,e):new IM(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new UM(a),wd(t,h)),t=h}}}class Cl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);NM(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ad(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const OM=37297;let FM=0;function BM(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Cd=new et;function zM(r){mt._getMatrix(Cd,mt.workingColorSpace,r);const e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(r)){case sc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Rd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+BM(r.getShaderSource(e),o)}else return i}function kM(r,e){const t=zM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function HM(r,e){let t;switch(e){case sg:t="Linear";break;case og:t="Reinhard";break;case ag:t="Cineon";break;case Gh:t="ACESFilmic";break;case cg:t="AgX";break;case ug:t="Neutral";break;case lg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const el=new B;function VM(){mt.getLuminanceCoefficients(el);const r=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function WM(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function XM(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Yo(r){return r!==""}function Pd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(r){return r.replace(qM,$M)}const YM=new Map;function $M(r,e){let t=nt[e];if(t===void 0){const n=YM.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sh(t)}const KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(r){return r.replace(KM,jM)}function jM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Id(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function ZM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Wp?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function JM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case mo:case _o:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function eS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case qp:e="ENVMAP_BLENDING_MULTIPLY";break;case ig:e="ENVMAP_BLENDING_MIX";break;case rg:e="ENVMAP_BLENDING_ADD";break}return e}function tS(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function nS(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ZM(t),c=JM(t),u=QM(t),h=eS(t),d=tS(t),f=GM(t),_=WM(s),g=i.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rr?"#define TONE_MAPPING":"",t.toneMapping!==Rr?nt.tonemapping_pars_fragment:"",t.toneMapping!==Rr?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),VM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=sh(o),o=Pd(o,t),o=Ld(o,t),a=sh(a),a=Pd(a,t),a=Ld(a,t),o=Dd(o),a=Dd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+o,x=S+p+a,A=Ad(i,i.VERTEX_SHADER,v),b=Ad(i,i.FRAGMENT_SHADER,x);i.attachShader(g,A),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(L){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(g).trim(),k=i.getShaderInfoLog(A).trim(),X=i.getShaderInfoLog(b).trim();let Y=!0,F=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,A,b);else{const H=Rd(i,A,"vertex"),U=Rd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+H+`
`+U)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||X==="")&&(F=!1);F&&(L.diagnostics={runnable:Y,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(A),i.deleteShader(b),R=new Cl(i,g),M=XM(i,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,OM)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=b,this}let iS=0;class rS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sS(e),t.set(e,n)),n}}class sS{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}}function oS(r,e,t,n,i,s,o){const a=new Zh,l=new rS,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,L,N,k){const X=N.fog,Y=k.geometry,F=M.isMeshStandardMaterial?N.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),U=H&&H.mapping===rc?H.image.height:null,V=_[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const D=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,oe=D!==void 0?D.length:0;let Le=0;Y.morphAttributes.position!==void 0&&(Le=1),Y.morphAttributes.normal!==void 0&&(Le=2),Y.morphAttributes.color!==void 0&&(Le=3);let Oe,j,ae,fe;if(V){const Ae=Ii[V];Oe=Ae.vertexShader,j=Ae.fragmentShader}else Oe=M.vertexShader,j=M.fragmentShader,l.update(M),ae=l.getVertexShaderID(M),fe=l.getFragmentShaderID(M);const ce=r.getRenderTarget(),Me=r.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,Be=k.isBatchedMesh===!0,ze=!!M.map,re=!!M.matcap,ne=!!H,I=!!M.aoMap,Te=!!M.lightMap,le=!!M.bumpMap,P=!!M.normalMap,q=!!M.displacementMap,ie=!!M.emissiveMap,Q=!!M.metalnessMap,w=!!M.roughnessMap,E=M.anisotropy>0,z=M.clearcoat>0,Z=M.dispersion>0,ee=M.iridescence>0,te=M.sheen>0,pe=M.transmission>0,de=E&&!!M.anisotropyMap,ye=z&&!!M.clearcoatMap,$e=z&&!!M.clearcoatNormalMap,ue=z&&!!M.clearcoatRoughnessMap,_e=ee&&!!M.iridescenceMap,Ve=ee&&!!M.iridescenceThicknessMap,He=te&&!!M.sheenColorMap,Re=te&&!!M.sheenRoughnessMap,Je=!!M.specularMap,We=!!M.specularColorMap,dt=!!M.specularIntensityMap,O=pe&&!!M.transmissionMap,xe=pe&&!!M.thicknessMap,J=!!M.gradientMap,se=!!M.alphaMap,ge=M.alphaTest>0,Se=!!M.alphaHash,Xe=!!M.extensions;let _t=Rr;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_t=r.toneMapping);const zt={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Oe,fragmentShader:j,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Be,batchingColor:Be&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:wo,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:re,envMap:ne,envMapMode:ne&&H.mapping,envMapCubeUVHeight:U,aoMap:I,lightMap:Te,bumpMap:le,normalMap:P,displacementMap:d&&q,emissiveMap:ie,normalMapObjectSpace:P&&M.normalMapType===pg,normalMapTangentSpace:P&&M.normalMapType===im,metalnessMap:Q,roughnessMap:w,anisotropy:E,anisotropyMap:de,clearcoat:z,clearcoatMap:ye,clearcoatNormalMap:$e,clearcoatRoughnessMap:ue,dispersion:Z,iridescence:ee,iridescenceMap:_e,iridescenceThicknessMap:Ve,sheen:te,sheenColorMap:He,sheenRoughnessMap:Re,specularMap:Je,specularColorMap:We,specularIntensityMap:dt,transmission:pe,transmissionMap:O,thicknessMap:xe,gradientMap:J,opaque:M.transparent===!1&&M.blending===no&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:ge,alphaHash:Se,combine:M.combine,mapUv:ze&&g(M.map.channel),aoMapUv:I&&g(M.aoMap.channel),lightMapUv:Te&&g(M.lightMap.channel),bumpMapUv:le&&g(M.bumpMap.channel),normalMapUv:P&&g(M.normalMap.channel),displacementMapUv:q&&g(M.displacementMap.channel),emissiveMapUv:ie&&g(M.emissiveMap.channel),metalnessMapUv:Q&&g(M.metalnessMap.channel),roughnessMapUv:w&&g(M.roughnessMap.channel),anisotropyMapUv:de&&g(M.anisotropyMap.channel),clearcoatMapUv:ye&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:$e&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Re&&g(M.sheenRoughnessMap.channel),specularMapUv:Je&&g(M.specularMap.channel),specularColorMapUv:We&&g(M.specularColorMap.channel),specularIntensityMapUv:dt&&g(M.specularIntensityMap.channel),transmissionMapUv:O&&g(M.transmissionMap.channel),thicknessMapUv:xe&&g(M.thicknessMap.channel),alphaMapUv:se&&g(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(P||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(ze||se),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:_t,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===Et,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===Et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fi,flipSided:M.side===Nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&M.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)y.push(L),y.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(S(y,M),v(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const y=_[M.type];let L;if(y){const N=Ii[y];L=Gg.clone(N.uniforms)}else L=M.uniforms;return L}function A(M,y){let L;for(let N=0,k=u.length;N<k;N++){const X=u[N];if(X.cacheKey===y){L=X,++L.usedTimes;break}}return L===void 0&&(L=new nS(r,y,M,s),u.push(L)),L}function b(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:R}}function aS(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function lS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ud(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Nd(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,g,m){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},r[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||lS),n.length>1&&n.sort(d||Ud),i.length>1&&i.sort(d||Ud)}function u(){for(let h=e,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function cS(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Nd,r.set(n,[o])):i>=s.length?(o=new Nd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function uS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new ct};break;case"SpotLight":t={position:new B,direction:new B,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new B,halfWidth:new B,halfHeight:new B};break}return r[e.id]=t,t}}}function hS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let fS=0;function dS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function pS(r){const e=new uS,t=hS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const i=new B,s=new vt,o=new vt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,S=0,v=0,x=0,A=0,b=0,T=0;c.sort(dS);for(let M=0,y=c.length;M<y;M++){const L=c[M],N=L.color,k=L.intensity,X=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*k,h+=N.g*k,d+=N.b*k;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],k);T++}else if(L.isDirectionalLight){const F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,U=t.get(L);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=F,f++}else if(L.isSpotLight){const F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(N).multiplyScalar(k),F.distance=X,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[g]=F;const H=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,H.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[g]=H.matrix,L.castShadow){const U=t.get(L);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.spotShadow[g]=U,n.spotShadowMap[g]=Y,x++}g++}else if(L.isRectAreaLight){const F=e.get(L);F.color.copy(N).multiplyScalar(k),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=F,m++}else if(L.isPointLight){const F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){const H=L.shadow,U=t.get(L);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,n.pointShadow[_]=U,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=L.shadow.matrix,v++}n.point[_]=F,_++}else if(L.isHemisphereLight){const F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(k),F.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=F,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,R.directionalLength=f,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=T,n.version=fS++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Od(r){const e=new pS(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function mS(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new Od(r),e.set(i,[a])):s>=o.length?(a=new Od(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class _S extends Hr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gS extends Hr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xS=`uniform sampler2D shadow_pass;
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
}`;function yS(r,e,t){let n=new Jh;const i=new ve,s=new ve,o=new bt,a=new _S({depthPacking:dg}),l=new gS,c={},u=t.maxTextureSize,h={[Nr]:Nn,[Nn]:Nr,[fi]:fi},d=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:vS,fragmentShader:xS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Xt;_.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new lt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wp;let p=this.type;this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=r.getRenderTarget(),y=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Cr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==ji&&this.type===ji,X=p===ji&&this.type!==ji;for(let Y=0,F=b.length;Y<F;Y++){const H=b[Y],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const V=U.getFrameExtents();if(i.multiply(V),s.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/V.x),i.x=s.x*V.x,U.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/V.y),i.y=s.y*V.y,U.mapSize.y=s.y)),U.map===null||k===!0||X===!0){const oe=this.type!==ji?{minFilter:ii,magFilter:ii}:{};U.map!==null&&U.map.dispose(),U.map=new gs(i.x,i.y,oe),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}r.setRenderTarget(U.map),r.clear();const D=U.getViewportCount();for(let oe=0;oe<D;oe++){const Le=U.getViewport(oe);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),N.viewport(o),U.updateMatrices(H,oe),n=U.getFrustum(),x(T,R,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===ji&&S(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,y,L)};function S(b,T){const R=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gs(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,R,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,R,f,g,null)}function v(b,T,R,M){let y=null;const L=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=y.uuid,k=T.uuid;let X=c[N];X===void 0&&(X={},c[N]=X);let Y=X[k];Y===void 0&&(Y=y.clone(),X[k]=Y,T.addEventListener("dispose",A)),y=Y}if(y.visible=T.visible,y.wireframe=T.wireframe,M===ji?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=r.properties.get(y);N.light=R}return y}function x(b,T,R,M,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===ji)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const k=e.update(b),X=b.material;if(Array.isArray(X)){const Y=k.groups;for(let F=0,H=Y.length;F<H;F++){const U=Y[F],V=X[U.materialIndex];if(V&&V.visible){const D=v(b,V,M,y);b.onBeforeShadow(r,b,T,R,k,D,U),r.renderBufferDirect(R,null,k,D,b,U),b.onAfterShadow(r,b,T,R,k,D,U)}}}else if(X.visible){const Y=v(b,X,M,y);b.onBeforeShadow(r,b,T,R,k,Y,null),r.renderBufferDirect(R,null,k,Y,b,null),b.onAfterShadow(r,b,T,R,k,Y,null)}}const N=b.children;for(let k=0,X=N.length;k<X;k++)x(N[k],T,R,M,y)}function A(b){b.target.removeEventListener("dispose",A);for(const R in c){const M=c[R],y=b.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const MS={[yu]:Mu,[Su]:Tu,[Eu]:wu,[po]:bu,[Mu]:yu,[Tu]:Su,[wu]:Eu,[bu]:po};function SS(r,e){function t(){let O=!1;const xe=new bt;let J=null;const se=new bt(0,0,0,0);return{setMask:function(ge){J!==ge&&!O&&(r.colorMask(ge,ge,ge,ge),J=ge)},setLocked:function(ge){O=ge},setClear:function(ge,Se,Xe,_t,zt){zt===!0&&(ge*=_t,Se*=_t,Xe*=_t),xe.set(ge,Se,Xe,_t),se.equals(xe)===!1&&(r.clearColor(ge,Se,Xe,_t),se.copy(xe))},reset:function(){O=!1,J=null,se.set(-1,0,0,0)}}}function n(){let O=!1,xe=!1,J=null,se=null,ge=null;return{setReversed:function(Se){if(xe!==Se){const Xe=e.get("EXT_clip_control");xe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const _t=ge;ge=null,this.setClear(_t)}xe=Se},getReversed:function(){return xe},setTest:function(Se){Se?ce(r.DEPTH_TEST):Me(r.DEPTH_TEST)},setMask:function(Se){J!==Se&&!O&&(r.depthMask(Se),J=Se)},setFunc:function(Se){if(xe&&(Se=MS[Se]),se!==Se){switch(Se){case yu:r.depthFunc(r.NEVER);break;case Mu:r.depthFunc(r.ALWAYS);break;case Su:r.depthFunc(r.LESS);break;case po:r.depthFunc(r.LEQUAL);break;case Eu:r.depthFunc(r.EQUAL);break;case bu:r.depthFunc(r.GEQUAL);break;case Tu:r.depthFunc(r.GREATER);break;case wu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=Se}},setLocked:function(Se){O=Se},setClear:function(Se){ge!==Se&&(xe&&(Se=1-Se),r.clearDepth(Se),ge=Se)},reset:function(){O=!1,J=null,se=null,ge=null,xe=!1}}}function i(){let O=!1,xe=null,J=null,se=null,ge=null,Se=null,Xe=null,_t=null,zt=null;return{setTest:function(Ae){O||(Ae?ce(r.STENCIL_TEST):Me(r.STENCIL_TEST))},setMask:function(Ae){xe!==Ae&&!O&&(r.stencilMask(Ae),xe=Ae)},setFunc:function(Ae,Ne,Qe){(J!==Ae||se!==Ne||ge!==Qe)&&(r.stencilFunc(Ae,Ne,Qe),J=Ae,se=Ne,ge=Qe)},setOp:function(Ae,Ne,Qe){(Se!==Ae||Xe!==Ne||_t!==Qe)&&(r.stencilOp(Ae,Ne,Qe),Se=Ae,Xe=Ne,_t=Qe)},setLocked:function(Ae){O=Ae},setClear:function(Ae){zt!==Ae&&(r.clearStencil(Ae),zt=Ae)},reset:function(){O=!1,xe=null,J=null,se=null,ge=null,Se=null,Xe=null,_t=null,zt=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,S=null,v=null,x=null,A=null,b=null,T=new ct(0,0,0),R=0,M=!1,y=null,L=null,N=null,k=null,X=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=H>=2);let V=null,D={};const oe=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),Oe=new bt().fromArray(oe),j=new bt().fromArray(Le);function ae(O,xe,J,se){const ge=new Uint8Array(4),Se=r.createTexture();r.bindTexture(O,Se),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xe=0;Xe<J;Xe++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(xe,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,ge):r.texImage2D(xe+Xe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ge);return Se}const fe={};fe[r.TEXTURE_2D]=ae(r.TEXTURE_2D,r.TEXTURE_2D,1),fe[r.TEXTURE_CUBE_MAP]=ae(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[r.TEXTURE_2D_ARRAY]=ae(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),fe[r.TEXTURE_3D]=ae(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(r.DEPTH_TEST),o.setFunc(po),le(!1),P(Hf),ce(r.CULL_FACE),I(Cr);function ce(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function Me(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function Ue(O,xe){return h[O]!==xe?(r.bindFramebuffer(O,xe),h[O]=xe,O===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=xe),O===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=xe),!0):!1}function Be(O,xe){let J=f,se=!1;if(O){J=d.get(xe),J===void 0&&(J=[],d.set(xe,J));const ge=O.textures;if(J.length!==ge.length||J[0]!==r.COLOR_ATTACHMENT0){for(let Se=0,Xe=ge.length;Se<Xe;Se++)J[Se]=r.COLOR_ATTACHMENT0+Se;J.length=ge.length,se=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,se=!0);se&&r.drawBuffers(J)}function ze(O){return _!==O?(r.useProgram(O),_=O,!0):!1}const re={[ts]:r.FUNC_ADD,[k_]:r.FUNC_SUBTRACT,[H_]:r.FUNC_REVERSE_SUBTRACT};re[V_]=r.MIN,re[G_]=r.MAX;const ne={[W_]:r.ZERO,[X_]:r.ONE,[q_]:r.SRC_COLOR,[vu]:r.SRC_ALPHA,[J_]:r.SRC_ALPHA_SATURATE,[j_]:r.DST_COLOR,[$_]:r.DST_ALPHA,[Y_]:r.ONE_MINUS_SRC_COLOR,[xu]:r.ONE_MINUS_SRC_ALPHA,[Z_]:r.ONE_MINUS_DST_COLOR,[K_]:r.ONE_MINUS_DST_ALPHA,[Q_]:r.CONSTANT_COLOR,[eg]:r.ONE_MINUS_CONSTANT_COLOR,[tg]:r.CONSTANT_ALPHA,[ng]:r.ONE_MINUS_CONSTANT_ALPHA};function I(O,xe,J,se,ge,Se,Xe,_t,zt,Ae){if(O===Cr){g===!0&&(Me(r.BLEND),g=!1);return}if(g===!1&&(ce(r.BLEND),g=!0),O!==z_){if(O!==m||Ae!==M){if((p!==ts||x!==ts)&&(r.blendEquation(r.FUNC_ADD),p=ts,x=ts),Ae)switch(O){case no:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vf:r.blendFunc(r.ONE,r.ONE);break;case Gf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case no:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vf:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Gf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,v=null,A=null,b=null,T.set(0,0,0),R=0,m=O,M=Ae}return}ge=ge||xe,Se=Se||J,Xe=Xe||se,(xe!==p||ge!==x)&&(r.blendEquationSeparate(re[xe],re[ge]),p=xe,x=ge),(J!==S||se!==v||Se!==A||Xe!==b)&&(r.blendFuncSeparate(ne[J],ne[se],ne[Se],ne[Xe]),S=J,v=se,A=Se,b=Xe),(_t.equals(T)===!1||zt!==R)&&(r.blendColor(_t.r,_t.g,_t.b,zt),T.copy(_t),R=zt),m=O,M=!1}function Te(O,xe){O.side===fi?Me(r.CULL_FACE):ce(r.CULL_FACE);let J=O.side===Nn;xe&&(J=!J),le(J),O.blending===no&&O.transparent===!1?I(Cr):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const se=O.stencilWrite;a.setTest(se),se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ie(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Me(r.SAMPLE_ALPHA_TO_COVERAGE)}function le(O){y!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),y=O)}function P(O){O!==F_?(ce(r.CULL_FACE),O!==L&&(O===Hf?r.cullFace(r.BACK):O===B_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Me(r.CULL_FACE),L=O}function q(O){O!==N&&(F&&r.lineWidth(O),N=O)}function ie(O,xe,J){O?(ce(r.POLYGON_OFFSET_FILL),(k!==xe||X!==J)&&(r.polygonOffset(xe,J),k=xe,X=J)):Me(r.POLYGON_OFFSET_FILL)}function Q(O){O?ce(r.SCISSOR_TEST):Me(r.SCISSOR_TEST)}function w(O){O===void 0&&(O=r.TEXTURE0+Y-1),V!==O&&(r.activeTexture(O),V=O)}function E(O,xe,J){J===void 0&&(V===null?J=r.TEXTURE0+Y-1:J=V);let se=D[J];se===void 0&&(se={type:void 0,texture:void 0},D[J]=se),(se.type!==O||se.texture!==xe)&&(V!==J&&(r.activeTexture(J),V=J),r.bindTexture(O,xe||fe[O]),se.type=O,se.texture=xe)}function z(){const O=D[V];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $e(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(O){Oe.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Oe.copy(O))}function Re(O){j.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function Je(O,xe){let J=c.get(xe);J===void 0&&(J=new WeakMap,c.set(xe,J));let se=J.get(O);se===void 0&&(se=r.getUniformBlockIndex(xe,O.name),J.set(O,se))}function We(O,xe){const se=c.get(xe).get(O);l.get(xe)!==se&&(r.uniformBlockBinding(xe,se,O.__bindingPointIndex),l.set(xe,se))}function dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},V=null,D={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,S=null,v=null,x=null,A=null,b=null,T=new ct(0,0,0),R=0,M=!1,y=null,L=null,N=null,k=null,X=null,Oe.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Me,bindFramebuffer:Ue,drawBuffers:Be,useProgram:ze,setBlending:I,setMaterial:Te,setFlipSided:le,setCullFace:P,setLineWidth:q,setPolygonOffset:ie,setScissorTest:Q,activeTexture:w,bindTexture:E,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:ee,texImage2D:_e,texImage3D:Ve,updateUBOMapping:Je,uniformBlockBinding:We,texStorage2D:$e,texStorage3D:ue,texSubImage2D:te,texSubImage3D:pe,compressedTexSubImage2D:de,compressedTexSubImage3D:ye,scissor:He,viewport:Re,reset:dt}}function Fd(r,e,t,n){const i=ES(n);switch(t){case Zp:return r*e;case Qp:return r*e;case em:return r*e*2;case Yh:return r*e/i.components*i.byteLength;case $h:return r*e/i.components*i.byteLength;case tm:return r*e*2/i.components*i.byteLength;case Kh:return r*e*2/i.components*i.byteLength;case Jp:return r*e*3/i.components*i.byteLength;case Ci:return r*e*4/i.components*i.byteLength;case jh:return r*e*4/i.components*i.byteLength;case El:case bl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Tl:case wl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Du:case Uu:return Math.max(r,16)*Math.max(e,8)/4;case Lu:case Iu:return Math.max(r,8)*Math.max(e,8)/2;case Nu:case Ou:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ku:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case qu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case $u:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ku:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ju:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Zu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Al:case Ju:case Qu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case nm:case eh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case th:case nh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ES(r){switch(r){case ar:case $p:return{byteLength:1,components:1};case ga:case Kp:case La:return{byteLength:2,components:1};case Xh:case qh:return{byteLength:2,components:4};case _s:case Wh:case Oi:return{byteLength:4,components:1};case jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function bS(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,E){return f?new OffscreenCanvas(w,E):kl("canvas")}function g(w,E,z){let Z=1;const ee=Q(w);if((ee.width>z||ee.height>z)&&(Z=z/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const te=Math.floor(Z*ee.width),pe=Math.floor(Z*ee.height);h===void 0&&(h=_(te,pe));const de=E?_(te,pe):h;return de.width=te,de.height=pe,de.getContext("2d").drawImage(w,0,0,te,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+te+"x"+pe+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){r.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(w,E,z,Z,ee=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te=E;if(E===r.RED&&(z===r.FLOAT&&(te=r.R32F),z===r.HALF_FLOAT&&(te=r.R16F),z===r.UNSIGNED_BYTE&&(te=r.R8)),E===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.R8UI),z===r.UNSIGNED_SHORT&&(te=r.R16UI),z===r.UNSIGNED_INT&&(te=r.R32UI),z===r.BYTE&&(te=r.R8I),z===r.SHORT&&(te=r.R16I),z===r.INT&&(te=r.R32I)),E===r.RG&&(z===r.FLOAT&&(te=r.RG32F),z===r.HALF_FLOAT&&(te=r.RG16F),z===r.UNSIGNED_BYTE&&(te=r.RG8)),E===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.RG8UI),z===r.UNSIGNED_SHORT&&(te=r.RG16UI),z===r.UNSIGNED_INT&&(te=r.RG32UI),z===r.BYTE&&(te=r.RG8I),z===r.SHORT&&(te=r.RG16I),z===r.INT&&(te=r.RG32I)),E===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.RGB8UI),z===r.UNSIGNED_SHORT&&(te=r.RGB16UI),z===r.UNSIGNED_INT&&(te=r.RGB32UI),z===r.BYTE&&(te=r.RGB8I),z===r.SHORT&&(te=r.RGB16I),z===r.INT&&(te=r.RGB32I)),E===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(te=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(te=r.RGBA16UI),z===r.UNSIGNED_INT&&(te=r.RGBA32UI),z===r.BYTE&&(te=r.RGBA8I),z===r.SHORT&&(te=r.RGBA16I),z===r.INT&&(te=r.RGBA32I)),E===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(te=r.RGB9_E5),E===r.RGBA){const pe=ee?sc:mt.getTransfer(Z);z===r.FLOAT&&(te=r.RGBA32F),z===r.HALF_FLOAT&&(te=r.RGBA16F),z===r.UNSIGNED_BYTE&&(te=pe===Et?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(w,E){let z;return w?E===null||E===_s||E===go?z=r.DEPTH24_STENCIL8:E===Oi?z=r.DEPTH32F_STENCIL8:E===ga&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===go?z=r.DEPTH_COMPONENT24:E===Oi?z=r.DEPTH_COMPONENT32F:E===ga&&(z=r.DEPTH_COMPONENT16),z}function A(w,E){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==ii&&w.minFilter!==Ni?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function b(w){const E=w.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&u.delete(E)}function T(w){const E=w.target;E.removeEventListener("dispose",T),y(E)}function R(w){const E=n.get(w);if(E.__webglInit===void 0)return;const z=w.source,Z=d.get(z);if(Z){const ee=Z[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(w),Object.keys(Z).length===0&&d.delete(z)}n.remove(w)}function M(w){const E=n.get(w);r.deleteTexture(E.__webglTexture);const z=w.source,Z=d.get(z);delete Z[E.__cacheKey],o.memory.textures--}function y(w){const E=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ee=0;ee<E.__webglFramebuffer[Z].length;ee++)r.deleteFramebuffer(E.__webglFramebuffer[Z][ee]);else r.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)r.deleteFramebuffer(E.__webglFramebuffer[Z]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const z=w.textures;for(let Z=0,ee=z.length;Z<ee;Z++){const te=n.get(z[Z]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(w)}let L=0;function N(){L=0}function k(){const w=L;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),L+=1,w}function X(w){const E=[];return E.push(w.wrapS),E.push(w.wrapT),E.push(w.wrapR||0),E.push(w.magFilter),E.push(w.minFilter),E.push(w.anisotropy),E.push(w.internalFormat),E.push(w.format),E.push(w.type),E.push(w.generateMipmaps),E.push(w.premultiplyAlpha),E.push(w.flipY),E.push(w.unpackAlignment),E.push(w.colorSpace),E.join()}function Y(w,E){const z=n.get(w);if(w.isVideoTexture&&q(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,w,E);return}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+E)}function F(w,E){const z=n.get(w);if(w.version>0&&z.__version!==w.version){j(z,w,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+E)}function H(w,E){const z=n.get(w);if(w.version>0&&z.__version!==w.version){j(z,w,E);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+E)}function U(w,E){const z=n.get(w);if(w.version>0&&z.__version!==w.version){ae(z,w,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+E)}const V={[Ru]:r.REPEAT,[is]:r.CLAMP_TO_EDGE,[Pu]:r.MIRRORED_REPEAT},D={[ii]:r.NEAREST,[hg]:r.NEAREST_MIPMAP_NEAREST,[Ua]:r.NEAREST_MIPMAP_LINEAR,[Ni]:r.LINEAR,[gc]:r.LINEAR_MIPMAP_NEAREST,[rs]:r.LINEAR_MIPMAP_LINEAR},oe={[mg]:r.NEVER,[Mg]:r.ALWAYS,[_g]:r.LESS,[rm]:r.LEQUAL,[gg]:r.EQUAL,[yg]:r.GEQUAL,[vg]:r.GREATER,[xg]:r.NOTEQUAL};function Le(w,E){if(E.type===Oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ni||E.magFilter===gc||E.magFilter===Ua||E.magFilter===rs||E.minFilter===Ni||E.minFilter===gc||E.minFilter===Ua||E.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,V[E.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,V[E.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,V[E.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,D[E.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,D[E.minFilter]),E.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ii||E.minFilter!==Ua&&E.minFilter!==rs||E.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Oe(w,E){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",b));const Z=E.source;let ee=d.get(Z);ee===void 0&&(ee={},d.set(Z,ee));const te=X(E);if(te!==w.__cacheKey){ee[te]===void 0&&(ee[te]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ee[te].usedTimes++;const pe=ee[w.__cacheKey];pe!==void 0&&(ee[w.__cacheKey].usedTimes--,pe.usedTimes===0&&M(E)),w.__cacheKey=te,w.__webglTexture=ee[te].texture}return z}function j(w,E,z){let Z=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=r.TEXTURE_3D);const ee=Oe(w,E),te=E.source;t.bindTexture(Z,w.__webglTexture,r.TEXTURE0+z);const pe=n.get(te);if(te.version!==pe.__version||ee===!0){t.activeTexture(r.TEXTURE0+z);const de=mt.getPrimaries(mt.workingColorSpace),ye=E.colorSpace===Sr?null:mt.getPrimaries(E.colorSpace),$e=E.colorSpace===Sr||de===ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ue=g(E.image,!1,i.maxTextureSize);ue=ie(E,ue);const _e=s.convert(E.format,E.colorSpace),Ve=s.convert(E.type);let He=v(E.internalFormat,_e,Ve,E.colorSpace,E.isVideoTexture);Le(Z,E);let Re;const Je=E.mipmaps,We=E.isVideoTexture!==!0,dt=pe.__version===void 0||ee===!0,O=te.dataReady,xe=A(E,ue);if(E.isDepthTexture)He=x(E.format===vo,E.type),dt&&(We?t.texStorage2D(r.TEXTURE_2D,1,He,ue.width,ue.height):t.texImage2D(r.TEXTURE_2D,0,He,ue.width,ue.height,0,_e,Ve,null));else if(E.isDataTexture)if(Je.length>0){We&&dt&&t.texStorage2D(r.TEXTURE_2D,xe,He,Je[0].width,Je[0].height);for(let J=0,se=Je.length;J<se;J++)Re=Je[J],We?O&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Re.width,Re.height,_e,Ve,Re.data):t.texImage2D(r.TEXTURE_2D,J,He,Re.width,Re.height,0,_e,Ve,Re.data);E.generateMipmaps=!1}else We?(dt&&t.texStorage2D(r.TEXTURE_2D,xe,He,ue.width,ue.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ue.width,ue.height,_e,Ve,ue.data)):t.texImage2D(r.TEXTURE_2D,0,He,ue.width,ue.height,0,_e,Ve,ue.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){We&&dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,He,Je[0].width,Je[0].height,ue.depth);for(let J=0,se=Je.length;J<se;J++)if(Re=Je[J],E.format!==Ci)if(_e!==null)if(We){if(O)if(E.layerUpdates.size>0){const ge=Fd(Re.width,Re.height,E.format,E.type);for(const Se of E.layerUpdates){const Xe=Re.data.subarray(Se*ge/Re.data.BYTES_PER_ELEMENT,(Se+1)*ge/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,Se,Re.width,Re.height,1,_e,Xe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Re.width,Re.height,ue.depth,_e,Re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,He,Re.width,Re.height,ue.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Re.width,Re.height,ue.depth,_e,Ve,Re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,J,He,Re.width,Re.height,ue.depth,0,_e,Ve,Re.data)}else{We&&dt&&t.texStorage2D(r.TEXTURE_2D,xe,He,Je[0].width,Je[0].height);for(let J=0,se=Je.length;J<se;J++)Re=Je[J],E.format!==Ci?_e!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Re.width,Re.height,_e,Re.data):t.compressedTexImage2D(r.TEXTURE_2D,J,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?O&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Re.width,Re.height,_e,Ve,Re.data):t.texImage2D(r.TEXTURE_2D,J,He,Re.width,Re.height,0,_e,Ve,Re.data)}else if(E.isDataArrayTexture)if(We){if(dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,He,ue.width,ue.height,ue.depth),O)if(E.layerUpdates.size>0){const J=Fd(ue.width,ue.height,E.format,E.type);for(const se of E.layerUpdates){const ge=ue.data.subarray(se*J/ue.data.BYTES_PER_ELEMENT,(se+1)*J/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,_e,Ve,ge)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,_e,Ve,ue.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,He,ue.width,ue.height,ue.depth,0,_e,Ve,ue.data);else if(E.isData3DTexture)We?(dt&&t.texStorage3D(r.TEXTURE_3D,xe,He,ue.width,ue.height,ue.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,_e,Ve,ue.data)):t.texImage3D(r.TEXTURE_3D,0,He,ue.width,ue.height,ue.depth,0,_e,Ve,ue.data);else if(E.isFramebufferTexture){if(dt)if(We)t.texStorage2D(r.TEXTURE_2D,xe,He,ue.width,ue.height);else{let J=ue.width,se=ue.height;for(let ge=0;ge<xe;ge++)t.texImage2D(r.TEXTURE_2D,ge,He,J,se,0,_e,Ve,null),J>>=1,se>>=1}}else if(Je.length>0){if(We&&dt){const J=Q(Je[0]);t.texStorage2D(r.TEXTURE_2D,xe,He,J.width,J.height)}for(let J=0,se=Je.length;J<se;J++)Re=Je[J],We?O&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,_e,Ve,Re):t.texImage2D(r.TEXTURE_2D,J,He,_e,Ve,Re);E.generateMipmaps=!1}else if(We){if(dt){const J=Q(ue);t.texStorage2D(r.TEXTURE_2D,xe,He,J.width,J.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,Ve,ue)}else t.texImage2D(r.TEXTURE_2D,0,He,_e,Ve,ue);m(E)&&p(Z),pe.__version=te.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function ae(w,E,z){if(E.image.length!==6)return;const Z=Oe(w,E),ee=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+z);const te=n.get(ee);if(ee.version!==te.__version||Z===!0){t.activeTexture(r.TEXTURE0+z);const pe=mt.getPrimaries(mt.workingColorSpace),de=E.colorSpace===Sr?null:mt.getPrimaries(E.colorSpace),ye=E.colorSpace===Sr||pe===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const $e=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let se=0;se<6;se++)!$e&&!ue?_e[se]=g(E.image[se],!0,i.maxCubemapSize):_e[se]=ue?E.image[se].image:E.image[se],_e[se]=ie(E,_e[se]);const Ve=_e[0],He=s.convert(E.format,E.colorSpace),Re=s.convert(E.type),Je=v(E.internalFormat,He,Re,E.colorSpace),We=E.isVideoTexture!==!0,dt=te.__version===void 0||Z===!0,O=ee.dataReady;let xe=A(E,Ve);Le(r.TEXTURE_CUBE_MAP,E);let J;if($e){We&&dt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,xe,Je,Ve.width,Ve.height);for(let se=0;se<6;se++){J=_e[se].mipmaps;for(let ge=0;ge<J.length;ge++){const Se=J[ge];E.format!==Ci?He!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,0,0,Se.width,Se.height,He,Se.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,Je,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,0,0,Se.width,Se.height,He,Re,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge,Je,Se.width,Se.height,0,He,Re,Se.data)}}}else{if(J=E.mipmaps,We&&dt){J.length>0&&xe++;const se=Q(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,xe,Je,se.width,se.height)}for(let se=0;se<6;se++)if(ue){We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_e[se].width,_e[se].height,He,Re,_e[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,_e[se].width,_e[se].height,0,He,Re,_e[se].data);for(let ge=0;ge<J.length;ge++){const Xe=J[ge].image[se].image;We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,0,0,Xe.width,Xe.height,He,Re,Xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,Je,Xe.width,Xe.height,0,He,Re,Xe.data)}}else{We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,He,Re,_e[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,He,Re,_e[se]);for(let ge=0;ge<J.length;ge++){const Se=J[ge];We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,0,0,He,Re,Se.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ge+1,Je,He,Re,Se.image[se])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),te.__version=ee.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function fe(w,E,z,Z,ee,te){const pe=s.convert(z.format,z.colorSpace),de=s.convert(z.type),ye=v(z.internalFormat,pe,de,z.colorSpace),$e=n.get(E),ue=n.get(z);if(ue.__renderTarget=E,!$e.__hasExternalTextures){const _e=Math.max(1,E.width>>te),Ve=Math.max(1,E.height>>te);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,te,ye,_e,Ve,E.depth,0,pe,de,null):t.texImage2D(ee,te,ye,_e,Ve,0,pe,de,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),P(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,ee,ue.__webglTexture,0,le(E)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,ee,ue.__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(w,E,z){if(r.bindRenderbuffer(r.RENDERBUFFER,w),E.depthBuffer){const Z=E.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,te=x(E.stencilBuffer,ee),pe=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=le(E);P(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,de,te,E.width,E.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,de,te,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,te,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,w)}else{const Z=E.textures;for(let ee=0;ee<Z.length;ee++){const te=Z[ee],pe=s.convert(te.format,te.colorSpace),de=s.convert(te.type),ye=v(te.internalFormat,pe,de,te.colorSpace),$e=le(E);z&&P(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e,ye,E.width,E.height):P(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e,ye,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ye,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Me(w,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,w),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const ee=Z.__webglTexture,te=le(E);if(E.depthTexture.format===io)P(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(E.depthTexture.format===vo)P(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ue(w){const E=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){const Z=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=Z}if(w.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Me(E.__webglFramebuffer,w)}else if(z){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=r.createRenderbuffer(),ce(E.__webglDepthbuffer[Z],w,!1);else{const ee=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,te)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ce(E.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Be(w,E,z){const Z=n.get(w);E!==void 0&&fe(Z.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Ue(w)}function ze(w){const E=w.texture,z=n.get(w),Z=n.get(E);w.addEventListener("dispose",T);const ee=w.textures,te=w.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=E.version,o.memory.textures++),te){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let ye=0;ye<E.mipmaps.length;ye++)z.__webglFramebuffer[de][ye]=r.createFramebuffer()}else z.__webglFramebuffer[de]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)z.__webglFramebuffer[de]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(pe)for(let de=0,ye=ee.length;de<ye;de++){const $e=n.get(ee[de]);$e.__webglTexture===void 0&&($e.__webglTexture=r.createTexture(),o.memory.textures++)}if(w.samples>0&&P(w)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ee.length;de++){const ye=ee[de];z.__webglColorRenderbuffer[de]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const $e=s.convert(ye.format,ye.colorSpace),ue=s.convert(ye.type),_e=v(ye.internalFormat,$e,ue,ye.colorSpace,w.isXRRenderTarget===!0),Ve=le(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve,_e,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,z.__webglColorRenderbuffer[de])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Le(r.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)fe(z.__webglFramebuffer[de][ye],w,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+de,ye);else fe(z.__webglFramebuffer[de],w,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(E)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let de=0,ye=ee.length;de<ye;de++){const $e=ee[de],ue=n.get($e);t.bindTexture(r.TEXTURE_2D,ue.__webglTexture),Le(r.TEXTURE_2D,$e),fe(z.__webglFramebuffer,w,$e,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,0),m($e)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let de=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),Le(de,E),E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)fe(z.__webglFramebuffer[ye],w,E,r.COLOR_ATTACHMENT0,de,ye);else fe(z.__webglFramebuffer,w,E,r.COLOR_ATTACHMENT0,de,0);m(E)&&p(de),t.unbindTexture()}w.depthBuffer&&Ue(w)}function re(w){const E=w.textures;for(let z=0,Z=E.length;z<Z;z++){const ee=E[z];if(m(ee)){const te=S(w),pe=n.get(ee).__webglTexture;t.bindTexture(te,pe),p(te),t.unbindTexture()}}}const ne=[],I=[];function Te(w){if(w.samples>0){if(P(w)===!1){const E=w.textures,z=w.width,Z=w.height;let ee=r.COLOR_BUFFER_BIT;const te=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=n.get(w),de=E.length>1;if(de)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),de){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);const $e=n.get(E[ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$e,0)}r.blitFramebuffer(0,0,z,Z,0,0,z,Z,ee,r.NEAREST),l===!0&&(ne.length=0,I.length=0,ne.push(r.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ne.push(te),I.push(te),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);const $e=n.get(E[ye]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,$e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const E=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function le(w){return Math.min(i.maxSamples,w.samples)}function P(w){const E=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function q(w){const E=o.render.frame;u.get(w)!==E&&(u.set(w,E),w.update())}function ie(w,E){const z=w.colorSpace,Z=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==wo&&z!==Sr&&(mt.getTransfer(z)===Et?(Z!==Ci||ee!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=Be,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=P}function TS(r,e){function t(n,i=Sr){let s;const o=mt.getTransfer(i);if(n===ar)return r.UNSIGNED_BYTE;if(n===Xh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===qh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===jp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===$p)return r.BYTE;if(n===Kp)return r.SHORT;if(n===ga)return r.UNSIGNED_SHORT;if(n===Wh)return r.INT;if(n===_s)return r.UNSIGNED_INT;if(n===Oi)return r.FLOAT;if(n===La)return r.HALF_FLOAT;if(n===Zp)return r.ALPHA;if(n===Jp)return r.RGB;if(n===Ci)return r.RGBA;if(n===Qp)return r.LUMINANCE;if(n===em)return r.LUMINANCE_ALPHA;if(n===io)return r.DEPTH_COMPONENT;if(n===vo)return r.DEPTH_STENCIL;if(n===Yh)return r.RED;if(n===$h)return r.RED_INTEGER;if(n===tm)return r.RG;if(n===Kh)return r.RG_INTEGER;if(n===jh)return r.RGBA_INTEGER;if(n===El||n===bl||n===Tl||n===wl)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===El)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===El)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lu||n===Du||n===Iu||n===Uu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Du)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Iu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nu||n===Ou||n===Fu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nu||n===Ou)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bu||n===zu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu||n===qu||n===Yu||n===$u||n===Ku||n===ju||n===Zu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ku)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$u)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ku)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ju)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Ju||n===Qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Al)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nm||n===eh||n===th||n===nh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Al)return s.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===th)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===go?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class wS extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pi extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AS={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(AS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`;class PS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Mn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Or({vertexShader:CS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LS extends Ao{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=new PS,m=t.getContextAttributes();let p=null,S=null;const v=[],x=[],A=new ve;let b=null;const T=new Ln;T.viewport=new bt;const R=new Ln;R.viewport=new bt;const M=[T,R],y=new wS;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=v[j];return ae===void 0&&(ae=new qc,v[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=v[j];return ae===void 0&&(ae=new qc,v[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=v[j];return ae===void 0&&(ae=new qc,v[j]=ae),ae.getHandSpace()};function k(j){const ae=x.indexOf(j.inputSource);if(ae===-1)return;const fe=v[ae];fe!==void 0&&(fe.update(j.inputSource,j.frame,c||o),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",Y);for(let j=0;j<v.length;j++){const ae=x[j];ae!==null&&(x[j]=null,v[j].disconnect(ae))}L=null,N=null,g.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,S=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",X),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){const ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new gs(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,fe=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?vo:io,fe=m.stencil?go:_s);const Me={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new gs(d.textureWidth,d.textureHeight,{format:Ci,type:ar,depthTexture:new _m(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(j){for(let ae=0;ae<j.removed.length;ae++){const fe=j.removed[ae],ce=x.indexOf(fe);ce>=0&&(x[ce]=null,v[ce].disconnect(fe))}for(let ae=0;ae<j.added.length;ae++){const fe=j.added[ae];let ce=x.indexOf(fe);if(ce===-1){for(let Ue=0;Ue<v.length;Ue++)if(Ue>=x.length){x.push(fe),ce=Ue;break}else if(x[Ue]===null){x[Ue]=fe,ce=Ue;break}if(ce===-1)break}const Me=v[ce];Me&&Me.connect(fe)}}const F=new B,H=new B;function U(j,ae,fe){F.setFromMatrixPosition(ae.matrixWorld),H.setFromMatrixPosition(fe.matrixWorld);const ce=F.distanceTo(H),Me=ae.projectionMatrix.elements,Ue=fe.projectionMatrix.elements,Be=Me[14]/(Me[10]-1),ze=Me[14]/(Me[10]+1),re=(Me[9]+1)/Me[5],ne=(Me[9]-1)/Me[5],I=(Me[8]-1)/Me[0],Te=(Ue[8]+1)/Ue[0],le=Be*I,P=Be*Te,q=ce/(-I+Te),ie=q*-I;if(ae.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ie),j.translateZ(q),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Me[10]===-1)j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Q=Be+q,w=ze+q,E=le-ie,z=P+(ce-ie),Z=re*ze/w*Q,ee=ne*ze/w*Q;j.projectionMatrix.makePerspective(E,z,Z,ee,Q,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function V(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ae=j.near,fe=j.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),y.near=R.near=T.near=ae,y.far=R.far=T.far=fe,(L!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,N=y.far),T.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const ce=j.parent,Me=y.cameras;V(y,ce);for(let Ue=0;Ue<Me.length;Ue++)V(Me[Ue],ce);Me.length===2?U(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),D(j,y,ce)};function D(j,ae,fe){fe===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ih*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let oe=null;function Le(j,ae){if(u=ae.getViewerPose(c||o),_=ae,u!==null){const fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ce=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let Ue=0;Ue<fe.length;Ue++){const Be=fe[Ue];let ze=null;if(f!==null)ze=f.getViewport(Be);else{const ne=h.getViewSubImage(d,Be);ze=ne.viewport,Ue===0&&(e.setRenderTargetTextures(S,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(S))}let re=M[Ue];re===void 0&&(re=new Ln,re.layers.enable(Ue),re.viewport=new bt,M[Ue]=re),re.matrix.fromArray(Be.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Be.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ze.x,ze.y,ze.width,ze.height),Ue===0&&(y.matrix.copy(re.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ce===!0&&y.cameras.push(re)}const Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")){const Ue=h.getDepthInformation(fe[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(e,Ue,i.renderState)}}for(let fe=0;fe<v.length;fe++){const ce=x[fe],Me=v[fe];ce!==null&&Me!==void 0&&Me.update(ce,ae,c||o)}oe&&oe(j,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),_=null}const Oe=new pm;Oe.setAnimationLoop(Le),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}}const $r=new ri,DS=new vt;function IS(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hm(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),v=S.envMap,x=S.envMapRotation;v&&(m.envMap.value=v,$r.copy(x),$r.x*=-1,$r.y*=-1,$r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(DS.makeRotationFromEuler($r)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function US(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const x=v.program;n.uniformBlockBinding(S,x)}function c(S,v){let x=i[S.id];x===void 0&&(_(S),x=u(S),i[S.id]=x,S.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(S,A);const b=e.render.frame;s[S.id]!==b&&(d(S),s[S.id]=b)}function u(S){const v=h();S.__bindingPointIndex=v;const x=r.createBuffer(),A=S.__size,b=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,A,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const v=i[S.id],x=S.uniforms,A=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let b=0,T=x.length;b<T;b++){const R=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,y=R.length;M<y;M++){const L=R[M];if(f(L,b,M,A)===!0){const N=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let Y=0;Y<k.length;Y++){const F=k[Y],H=g(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,N+X,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,X),X+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(S,v,x,A){const b=S.value,T=v+"_"+x;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const R=A[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function _(S){const v=S.uniforms;let x=0;const A=16;for(let T=0,R=v.length;T<R;T++){const M=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,L=M.length;y<L;y++){const N=M[y],k=Array.isArray(N.value)?N.value:[N.value];for(let X=0,Y=k.length;X<Y;X++){const F=k[X],H=g(F),U=x%A,V=U%H.boundary,D=U+V;x+=V,D!==0&&A-D<H.storage&&(x+=A-D),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=H.storage}}}const b=x%A;return b>0&&(x+=A-b),S.__size=x,S.__cache={},this}function g(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const S in i)r.deleteBuffer(i[S]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class ef{constructor(e={}){const{canvas:t=Eg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Rr,this.toneMappingExposure=1;const x=this;let A=!1,b=0,T=0,R=null,M=-1,y=null;const L=new bt,N=new bt;let k=null;const X=new ct(0);let Y=0,F=t.width,H=t.height,U=1,V=null,D=null;const oe=new bt(0,0,F,H),Le=new bt(0,0,F,H);let Oe=!1;const j=new Jh;let ae=!1,fe=!1;const ce=new vt,Me=new vt,Ue=new B,Be=new bt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function ne(){return R===null?U:1}let I=n;function Te(C,G){return t.getContext(C,G)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vh}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",Se,!1),I===null){const G="webgl2";if(I=Te(G,C),I===null)throw Te(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let le,P,q,ie,Q,w,E,z,Z,ee,te,pe,de,ye,$e,ue,_e,Ve,He,Re,Je,We,dt,O;function xe(){le=new ky(I),le.init(),We=new TS(I,le),P=new Uy(I,le,e,We),q=new SS(I,le),P.reverseDepthBuffer&&d&&q.buffers.depth.setReversed(!0),ie=new Gy(I),Q=new aS,w=new bS(I,le,q,Q,P,We,ie),E=new Oy(x),z=new zy(x),Z=new jg(I),dt=new Dy(I,Z),ee=new Hy(I,Z,ie,dt),te=new Xy(I,ee,Z,ie),He=new Wy(I,P,w),ue=new Ny(Q),pe=new oS(x,E,z,le,P,dt,ue),de=new IS(x,Q),ye=new cS,$e=new mS(le),Ve=new Ly(x,E,z,q,te,f,l),_e=new yS(x,te,P),O=new US(I,ie,P,q),Re=new Iy(I,le,ie),Je=new Vy(I,le,ie),ie.programs=pe.programs,x.capabilities=P,x.extensions=le,x.properties=Q,x.renderLists=ye,x.shadowMap=_e,x.state=q,x.info=ie}xe();const J=new LS(x,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(F,H,!1))},this.getSize=function(C){return C.set(F,H)},this.setSize=function(C,G,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,H=G,t.width=Math.floor(C*U),t.height=Math.floor(G*U),$===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*U,H*U).floor()},this.setDrawingBufferSize=function(C,G,$){F=C,H=G,U=$,t.width=Math.floor(C*$),t.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(oe)},this.setViewport=function(C,G,$,K){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,G,$,K),q.viewport(L.copy(oe).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,G,$,K){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,G,$,K),q.scissor(N.copy(Le).multiplyScalar(U).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(C){q.setScissorTest(Oe=C)},this.setOpaqueSort=function(C){V=C},this.setTransparentSort=function(C){D=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(C=!0,G=!0,$=!0){let K=0;if(C){let W=!1;if(R!==null){const he=R.texture.format;W=he===jh||he===Kh||he===$h}if(W){const he=R.texture.type,me=he===ar||he===_s||he===ga||he===go||he===Xh||he===qh,Ee=Ve.getClearColor(),Pe=Ve.getClearAlpha(),qe=Ee.r,je=Ee.g,Ie=Ee.b;me?(_[0]=qe,_[1]=je,_[2]=Ie,_[3]=Pe,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=qe,g[1]=je,g[2]=Ie,g[3]=Pe,I.clearBufferiv(I.COLOR,0,g))}else K|=I.COLOR_BUFFER_BIT}G&&(K|=I.DEPTH_BUFFER_BIT),$&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ye.dispose(),$e.dispose(),Q.dispose(),E.dispose(),z.dispose(),te.dispose(),dt.dispose(),O.dispose(),pe.dispose(),J.dispose(),J.removeEventListener("sessionstart",be),J.removeEventListener("sessionend",Ke),Fe.stop()};function se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=ie.autoReset,G=_e.enabled,$=_e.autoUpdate,K=_e.needsUpdate,W=_e.type;xe(),ie.autoReset=C,_e.enabled=G,_e.autoUpdate=$,_e.needsUpdate=K,_e.type=W}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Xe(C){const G=C.target;G.removeEventListener("dispose",Xe),_t(G)}function _t(C){zt(C),Q.remove(C)}function zt(C){const G=Q.get(C).programs;G!==void 0&&(G.forEach(function($){pe.releaseProgram($)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,K,W,he){G===null&&(G=ze);const me=W.isMesh&&W.matrixWorld.determinant()<0,Ee=Yn(C,G,$,K,W);q.setMaterial(K,me);let Pe=$.index,qe=1;if(K.wireframe===!0){if(Pe=ee.getWireframeAttribute($),Pe===void 0)return;qe=2}const je=$.drawRange,Ie=$.attributes.position;let Ze=je.start*qe,gt=(je.start+je.count)*qe;he!==null&&(Ze=Math.max(Ze,he.start*qe),gt=Math.min(gt,(he.start+he.count)*qe)),Pe!==null?(Ze=Math.max(Ze,0),gt=Math.min(gt,Pe.count)):Ie!=null&&(Ze=Math.max(Ze,0),gt=Math.min(gt,Ie.count));const yt=gt-Ze;if(yt<0||yt===1/0)return;dt.setup(W,K,Ee,$,Pe);let qt,Mt=Re;if(Pe!==null&&(qt=Z.get(Pe),Mt=Je,Mt.setIndex(qt)),W.isMesh)K.wireframe===!0?(q.setLineWidth(K.wireframeLinewidth*ne()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(W.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),q.setLineWidth(ke*ne()),W.isLineSegments?Mt.setMode(I.LINES):W.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else W.isPoints?Mt.setMode(I.POINTS):W.isSprite&&Mt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ke=W._multiDrawStarts,Wi=W._multiDrawCounts,St=W._multiDrawCount,yi=Pe?Z.get(Pe).bytesPerElement:1,Cs=Q.get(K).currentProgram.getUniforms();for(let $n=0;$n<St;$n++)Cs.setValue(I,"_gl_DrawID",$n),Mt.render(ke[$n]/yi,Wi[$n])}else if(W.isInstancedMesh)Mt.renderInstances(Ze,yt,W.count);else if($.isInstancedBufferGeometry){const ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Wi=Math.min($.instanceCount,ke);Mt.renderInstances(Ze,yt,Wi)}else Mt.render(Ze,yt)};function Ae(C,G,$){C.transparent===!0&&C.side===fi&&C.forceSinglePass===!1?(C.side=Nn,C.needsUpdate=!0,wt(C,G,$),C.side=Nr,C.needsUpdate=!0,wt(C,G,$),C.side=fi):wt(C,G,$)}this.compile=function(C,G,$=null){$===null&&($=C),p=$e.get($),p.init(G),v.push(p),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const K=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const he=W.material;if(he)if(Array.isArray(he))for(let me=0;me<he.length;me++){const Ee=he[me];Ae(Ee,$,W),K.add(Ee)}else Ae(he,$,W),K.add(he)}),v.pop(),p=null,K},this.compileAsync=function(C,G,$=null){const K=this.compile(C,G,$);return new Promise(W=>{function he(){if(K.forEach(function(me){Q.get(me).currentProgram.isReady()&&K.delete(me)}),K.size===0){W(C);return}setTimeout(he,10)}le.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Ne=null;function Qe(C){Ne&&Ne(C)}function be(){Fe.stop()}function Ke(){Fe.start()}const Fe=new pm;Fe.setAnimationLoop(Qe),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(C){Ne=C,J.setAnimationLoop(C),C===null?Fe.stop():Fe.start()},J.addEventListener("sessionstart",be),J.addEventListener("sessionend",Ke),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,G,R),p=$e.get(C,v.length),p.init(G),v.push(p),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),j.setFromProjectionMatrix(Me),fe=this.localClippingEnabled,ae=ue.init(this.clippingPlanes,fe),m=ye.get(C,S.length),m.init(),S.push(m),J.enabled===!0&&J.isPresenting===!0){const he=x.xr.getDepthSensingMesh();he!==null&&Ye(he,G,-1/0,x.sortObjects)}Ye(C,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,D),re=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,re&&Ve.addToRenderList(m,C),this.info.render.frame++,ae===!0&&ue.beginShadows();const $=p.state.shadowsArray;_e.render($,C,G),ae===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){const he=G.cameras;if(W.length>0)for(let me=0,Ee=he.length;me<Ee;me++){const Pe=he[me];it(K,W,C,Pe)}re&&Ve.render(C);for(let me=0,Ee=he.length;me<Ee;me++){const Pe=he[me];Vt(m,C,Pe,Pe.viewport)}}else W.length>0&&it(K,W,C,G),re&&Ve.render(C),Vt(m,C,G);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,G),dt.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],ae===!0&&ue.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ye(C,G,$,K){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){K&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Me);const me=te.update(C),Ee=C.material;Ee.visible&&m.push(C,me,Ee,$,Be.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){const me=te.update(C),Ee=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Be.copy(me.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4(Me)),Array.isArray(Ee)){const Pe=me.groups;for(let qe=0,je=Pe.length;qe<je;qe++){const Ie=Pe[qe],Ze=Ee[Ie.materialIndex];Ze&&Ze.visible&&m.push(C,me,Ze,$,Be.z,Ie)}}else Ee.visible&&m.push(C,me,Ee,$,Be.z,null)}}const he=C.children;for(let me=0,Ee=he.length;me<Ee;me++)Ye(he[me],G,$,K)}function Vt(C,G,$,K){const W=C.opaque,he=C.transmissive,me=C.transparent;p.setupLightsView($),ae===!0&&ue.setGlobalState(x.clippingPlanes,$),K&&q.viewport(L.copy(K)),W.length>0&&Rt(W,G,$),he.length>0&&Rt(he,G,$),me.length>0&&Rt(me,G,$),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function it(C,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new gs(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?La:ar,minFilter:rs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const he=p.state.transmissionRenderTarget[K.id],me=K.viewport||L;he.setSize(me.z,me.w);const Ee=x.getRenderTarget();x.setRenderTarget(he),x.getClearColor(X),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),re&&Ve.render($);const Pe=x.toneMapping;x.toneMapping=Rr;const qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ae===!0&&ue.setGlobalState(x.clippingPlanes,K),Rt(C,$,K),w.updateMultisampleRenderTarget(he),w.updateRenderTargetMipmap(he),le.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ie=0,Ze=G.length;Ie<Ze;Ie++){const gt=G[Ie],yt=gt.object,qt=gt.geometry,Mt=gt.material,ke=gt.group;if(Mt.side===fi&&yt.layers.test(K.layers)){const Wi=Mt.side;Mt.side=Nn,Mt.needsUpdate=!0,Zt(yt,$,K,qt,Mt,ke),Mt.side=Wi,Mt.needsUpdate=!0,je=!0}}je===!0&&(w.updateMultisampleRenderTarget(he),w.updateRenderTargetMipmap(he))}x.setRenderTarget(Ee),x.setClearColor(X,Y),qe!==void 0&&(K.viewport=qe),x.toneMapping=Pe}function Rt(C,G,$){const K=G.isScene===!0?G.overrideMaterial:null;for(let W=0,he=C.length;W<he;W++){const me=C[W],Ee=me.object,Pe=me.geometry,qe=K===null?me.material:K,je=me.group;Ee.layers.test($.layers)&&Zt(Ee,G,$,Pe,qe,je)}}function Zt(C,G,$,K,W,he){C.onBeforeRender(x,G,$,K,W,he),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(x,G,$,K,C,he),W.transparent===!0&&W.side===fi&&W.forceSinglePass===!1?(W.side=Nn,W.needsUpdate=!0,x.renderBufferDirect($,G,K,W,C,he),W.side=Nr,W.needsUpdate=!0,x.renderBufferDirect($,G,K,W,C,he),W.side=fi):x.renderBufferDirect($,G,K,W,C,he),C.onAfterRender(x,G,$,K,W,he)}function wt(C,G,$){G.isScene!==!0&&(G=ze);const K=Q.get(C),W=p.state.lights,he=p.state.shadowsArray,me=W.state.version,Ee=pe.getParameters(C,W.state,he,G,$),Pe=pe.getProgramCacheKey(Ee);let qe=K.programs;K.environment=C.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(C.isMeshStandardMaterial?z:E).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",Xe),qe=new Map,K.programs=qe);let je=qe.get(Pe);if(je!==void 0){if(K.currentProgram===je&&K.lightsStateVersion===me)return xt(C,Ee),je}else Ee.uniforms=pe.getUniforms(C),C.onBeforeCompile(Ee,x),je=pe.acquireProgram(Ee,Pe),qe.set(Pe,je),K.uniforms=Ee.uniforms;const Ie=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ie.clippingPlanes=ue.uniform),xt(C,Ee),K.needsLights=bn(C),K.lightsStateVersion=me,K.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.lightProbe.value=W.state.probe,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.directionalShadowMap.value=W.state.directionalShadowMap,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotShadowMap.value=W.state.spotShadowMap,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMap.value=W.state.pointShadowMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=je,K.uniformsList=null,je}function At(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Cl.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function xt(C,G){const $=Q.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Yn(C,G,$,K,W){G.isScene!==!0&&(G=ze),w.resetTextureUnits();const he=G.fog,me=K.isMeshStandardMaterial?G.environment:null,Ee=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wo,Pe=(K.isMeshStandardMaterial?z:E).get(K.envMap||me),qe=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ie=!!$.morphAttributes.position,Ze=!!$.morphAttributes.normal,gt=!!$.morphAttributes.color;let yt=Rr;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=x.toneMapping);const qt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=qt!==void 0?qt.length:0,ke=Q.get(K),Wi=p.state.lights;if(ae===!0&&(fe===!0||C!==y)){const ai=C===y&&K.id===M;ue.setState(K,C,ai)}let St=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Wi.state.version||ke.outputColorSpace!==Ee||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==Pe||K.fog===!0&&ke.fog!==he||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ue.numPlanes||ke.numIntersection!==ue.numIntersection)||ke.vertexAlphas!==qe||ke.vertexTangents!==je||ke.morphTargets!==Ie||ke.morphNormals!==Ze||ke.morphColors!==gt||ke.toneMapping!==yt||ke.morphTargetsCount!==Mt)&&(St=!0):(St=!0,ke.__version=K.version);let yi=ke.currentProgram;St===!0&&(yi=wt(K,G,W));let Cs=!1,$n=!1,Po=!1;const Dt=yi.getUniforms(),Ri=ke.uniforms;if(q.useProgram(yi.program)&&(Cs=!0,$n=!0,Po=!0),K.id!==M&&(M=K.id,$n=!0),Cs||y!==C){q.buffers.depth.getReversed()?(ce.copy(C.projectionMatrix),Tg(ce),wg(ce),Dt.setValue(I,"projectionMatrix",ce)):Dt.setValue(I,"projectionMatrix",C.projectionMatrix),Dt.setValue(I,"viewMatrix",C.matrixWorldInverse);const ur=Dt.map.cameraPosition;ur!==void 0&&ur.setValue(I,Ue.setFromMatrixPosition(C.matrixWorld)),P.logarithmicDepthBuffer&&Dt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Dt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,$n=!0,Po=!0)}if(W.isSkinnedMesh){Dt.setOptional(I,W,"bindMatrix"),Dt.setOptional(I,W,"bindMatrixInverse");const ai=W.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),Dt.setValue(I,"boneTexture",ai.boneTexture,w))}W.isBatchedMesh&&(Dt.setOptional(I,W,"batchingTexture"),Dt.setValue(I,"batchingTexture",W._matricesTexture,w),Dt.setOptional(I,W,"batchingIdTexture"),Dt.setValue(I,"batchingIdTexture",W._indirectTexture,w),Dt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Dt.setValue(I,"batchingColorTexture",W._colorsTexture,w));const Lo=$.morphAttributes;if((Lo.position!==void 0||Lo.normal!==void 0||Lo.color!==void 0)&&He.update(W,$,yi),($n||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,Dt.setValue(I,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ri.envMap.value=Pe,Ri.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Ri.envMapIntensity.value=G.environmentIntensity),$n&&(Dt.setValue(I,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&Lt(Ri,Po),he&&K.fog===!0&&de.refreshFogUniforms(Ri,he),de.refreshMaterialUniforms(Ri,K,U,H,p.state.transmissionRenderTarget[C.id]),Cl.upload(I,At(ke),Ri,w)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Cl.upload(I,At(ke),Ri,w),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Dt.setValue(I,"center",W.center),Dt.setValue(I,"modelViewMatrix",W.modelViewMatrix),Dt.setValue(I,"normalMatrix",W.normalMatrix),Dt.setValue(I,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const ai=K.uniformsGroups;for(let ur=0,hr=ai.length;ur<hr;ur++){const kf=ai[ur];O.update(kf,yi),O.bind(kf,yi)}}return yi}function Lt(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function bn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,$){Q.get(C.texture).__webglTexture=G,Q.get(C.depthTexture).__webglTexture=$;const K=Q.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const $=Q.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){R=C,b=G,T=$;let K=!0,W=null,he=!1,me=!1;if(C){const Pe=Q.get(C);if(Pe.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(Pe.__hasExternalTextures)w.rebindTextures(C,Q.get(C.texture).__webglTexture,Q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ie=C.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&Q.has(Ie)&&(C.width!==Ie.image.width||C.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(me=!0);const je=Q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[G])?W=je[G][$]:W=je[G],he=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?W=Q.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?W=je[$]:W=je,L.copy(C.viewport),N.copy(C.scissor),k=C.scissorTest}else L.copy(oe).multiplyScalar(U).floor(),N.copy(Le).multiplyScalar(U).floor(),k=Oe;if(q.bindFramebuffer(I.FRAMEBUFFER,W)&&K&&q.drawBuffers(C,W),q.viewport(L),q.scissor(N),q.setScissorTest(k),he){const Pe=Q.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,$)}else if(me){const Pe=Q.get(C.texture),qe=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.__webglTexture,$||0,qe)}M=-1},this.readRenderTargetPixels=function(C,G,$,K,W,he,me){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){q.bindFramebuffer(I.FRAMEBUFFER,Ee);try{const Pe=C.texture,qe=Pe.format,je=Pe.type;if(!P.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-K&&$>=0&&$<=C.height-W&&I.readPixels(G,$,K,W,We.convert(qe),We.convert(je),he)}finally{const Pe=R!==null?Q.get(R).__webglFramebuffer:null;q.bindFramebuffer(I.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,K,W,he,me){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){const Pe=C.texture,qe=Pe.format,je=Pe.type;if(!P.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-K&&$>=0&&$<=C.height-W){q.bindFramebuffer(I.FRAMEBUFFER,Ee);const Ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.bufferData(I.PIXEL_PACK_BUFFER,he.byteLength,I.STREAM_READ),I.readPixels(G,$,K,W,We.convert(qe),We.convert(je),0);const Ze=R!==null?Q.get(R).__webglFramebuffer:null;q.bindFramebuffer(I.FRAMEBUFFER,Ze);const gt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await bg(I,gt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,he),I.deleteBuffer(Ie),I.deleteSync(gt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){C.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const K=Math.pow(2,-$),W=Math.floor(C.image.width*K),he=Math.floor(C.image.height*K),me=G!==null?G.x:0,Ee=G!==null?G.y:0;w.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,me,Ee,W,he),q.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,K=null,W=0){C.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let he,me,Ee,Pe,qe,je,Ie,Ze,gt;const yt=C.isCompressedTexture?C.mipmaps[W]:C.image;$!==null?(he=$.max.x-$.min.x,me=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,qe=$.min.y,je=$.isBox3?$.min.z:0):(he=yt.width,me=yt.height,Ee=yt.depth||1,Pe=0,qe=0,je=0),K!==null?(Ie=K.x,Ze=K.y,gt=K.z):(Ie=0,Ze=0,gt=0);const qt=We.convert(G.format),Mt=We.convert(G.type);let ke;G.isData3DTexture?(w.setTexture3D(G,0),ke=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(w.setTexture2DArray(G,0),ke=I.TEXTURE_2D_ARRAY):(w.setTexture2D(G,0),ke=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);const Wi=I.getParameter(I.UNPACK_ROW_LENGTH),St=I.getParameter(I.UNPACK_IMAGE_HEIGHT),yi=I.getParameter(I.UNPACK_SKIP_PIXELS),Cs=I.getParameter(I.UNPACK_SKIP_ROWS),$n=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,yt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pe),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,je);const Po=C.isDataArrayTexture||C.isData3DTexture,Dt=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Ri=Q.get(C),Lo=Q.get(G),ai=Q.get(Ri.__renderTarget),ur=Q.get(Lo.__renderTarget);q.bindFramebuffer(I.READ_FRAMEBUFFER,ai.__webglFramebuffer),q.bindFramebuffer(I.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let hr=0;hr<Ee;hr++)Po&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Q.get(C).__webglTexture,W,je+hr),C.isDepthTexture?(Dt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Q.get(G).__webglTexture,W,gt+hr),I.blitFramebuffer(Pe,qe,he,me,Ie,Ze,he,me,I.DEPTH_BUFFER_BIT,I.NEAREST)):Dt?I.copyTexSubImage3D(ke,W,Ie,Ze,gt+hr,Pe,qe,he,me):I.copyTexSubImage2D(ke,W,Ie,Ze,gt+hr,Pe,qe,he,me);q.bindFramebuffer(I.READ_FRAMEBUFFER,null),q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Dt?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(ke,W,Ie,Ze,gt,he,me,Ee,qt,Mt,yt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,W,Ie,Ze,gt,he,me,Ee,qt,yt.data):I.texSubImage3D(ke,W,Ie,Ze,gt,he,me,Ee,qt,Mt,yt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,W,Ie,Ze,he,me,qt,Mt,yt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,W,Ie,Ze,yt.width,yt.height,qt,yt.data):I.texSubImage2D(I.TEXTURE_2D,W,Ie,Ze,he,me,qt,Mt,yt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Wi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,St),I.pixelStorei(I.UNPACK_SKIP_PIXELS,yi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Cs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$n),W===0&&G.generateMipmaps&&I.generateMipmap(ke),q.unbindTexture()},this.copyTextureToTexture3D=function(C,G,$=null,K=null,W=0){return C.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,$,K,W)},this.initRenderTarget=function(C){Q.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),q.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,q.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}class tf{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new tf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lc extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class NS extends Mn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=ii,u=ii,h,d){super(null,o,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bd extends Hn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new vt,zd=new vt,tl=[],kd=new kr,OS=new vt,Fo=new lt,Bo=new ws;class Hl extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,OS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),kd.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(kd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Bo.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),e.ray.intersectsSphere(Bo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gs),zd.multiplyMatrices(n,Gs),Fo.matrixWorld=zd,Fo.raycast(e,tl);for(let o=0,a=tl.length;o<a;o++){const l=tl[o];l.instanceId=s,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new NS(new Float32Array(i*this.count),i,this.count,Yh,Oi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class nf extends Hr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vl=new B,Gl=new B,Hd=new vt,zo=new oc,nl=new ws,Yc=new B,Vd=new B;class Mm extends jt{constructor(e=new Xt,t=new nf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Vl.fromBufferAttribute(t,i-1),Gl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vl.distanceTo(Gl);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(i),nl.radius+=s,e.ray.intersectsSphere(nl)===!1)return;Hd.copy(i).invert(),zo.copy(e.ray).applyMatrix4(Hd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=u.getX(g),S=u.getX(g+1),v=il(this,e,zo,l,p,S);v&&t.push(v)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(f),p=il(this,e,zo,l,g,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=il(this,e,zo,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=il(this,e,zo,l,_-1,f);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function il(r,e,t,n,i,s){const o=r.geometry.attributes.position;if(Vl.fromBufferAttribute(o,i),Gl.fromBufferAttribute(o,s),t.distanceSqToSegment(Vl,Gl,Yc,Vd)>n)return;Yc.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Yc);if(!(l<e.near||l>e.far))return{distance:l,point:Vd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class rf extends Hr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gd=new vt,oh=new oc,rl=new ws,sl=new B;class ah extends jt{constructor(e=new Xt,t=new rf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(i),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;Gd.copy(i).invert(),oh.copy(e.ray).applyMatrix4(Gd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);sl.fromBufferAttribute(h,m),Wd(sl,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)sl.fromBufferAttribute(h,_),Wd(sl,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wd(r,e,t,n,i,s,o){const a=oh.distanceSqToPoint(r);if(a<t){const l=new B;oh.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class sf extends Mn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ve:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new B,i=[],s=[],o=[],a=new B,l=new vt;for(let f=0;f<=e;f++){const _=f/e;i[f]=this.getTangentAt(_,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(fn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(fn(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class of extends Gi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class FS extends of{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function af(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const ol=new B,$c=new af,Kc=new af,jc=new af;class BS extends Gi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(ol.subVectors(i[0],i[1]).add(i[0]),c=ol);const h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(ol.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=ol),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),$c.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,g,m),Kc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,g,m),jc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Kc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),jc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set($c.calc(l),Kc.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xd(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function zS(r,e){const t=1-r;return t*t*e}function kS(r,e){return 2*(1-r)*r*e}function HS(r,e){return r*r*e}function ta(r,e,t,n){return zS(r,e)+kS(r,t)+HS(r,n)}function VS(r,e){const t=1-r;return t*t*t*e}function GS(r,e){const t=1-r;return 3*t*t*r*e}function WS(r,e){return 3*(1-r)*r*r*e}function XS(r,e){return r*r*r*e}function na(r,e,t,n,i){return VS(r,e)+GS(r,t)+WS(r,n)+XS(r,i)}class Sm extends Gi{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(na(e,i.x,s.x,o.x,a.x),na(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qS extends Gi{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(na(e,i.x,s.x,o.x,a.x),na(e,i.y,s.y,o.y,a.y),na(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Em extends Gi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class YS extends Gi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bm extends Gi{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ta(e,i.x,s.x,o.x),ta(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tm extends Gi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ta(e,i.x,s.x,o.x),ta(e,i.y,s.y,o.y),ta(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wm extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Xd(a,l.x,c.x,u.x,h.x),Xd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ve().fromArray(i))}return this}}var lh=Object.freeze({__proto__:null,ArcCurve:FS,CatmullRomCurve3:BS,CubicBezierCurve:Sm,CubicBezierCurve3:qS,EllipseCurve:of,LineCurve:Em,LineCurve3:YS,QuadraticBezierCurve:bm,QuadraticBezierCurve3:Tm,SplineCurve:wm});class $S extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new lh[i.type]().fromJSON(i))}return this}}class ch extends $S{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Em(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new bm(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new Sm(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new wm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){const c=new of(e,t,n,i,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class lf extends Xt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=fn(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new B,d=new ve,f=new B,_=new B,g=new B;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let S=0;S<=t;S++){const v=n+S*u*i,x=Math.sin(v),A=Math.cos(v);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*A,o.push(h.x,h.y,h.z),d.x=S/t,d.y=b/(e.length-1),a.push(d.x,d.y);const T=l[3*b+0]*x,R=l[3*b+1],M=l[3*b+0]*A;c.push(T,R,M)}}for(let S=0;S<t;S++)for(let v=0;v<e.length-1;v++){const x=v+S*e.length,A=x,b=x+e.length,T=x+e.length+1,R=x+1;s.push(A,b,R),s.push(T,R,b)}this.setIndex(s),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lf(e.points,e.segments,e.phiStart,e.phiLength)}}class cf extends lf{constructor(e=1,t=1,n=4,i=8){const s=new ch;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new cf(e.radius,e.length,e.capSegments,e.radialSegments)}}class cc extends Xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new B,u=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fn extends Xt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2));function S(){const x=new B,A=new B;let b=0;const T=(t-e)/n;for(let R=0;R<=s;R++){const M=[],y=R/s,L=y*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,X=k*l+a,Y=Math.sin(X),F=Math.cos(X);A.x=L*Y,A.y=-y*n+m,A.z=L*F,h.push(A.x,A.y,A.z),x.set(Y,T,F).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-y),M.push(_++)}g.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const y=g[M][R],L=g[M+1][R],N=g[M+1][R+1],k=g[M][R+1];(e>0||M!==0)&&(u.push(y,L,k),b+=3),(t>0||M!==s-1)&&(u.push(L,N,k),b+=3)}c.addGroup(p,b,0),p+=b}function v(x){const A=_,b=new ve,T=new B;let R=0;const M=x===!0?e:t,y=x===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),_++;const L=_;for(let N=0;N<=i;N++){const X=N/i*l+a,Y=Math.cos(X),F=Math.sin(X);T.x=M*F,T.y=m*y,T.z=M*Y,h.push(T.x,T.y,T.z),d.push(0,y,0),b.x=Y*.5+.5,b.y=F*.5*y+.5,f.push(b.x,b.y),_++}for(let N=0;N<i;N++){const k=A+N,X=L+N;x===!0?u.push(X,X+1,k):u.push(X+1,X,k),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wl extends Fn{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Am extends ch{constructor(e){super(e),this.uuid=Co(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ch().fromJSON(i))}return this}}const KS={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Cm(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,d,f;if(n&&(s=e1(r,e,s,t)),r.length>80*t){a=c=r[0],l=u=r[1];for(let _=t;_<i;_+=t)h=r[_],d=r[_+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return va(s,o,t,a,l,f,0),o}};function Cm(r,e,t,n,i){let s,o;if(i===h1(r,e,t,n)>0)for(s=e;s<t;s+=n)o=qd(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=qd(s,r[s],r[s+1],o);return o&&uc(o,o.next)&&(ya(o),o=o.next),o}function xs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(uc(t,t.next)||Ft(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(r,e,t,n,i,s,o){if(!r)return;!o&&s&&s1(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?ZS(r,n,i,s):jS(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),ya(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=JS(xs(r),e,t),va(r,e,t,n,i,s,2)):o===2&&QS(r,e,t,n,i,s):va(xs(r),e,t,n,i,s,1);break}}}function jS(r){const e=r.prev,t=r,n=r.next;if(Ft(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=f&&Js(i,a,s,l,o,c,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ZS(r,e,t,n){const i=r.prev,s=r,o=r.next;if(Ft(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,_=u<h?u<d?u:d:h<d?h:d,g=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=uh(f,_,e,t,n),S=uh(g,m,e,t,n);let v=r.prevZ,x=r.nextZ;for(;v&&v.z>=p&&x&&x.z<=S;){if(v.x>=f&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&Js(a,u,l,h,c,d,v.x,v.y)&&Ft(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Js(a,u,l,h,c,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=g&&v.y>=_&&v.y<=m&&v!==i&&v!==o&&Js(a,u,l,h,c,d,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Js(a,u,l,h,c,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function JS(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!uc(i,s)&&Rm(i,n,n.next,s)&&xa(i,s)&&xa(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ya(n),ya(n.next),n=r=s),n=n.next}while(n!==r);return xs(n)}function QS(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l1(o,a)){let l=Pm(o,a);o=xs(o,o.next),l=xs(l,l.next),va(o,e,t,n,i,s,0),va(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function e1(r,e,t,n){const i=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Cm(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(a1(c));for(i.sort(t1),s=0;s<i.length;s++)t=n1(i[s],t);return t}function t1(r,e){return r.x-e.x}function n1(r,e){const t=i1(r,e);if(!t)return e;const n=Pm(t,r);return xs(n,n.next),xs(t,t.next)}function i1(r,e){let t=e,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,h;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&Js(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),xa(t,r)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&r1(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function r1(r,e){return Ft(r.prev,r,e.prev)<0&&Ft(e.next,r,r.next)<0}function s1(r,e,t,n){let i=r;do i.z===0&&(i.z=uh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,o1(i)}function o1(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function uh(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function a1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Js(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function l1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!c1(r,e)&&(xa(r,e)&&xa(e,r)&&u1(r,e)&&(Ft(r.prev,r,e.prev)||Ft(r,e.prev,e))||uc(r,e)&&Ft(r.prev,r,r.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function uc(r,e){return r.x===e.x&&r.y===e.y}function Rm(r,e,t,n){const i=ll(Ft(r,e,t)),s=ll(Ft(r,e,n)),o=ll(Ft(t,n,r)),a=ll(Ft(t,n,e));return!!(i!==s&&o!==a||i===0&&al(r,t,e)||s===0&&al(r,n,e)||o===0&&al(t,r,n)||a===0&&al(t,e,n))}function al(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ll(r){return r>0?1:r<0?-1:0}function c1(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Rm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function xa(r,e){return Ft(r.prev,r,r.next)<0?Ft(r,e,r.next)>=0&&Ft(r,r.prev,e)>=0:Ft(r,e,r.prev)<0||Ft(r,r.next,e)<0}function u1(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Pm(r,e){const t=new hh(r.i,r.x,r.y),n=new hh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function qd(r,e,t,n){const i=new hh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ya(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h1(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class ia{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return ia.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Yd(e),$d(n,e);let o=e.length;t.forEach(Yd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,$d(n,t[l]);const a=KS.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Yd(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function $d(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class uf extends Xt{constructor(e=new Am([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Tt(i,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:f1;let v,x=!1,A,b,T,R;p&&(v=p.getSpacedPoints(u),x=!0,d=!1,A=p.computeFrenetFrames(u,!1),b=new B,T=new B,R=new B),d||(m=0,f=0,_=0,g=0);const M=a.extractPoints(c);let y=M.shape;const L=M.holes;if(!ia.isClockWise(y)){y=y.reverse();for(let re=0,ne=L.length;re<ne;re++){const I=L[re];ia.isClockWise(I)&&(L[re]=I.reverse())}}const k=ia.triangulateShape(y,L),X=y;for(let re=0,ne=L.length;re<ne;re++){const I=L[re];y=y.concat(I)}function Y(re,ne,I){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ne,I)}const F=y.length,H=k.length;function U(re,ne,I){let Te,le,P;const q=re.x-ne.x,ie=re.y-ne.y,Q=I.x-re.x,w=I.y-re.y,E=q*q+ie*ie,z=q*w-ie*Q;if(Math.abs(z)>Number.EPSILON){const Z=Math.sqrt(E),ee=Math.sqrt(Q*Q+w*w),te=ne.x-ie/Z,pe=ne.y+q/Z,de=I.x-w/ee,ye=I.y+Q/ee,$e=((de-te)*w-(ye-pe)*Q)/(q*w-ie*Q);Te=te+q*$e-re.x,le=pe+ie*$e-re.y;const ue=Te*Te+le*le;if(ue<=2)return new ve(Te,le);P=Math.sqrt(ue/2)}else{let Z=!1;q>Number.EPSILON?Q>Number.EPSILON&&(Z=!0):q<-Number.EPSILON?Q<-Number.EPSILON&&(Z=!0):Math.sign(ie)===Math.sign(w)&&(Z=!0),Z?(Te=-ie,le=q,P=Math.sqrt(E)):(Te=q,le=ie,P=Math.sqrt(E/2))}return new ve(Te/P,le/P)}const V=[];for(let re=0,ne=X.length,I=ne-1,Te=re+1;re<ne;re++,I++,Te++)I===ne&&(I=0),Te===ne&&(Te=0),V[re]=U(X[re],X[I],X[Te]);const D=[];let oe,Le=V.concat();for(let re=0,ne=L.length;re<ne;re++){const I=L[re];oe=[];for(let Te=0,le=I.length,P=le-1,q=Te+1;Te<le;Te++,P++,q++)P===le&&(P=0),q===le&&(q=0),oe[Te]=U(I[Te],I[P],I[q]);D.push(oe),Le=Le.concat(oe)}for(let re=0;re<m;re++){const ne=re/m,I=f*Math.cos(ne*Math.PI/2),Te=_*Math.sin(ne*Math.PI/2)+g;for(let le=0,P=X.length;le<P;le++){const q=Y(X[le],V[le],Te);ce(q.x,q.y,-I)}for(let le=0,P=L.length;le<P;le++){const q=L[le];oe=D[le];for(let ie=0,Q=q.length;ie<Q;ie++){const w=Y(q[ie],oe[ie],Te);ce(w.x,w.y,-I)}}}const Oe=_+g;for(let re=0;re<F;re++){const ne=d?Y(y[re],Le[re],Oe):y[re];x?(T.copy(A.normals[0]).multiplyScalar(ne.x),b.copy(A.binormals[0]).multiplyScalar(ne.y),R.copy(v[0]).add(T).add(b),ce(R.x,R.y,R.z)):ce(ne.x,ne.y,0)}for(let re=1;re<=u;re++)for(let ne=0;ne<F;ne++){const I=d?Y(y[ne],Le[ne],Oe):y[ne];x?(T.copy(A.normals[re]).multiplyScalar(I.x),b.copy(A.binormals[re]).multiplyScalar(I.y),R.copy(v[re]).add(T).add(b),ce(R.x,R.y,R.z)):ce(I.x,I.y,h/u*re)}for(let re=m-1;re>=0;re--){const ne=re/m,I=f*Math.cos(ne*Math.PI/2),Te=_*Math.sin(ne*Math.PI/2)+g;for(let le=0,P=X.length;le<P;le++){const q=Y(X[le],V[le],Te);ce(q.x,q.y,h+I)}for(let le=0,P=L.length;le<P;le++){const q=L[le];oe=D[le];for(let ie=0,Q=q.length;ie<Q;ie++){const w=Y(q[ie],oe[ie],Te);x?ce(w.x,w.y+v[u-1].y,v[u-1].x+I):ce(w.x,w.y,h+I)}}}j(),ae();function j(){const re=i.length/3;if(d){let ne=0,I=F*ne;for(let Te=0;Te<H;Te++){const le=k[Te];Me(le[2]+I,le[1]+I,le[0]+I)}ne=u+m*2,I=F*ne;for(let Te=0;Te<H;Te++){const le=k[Te];Me(le[0]+I,le[1]+I,le[2]+I)}}else{for(let ne=0;ne<H;ne++){const I=k[ne];Me(I[2],I[1],I[0])}for(let ne=0;ne<H;ne++){const I=k[ne];Me(I[0]+F*u,I[1]+F*u,I[2]+F*u)}}n.addGroup(re,i.length/3-re,0)}function ae(){const re=i.length/3;let ne=0;fe(X,ne),ne+=X.length;for(let I=0,Te=L.length;I<Te;I++){const le=L[I];fe(le,ne),ne+=le.length}n.addGroup(re,i.length/3-re,1)}function fe(re,ne){let I=re.length;for(;--I>=0;){const Te=I;let le=I-1;le<0&&(le=re.length-1);for(let P=0,q=u+m*2;P<q;P++){const ie=F*P,Q=F*(P+1),w=ne+Te+ie,E=ne+le+ie,z=ne+le+Q,Z=ne+Te+Q;Ue(w,E,z,Z)}}}function ce(re,ne,I){l.push(re),l.push(ne),l.push(I)}function Me(re,ne,I){Be(re),Be(ne),Be(I);const Te=i.length/3,le=S.generateTopUV(n,i,Te-3,Te-2,Te-1);ze(le[0]),ze(le[1]),ze(le[2])}function Ue(re,ne,I,Te){Be(re),Be(ne),Be(Te),Be(ne),Be(I),Be(Te);const le=i.length/3,P=S.generateSideWallUV(n,i,le-6,le-3,le-2,le-1);ze(P[0]),ze(P[1]),ze(P[3]),ze(P[1]),ze(P[2]),ze(P[3])}function Be(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function ze(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d1(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new lh[i.type]().fromJSON(i)),new uf(n,e.options)}}const f1={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ve(s,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],_=e[i*3+2],g=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-h),new ve(d,1-_),new ve(g,1-p)]:[new ve(a,1-l),new ve(u,1-h),new ve(f,1-_),new ve(m,1-p)]}};function d1(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hf extends Xt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new B,_=new ve;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const S=p+m,v=S,x=S+n+1,A=S+n+2,b=S+1;a.push(v,x,b),a.push(x,A,b)}}this.setIndex(a),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zi extends Xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new B,d=new B,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const S=[],v=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const b=A/t;h.x=-e*Math.cos(i+b*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+b*s)*Math.sin(o+v*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(b+x,1-v),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const v=u[p][S+1],x=u[p][S],A=u[p+1][S],b=u[p+1][S+1];(p!==0||o>0)&&f.push(v,x,b),(p!==n-1||l<Math.PI)&&f.push(x,A,b)}this.setIndex(f),this.setAttribute("position",new Tt(_,3)),this.setAttribute("normal",new Tt(g,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ff extends Xt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new B,h=new B,d=new B;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const g=_/i*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const g=(i+1)*f+_-1,m=(i+1)*(f-1)+_-1,p=(i+1)*(f-1)+_,S=(i+1)*f+_;o.push(g,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class p1 extends Hr{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new ct(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class pt extends Hr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=im,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class df extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Lm extends df{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Zc=new vt,Kd=new B,jd=new B;class Dm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jh,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zd=new vt,ko=new B,Jc=new B;class m1 extends Dm{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(ko),Jc.copy(n.position),Jc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jc),n.updateMatrixWorld(),i.makeTranslation(-ko.x,-ko.y,-ko.z),Zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd)}}class _1 extends df{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new m1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class g1 extends Dm{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fh extends df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new g1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jd(){return performance.now()}const Qd=new vt;class Im{constructor(e,t,n=0,i=1/0){this.ray=new oc(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Zh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,n=[]){return dh(e,this,n,t),n.sort(ep),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)dh(e[i],this,n,t);return n.sort(ep),n}}function ep(r,e){return r.distance-e.distance}function dh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)dh(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vh);function Zi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Um(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},yo={duration:.5,overwrite:!1,delay:0},mf,Sn,Ut,mi=1e8,Pt=1/mi,ph=Math.PI*2,v1=ph/4,x1=0,Nm=Math.sqrt,y1=Math.cos,M1=Math.sin,ln=function(e){return typeof e=="string"},Ht=function(e){return typeof e=="function"},lr=function(e){return typeof e=="number"},_f=function(e){return typeof e>"u"},Vi=function(e){return typeof e=="object"},Vn=function(e){return e!==!1},gf=function(){return typeof window<"u"},cl=function(e){return Ht(e)||ln(e)},Om=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},En=Array.isArray,mh=/(?:-?\.?\d|\.)+/gi,Fm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Qs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Qc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Bm=/[+-]=-?[.\d]+/,zm=/[^,'"\[\]\s]+/gi,S1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ot,Pi,_h,vf,oi={},Xl={},km,Hm=function(e){return(Xl=ys(e,oi))&&qn},xf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ma=function(e,t){return!t&&console.warn(e)},Vm=function(e,t){return e&&(oi[e]=t)&&Xl&&(Xl[e]=t)||oi},Sa=function(){return 0},E1={suppressEvents:!0,isStart:!0,kill:!1},Rl={suppressEvents:!0,kill:!1},b1={suppressEvents:!0},yf={},Pr=[],gh={},Gm,Qn={},eu={},tp=30,Pl=[],Mf="",Sf=function(e){var t=e[0],n,i;if(Vi(t)||Ht(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Pl.length;i--&&!Pl[i].targetTest(t););n=Pl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new d0(e[i],n)))||e.splice(i,1);return e},cs=function(e){return e._gsap||Sf(_i(e))[0]._gsap},Wm=function(e,t,n){return(n=e[t])&&Ht(n)?e[t]():_f(n)&&e.getAttribute&&e.getAttribute(t)||n},Gn=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},an=function(e){return Math.round(e*1e7)/1e7||0},so=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},T1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ql=function(){var e=Pr.length,t=Pr.slice(0),n,i;for(gh={},Pr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Xm=function(e,t,n,i){Pr.length&&!Sn&&ql(),e.render(t,n,Sn&&t<0&&(e._initted||e._startAt)),Pr.length&&!Sn&&ql()},qm=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(zm).length<2?t:ln(e)?e.trim():e},Ym=function(e){return e},xi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},w1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ys=function(e,t){for(var n in t)e[n]=t[n];return e},np=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Vi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Yl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ra=function(e){var t=e.parent||Ot,n=e.keyframes?w1(En(e.keyframes)):xi;if(Vn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},A1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},$m=function(e,t,n,i,s){var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},hc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Fr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},us=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},C1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},vh=function(e,t,n,i){return e._startAt&&(Sn?e._startAt.revert(Rl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},R1=function r(e){return!e||e._ts&&r(e.parent)},ip=function(e){return e._repeat?Mo(e._tTime,e=e.duration()+e._rDelay)*e:0},Mo=function(e,t){var n=Math.floor(e/=t);return e&&n===e?n-1:n},$l=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},fc=function(e){return e._end=an(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},dc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=an(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),fc(e),n._dirty||us(n,e)),e},Km=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=$l(e.rawTime(),t),(!t._dur||Da(0,t.totalDuration(),n)-t._tTime>Pt)&&t.render(n,!0)),us(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Pt}},Ui=function(e,t,n,i){return t.parent&&Fr(t),t._start=an((lr(n)?n:n||e!==Ot?ci(e,n,t):e._time)+t._delay),t._end=an(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),$m(e,t,"_first","_last",e._sort?"_start":0),xh(t)||(e._recent=t),i||Km(e,t),e._ts<0&&dc(e,e._tTime),e},jm=function(e,t){return(oi.ScrollTrigger||xf("scrollTrigger",t))&&oi.ScrollTrigger.create(t,e)},Zm=function(e,t,n,i,s){if(bf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Sn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Gm!==ei.frame)return Pr.push(e),e._lazy=[s,i],1},P1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},xh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},L1=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&P1(e)&&!(!e._initted&&xh(e))||(e._ts<0||e._dp._ts<0)&&!xh(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=Da(0,e._tDur,t),u=Mo(l,a),e._yoyo&&u&1&&(o=1-o),u!==Mo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Sn||i||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&Zm(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Pt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&vh(e,t,n,!0),e._onUpdate&&!n&&ni(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ni(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Fr(e,1),!n&&!Sn&&(ni(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},D1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},So=function(e,t,n,i){var s=e._repeat,o=an(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:an(o*(s+1)+e._rDelay*s):o,a>0&&!i&&dc(e,e._tTime=e._tDur*a),e.parent&&fc(e),n||us(e.parent,e),e},rp=function(e){return e instanceof Dn?us(e):So(e,e._dur)},I1={_start:0,endTime:Sa,totalDuration:Sa},ci=function r(e,t,n){var i=e.labels,s=e._recent||I1,o=e.duration()>=mi?s.endTime(!1):e._dur,a,l,c;return ln(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(En(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},sa=function(e,t,n){var i=lr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Vn(l.vars.inherit)&&l.parent;o.immediateRender=Vn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Kt(t[0],o,t[s+1])},Vr=function(e,t){return e||e===0?t(e):t},Da=function(e,t,n){return n<e?e:n>t?t:n},yn=function(e,t){return!ln(e)||!(t=S1.exec(e))?"":t[1]},U1=function(e,t,n){return Vr(n,function(i){return Da(e,t,i)})},yh=[].slice,Jm=function(e,t){return e&&Vi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Vi(e[0]))&&!e.nodeType&&e!==Pi},N1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return ln(i)&&!t||Jm(i,1)?(s=n).push.apply(s,_i(i)):n.push(i)})||n},_i=function(e,t,n){return Ut&&!t&&Ut.selector?Ut.selector(e):ln(e)&&!n&&(_h||!Eo())?yh.call((t||vf).querySelectorAll(e),0):En(e)?N1(e,n):Jm(e)?yh.call(e,0):e?[e]:[]},Mh=function(e){return e=_i(e)[0]||Ma("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return _i(t,n.querySelectorAll?n:n===e?Ma("Invalid scope")||vf.createElement("div"):e)}},Qm=function(e){return e.sort(function(){return .5-Math.random()})},e0=function(e){if(Ht(e))return e;var t=Vi(e)?e:{each:e},n=hs(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return ln(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,_){var g=(_||t).length,m=o[g],p,S,v,x,A,b,T,R,M;if(!m){if(M=t.grid==="auto"?0:(t.grid||[1,mi])[1],!M){for(T=-mi;T<(T=_[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(m=o[g]=[],p=l?Math.min(M,g)*u-.5:i%M,S=M===mi?0:l?g*h/M-.5:i/M|0,T=0,R=mi,b=0;b<g;b++)v=b%M-p,x=S-(b/M|0),m[b]=A=c?Math.abs(c==="y"?x:v):Nm(v*v+x*x),A>T&&(T=A),A<R&&(R=A);i==="random"&&Qm(m),m.max=T-R,m.min=R,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=yn(t.amount||t.each)||0,n=n&&g<0?u0(n):n}return g=(m[d]-m.min)/m.max||0,an(m.b+(n?n(g):g)*m.v)+m.u}},Sh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=an(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(lr(n)?0:yn(n))}},t0=function(e,t){var n=En(e),i,s;return!n&&Vi(e)&&(i=n=e.radius||mi,e.values?(e=_i(e.values),(s=!lr(e[0]))&&(i*=i)):e=Sh(e.increment)),Vr(t,n?Ht(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=mi,u=0,h=e.length,d,f;h--;)s?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,s||u===o||lr(o)?u:u+yn(o)}:Sh(e))},n0=function(e,t,n,i){return Vr(En(e)?!t:n===!0?!!(n=0):!i,function(){return En(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},O1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},F1=function(e,t){return function(n){return e(parseFloat(n))+(t||yn(n))}},B1=function(e,t,n){return r0(e,t,0,1,n)},i0=function(e,t,n){return Vr(n,function(i){return e[~~t(i)]})},z1=function r(e,t,n){var i=t-e;return En(e)?i0(e,r(0,e.length),t):Vr(n,function(s){return(i+(s-e)%i)%i+e})},k1=function r(e,t,n){var i=t-e,s=i*2;return En(e)?i0(e,r(0,e.length-1),t):Vr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},Ea=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?zm:mh),n+=e.substr(t,i-t)+n0(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},r0=function(e,t,n,i,s){var o=t-e,a=i-n;return Vr(s,function(l){return n+((l-e)/o*a||0)})},H1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=ln(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(En(e)&&!En(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(_){_*=h;var g=Math.min(d,~~_);return u[g](_-g)},n=t}else i||(e=ys(En(e)?[]:{},e));if(!u){for(l in t)Ef.call(a,e,l,"get",t[l]);s=function(_){return Af(_,a)||(o?e.p:e)}}}return Vr(n,s)},sp=function(e,t,n){var i=e.labels,s=mi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ni=function(e,t,n){var i=e.vars,s=i[t],o=Ut,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Pr.length&&ql(),a&&(Ut=a),u=l?s.apply(c,l):s.call(c),Ut=o,u},$o=function(e){return Fr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Sn),e.progress()<1&&ni(e,"onInterrupt"),e},eo,s0=[],o0=function(e){if(e)if(e=!e.name&&e.default||e,gf()||e.headless){var t=e.name,n=Ht(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Sa,render:Af,add:Ef,kill:iE,modifier:nE,rawVars:0},o={targetTest:0,get:0,getSetter:wf,aliases:{},register:0};if(Eo(),e!==i){if(Qn[t])return;xi(i,xi(Yl(e,s),o)),ys(i.prototype,ys(s,Yl(e,o))),Qn[i.prop=t]=i,e.targetTest&&(Pl.push(i),yf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Vm(t,i),e.register&&e.register(qn,i,Wn)}else s0.push(e)},Ct=255,Ko={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},tu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ct+.5|0},a0=function(e,t,n){var i=e?lr(e)?[e>>16,e>>8&Ct,e&Ct]:0:Ko.black,s,o,a,l,c,u,h,d,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ko[e])i=Ko[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ct,i&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(mh),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=tu(l+1/3,s,o),i[1]=tu(l,s,o),i[2]=tu(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Fm),n&&i.length<4&&(i[3]=1),i}else i=e.match(mh)||Ko.transparent;i=i.map(Number)}return t&&!_&&(s=i[0]/Ct,o=i[1]/Ct,a=i[2]/Ct,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},l0=function(e){var t=[],n=[],i=-1;return e.split(Lr).forEach(function(s){var o=s.match(Qs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},op=function(e,t,n){var i="",s=(e+i).match(Lr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=a0(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=l0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Lr,"1").split(Qs),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Lr),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},Lr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ko)r+="|"+e+"\\b";return new RegExp(r+")","gi")}(),V1=/hsl[a]?\(/,c0=function(e){var t=e.join(" "),n;if(Lr.lastIndex=0,Lr.test(t))return n=V1.test(t),e[1]=op(e[1],n),e[0]=op(e[0],n,l0(e[1])),!0},ba,ei=function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,_=function g(m){var p=r()-i,S=m===!0,v,x,A,b;if((p>e||p<0)&&(n+=p-t),i+=p,A=i-n,v=A-o,(v>0||S)&&(b=++h.frame,d=A-h.time*1e3,h.time=A=A/1e3,o+=v+(v>=s?4:s-v),x=1),S||(l=c(g)),x)for(f=0;f<a.length;f++)a[f](A,d,b,m)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){km&&(!_h&&gf()&&(Pi=_h=window,vf=Pi.document||{},oi.gsap=qn,(Pi.gsapVersions||(Pi.gsapVersions=[])).push(qn.version),Hm(Xl||Pi.GreenSockGlobals||!Pi.gsap&&Pi||{}),s0.forEach(o0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},ba=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ba=0,c=Sa},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,p,S){var v=p?function(x,A,b,T){m(x,A,b,T),h.remove(v)}:m;return h.remove(m),a[S?"unshift":"push"](v),Eo(),v},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},h}(),Eo=function(){return!ba&&ei.wake()},ft={},G1=/^[\d.\-M][\d.\-,\s]/,W1=/["']/g,X1=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(W1,"").trim():+c,i=l.substr(a+1).trim();return t},q1=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Y1=function(e){var t=(e+"").split("("),n=ft[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[X1(t[1])]:q1(e).split(",").map(qm)):ft._CE&&G1.test(e)?ft._CE("",e):n},u0=function(e){return function(t){return 1-e(1-t)}},h0=function r(e,t){for(var n=e._first,i;n;)n instanceof Dn?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},hs=function(e,t){return e&&(Ht(e)?e:ft[e]||Y1(e))||t},As=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Gn(e,function(a){ft[a]=oi[a]=s,ft[o=a.toLowerCase()]=n;for(var l in s)ft[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ft[a+"."+l]=s[l]}),s},f0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},nu=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/ph*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*M1((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:f0(a);return s=ph/s,l.config=function(c,u){return r(e,c,u)},l},iu=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:f0(n);return i.config=function(s){return r(e,s)},i};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;As(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ft.Linear.easeNone=ft.none=ft.Linear.easeIn;As("Elastic",nu("in"),nu("out"),nu());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};As("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);As("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});As("Circ",function(r){return-(Nm(1-r*r)-1)});As("Sine",function(r){return r===1?1:-y1(r*v1)+1});As("Back",iu("in"),iu("out"),iu());ft.SteppedEase=ft.steps=oi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Pt;return function(a){return((i*Da(0,o,a)|0)+s)*n}}};yo.ease=ft["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Mf+=r+","+r+"Params,"});var d0=function(e,t){this.id=x1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Wm,this.set=t?t.getSetter:wf},Ta=function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,So(this,+t.duration,1,1),this.data=t.data,Ut&&(this._ctx=Ut,Ut.data.push(this)),ba||ei.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,So(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Eo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(dc(this,n),!s._dp||s.parent||Km(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ui(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Xm(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ip(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ip(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Mo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?$l(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Pt?0:this._rts,this.totalTime(Da(-Math.abs(this._delay),this._tDur,s),i!==!1),fc(this),C1(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Eo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Pt&&(this._tTime-=Pt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ui(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Vn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$l(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=b1);var i=Sn;return Sn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Sn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,rp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,rp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(ci(this,n),Vn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Vn(i))},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Pt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=Ht(n)?n:Ym,a=function(){var c=i.then;i.then=null,Ht(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){$o(this)},r}();xi(Ta.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var Dn=function(r){Um(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Vn(n.sortChildren),Ot&&Ui(n.parent||Ot,Zi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&jm(Zi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return sa(0,arguments,this),this},t.from=function(i,s,o){return sa(1,arguments,this),this},t.fromTo=function(i,s,o,a){return sa(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,ra(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Kt(i,s,ci(this,o),1),this},t.call=function(i,s,o){return Ui(this,Kt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Kt(i,o,ci(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,ra(o).immediateRender=Vn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,ra(a).immediateRender=Vn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:an(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,m,p,S,v,x,A,b,T;if(this!==Ot&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,v=this._ts,p=!v,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=an(u%m),u===l?(g=this._repeat,d=c):(g=~~(u/m),g&&g===u/m&&(d=c,g--),d>c&&(d=c)),A=Mo(this._tTime,m),!a&&this._tTime&&A!==g&&this._tTime-A*m-this._dur<=0&&(A=g),b&&g&1&&(d=c-d,T=1),g!==A&&!this._lock){var R=b&&A&1,M=R===(b&&g&1);if(g<A&&(R=!R),a=R?0:u%c?c:u,this._lock=1,this.render(a||(T?0:an(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ni(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=R?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;h0(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=D1(this,an(a),an(d)),S&&(u-=d-(d=S._start))),this._tTime=u,this._time=d,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!g&&(ni(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){S=0,_&&(u+=this._zTime=-Pt);break}}f=_}else{f=this._last;for(var y=i<0?i:d;f;){if(_=f._prev,(f._act||y<=f._end)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(y-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(y-f._start)*f._ts,s,o||Sn&&(f._initted||f._startAt)),d!==this._time||!this._ts&&!p){S=0,_&&(u+=this._zTime=y?-Pt:Pt);break}}f=_}}if(S&&!s&&(this.pause(),S.render(d>=a?0:-Pt)._zTime=d>=a?1:-1,this._ts))return this._start=x,fc(this),this.render(i,s,o);this._onUpdate&&!s&&ni(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(ni(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(lr(s)||(s=ci(this,s,i)),!(i instanceof Ta)){if(En(i))return i.forEach(function(a){return o.add(a,s)}),this;if(ln(i))return this.addLabel(i,s);if(Ht(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Ui(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-mi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Kt?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return ln(i)?this.removeLabel(i):Ht(i)?this.killTweensOf(i):(hc(this,i),i===this._recent&&(this._recent=this._last),us(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=an(ei.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=ci(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Kt.delayedCall(0,s||Sa,o);return a.data="isPause",this._hasPause=1,Ui(this,a,ci(this,i))},t.removePause=function(i){var s=this._first;for(i=ci(this,i);s;)s._start===i&&s.data==="isPause"&&Fr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Er!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=_i(i),l=this._first,c=lr(s),u;l;)l instanceof Kt?T1(l._targets,a)&&(c?(!Er||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=ci(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=Kt.to(o,xi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Pt,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&So(_,m,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,h||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,xi({startAt:{time:ci(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),sp(this,ci(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),sp(this,ci(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return us(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),us(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=mi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ui(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;So(o,o===Ot&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Ot._ts&&(Xm(Ot,$l(i,Ot)),Gm=ei.frame),ei.frame>=tp){tp+=si.autoSleep||120;var s=Ot._first;if((!s||!s._ts)&&si.autoSleep&&ei._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ei.sleep()}}},e}(Ta);xi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});var $1=function(e,t,n,i,s,o,a){var l=new Wn(this._pt,e,t,0,1,x0,null,s),c=0,u=0,h,d,f,_,g,m,p,S;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Ea(i)),o&&(S=[n,i],o(S,e,t),n=S[0],i=S[1]),d=n.match(Qc)||[];h=Qc.exec(i);)_=h[0],g=i.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?so(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=Qc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Bm.test(i)||p)&&(l.e=0),this._pt=l,l},Ef=function(e,t,n,i,s,o,a,l,c,u){Ht(i)&&(i=i(s||0,e,o));var h=e[t],d=n!=="get"?n:Ht(h)?c?e[t.indexOf("set")||!Ht(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Ht(h)?c?Q1:g0:Tf,_;if(ln(i)&&(~i.indexOf("random(")&&(i=Ea(i)),i.charAt(1)==="="&&(_=so(d,i)+(yn(d)||0),(_||_===0)&&(i=_))),!u||d!==i||Eh)return!isNaN(d*i)&&i!==""?(_=new Wn(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?tE:v0,0,f),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&xf(t,i),$1.call(this,e,t,d,i,f,l||si.stringFilter,c))},K1=function(e,t,n,i,s){if(Ht(e)&&(e=oa(e,s,t,n,i)),!Vi(e)||e.style&&e.nodeType||En(e)||Om(e))return ln(e)?oa(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=oa(e[a],s,t,n,i);return o},p0=function(e,t,n,i,s,o){var a,l,c,u;if(Qn[e]&&(a=new Qn[e]).init(s,a.rawVars?t[e]:K1(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Wn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==eo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Er,Eh,bf=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,S=p&&p.data==="nested"?p.vars.targets:m,v=e._overwrite==="auto"&&!mf,x=e.timeline,A,b,T,R,M,y,L,N,k,X,Y,F,H;if(x&&(!d||!s)&&(s="none"),e._ease=hs(s,yo.ease),e._yEase=h?u0(hs(h===!0?s:h,yo.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(N=m[0]?cs(m[0]).harness:0,F=N&&i[N.prop],A=Yl(i,yf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&_?Rl:E1),g._lazy=0),o){if(Fr(e._startAt=Kt.set(m,xi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&Vn(l),startAt:null,delay:0,onUpdate:c&&function(){return ni(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Sn||!a&&!f)&&e._startAt.revert(Rl),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),T=xi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Vn(l),immediateRender:a,stagger:0,parent:p},A),F&&(T[N.prop]=F),Fr(e._startAt=Kt.set(m,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Sn?e._startAt.revert(Rl):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Vn(l)||l&&!_,b=0;b<m.length;b++){if(M=m[b],L=M._gsap||Sf(m)[b]._gsap,e._ptLookup[b]=X={},gh[L.id]&&Pr.length&&ql(),Y=S===m?b:S.indexOf(M),N&&(k=new N).init(M,F||A,e,Y,S)!==!1&&(e._pt=R=new Wn(e._pt,M,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(U){X[U]=R}),k.priority&&(y=1)),!N||F)for(T in A)Qn[T]&&(k=p0(T,A,e,Y,M,S))?k.priority&&(y=1):X[T]=R=Ef.call(e,M,T,"get",A[T],Y,S,0,i.stringFilter);e._op&&e._op[b]&&e.kill(M,e._op[b]),v&&e._pt&&(Er=e,Ot.killTweensOf(M,X,e.globalTime(t)),H=!e.parent,Er=0),e._pt&&l&&(gh[L.id]=1)}y&&y0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!H,d&&t<=0&&x.render(mi,!0,!0)},j1=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Eh=1,e.vars[t]="+=0",bf(e,a),Eh=0,l?Ma(t+" not eligible for reset"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Gt(n)+yn(h.e)),h.b&&(h.b=u.s+yn(h.b))},Z1=function(e,t){var n=e[0]?cs(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=ys({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},J1=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(En(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},oa=function(e,t,n,i,s){return Ht(e)?e.call(t,n,i,s):ln(e)&&~e.indexOf("random(")?Ea(e):e},m0=Mf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",_0={};Gn(m0+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return _0[r]=1});var Kt=function(r){Um(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ra(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,S=i.parent||Ot,v=(En(n)||Om(n)?lr(n[0]):"length"in i)?[n]:_i(n),x,A,b,T,R,M,y,L;if(a._targets=v.length?Sf(v):Ma("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||cl(c)||cl(u)){if(i=a.vars,x=a.timeline=new Dn({data:"nested",defaults:g||{},targets:S&&S.data==="nested"?S.vars.targets:v}),x.kill(),x.parent=x._dp=Zi(a),x._start=0,d||cl(c)||cl(u)){if(T=v.length,y=d&&e0(d),Vi(d))for(R in d)~m0.indexOf(R)&&(L||(L={}),L[R]=d[R]);for(A=0;A<T;A++)b=Yl(i,_0),b.stagger=0,p&&(b.yoyoEase=p),L&&ys(b,L),M=v[A],b.duration=+oa(c,Zi(a),A,M,v),b.delay=(+oa(u,Zi(a),A,M,v)||0)-a._delay,!d&&T===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),x.to(M,b,y?y(A,M,v):0),x._ease=ft.none;x.duration()?c=u=0:a.timeline=0}else if(_){ra(xi(x.vars.defaults,{ease:"none"})),x._ease=hs(_.ease||i.ease||"none");var N=0,k,X,Y;if(En(_))_.forEach(function(F){return x.to(v,F,">")}),x.duration();else{b={};for(R in _)R==="ease"||R==="easeEach"||J1(R,_[R],b,_.easeEach);for(R in b)for(k=b[R].sort(function(F,H){return F.t-H.t}),N=0,A=0;A<k.length;A++)X=k[A],Y={ease:X.e,duration:(X.t-(A?k[A-1].t:0))/100*c},Y[R]=X.v,x.to(v,Y,N),N+=Y.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!mf&&(Er=Zi(a),Ot.killTweensOf(v),Er=0),Ui(S,Zi(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===an(S._time)&&Vn(h)&&R1(Zi(a))&&S.data!=="nested")&&(a._tTime=-Pt,a.render(Math.max(0,-u)||0)),m&&jm(Zi(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Pt&&!u?l:i<Pt?0:i,d,f,_,g,m,p,S,v,x;if(!c)L1(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=h,v=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=an(h%g),h===l?(_=this._repeat,d=c):(_=~~(h/g),_&&_===an(h/g)&&(d=c,_--),d>c&&(d=c)),p=this._yoyo&&_&1,p&&(x=this._yEase,d=c-d),m=Mo(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=h,this;_!==m&&(v&&this._yEase&&h0(v,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(an(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(Zm(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=S=(x||this._ease)(d/c),this._from&&(this.ratio=S=1-S),d&&!a&&!s&&!_&&(ni(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(S,f.d),f=f._next;v&&v.render(i<0?i:v._dur*v._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&vh(this,i,s,o),ni(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&ni(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&vh(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Fr(this,1),!s&&!(u&&!a)&&(h||a||p)&&(ni(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){ba||ei.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||bf(this,c),u=this._ease(c/this._dur),j1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(dc(this,0),this.parent||$m(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?$o(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Er&&Er.vars.overwrite!==!0)._first||$o(this),this.parent&&o!==this.timeline.totalDuration()&&So(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?_i(i):a,c=this._ptLookup,u=this._pt,h,d,f,_,g,m,p;if((!s||s==="all")&&A1(a,l))return s==="all"&&(this._pt=0),$o(this);for(h=this._op=this._op||[],s!=="all"&&(ln(s)&&(g={},Gn(s,function(S){return g[S]=1}),s=g),s=Z1(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(h[p]=s,_=d,f={}):(f=h[p]=h[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&hc(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&$o(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return sa(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return sa(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Ot.killTweensOf(i,s,o)},e}(Ta);xi(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(r){Kt[r]=function(){var e=new Dn,t=yh.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Tf=function(e,t,n){return e[t]=n},g0=function(e,t,n){return e[t](n)},Q1=function(e,t,n,i){return e[t](i.fp,n)},eE=function(e,t,n){return e.setAttribute(t,n)},wf=function(e,t){return Ht(e[t])?g0:_f(e[t])&&e.setAttribute?eE:Tf},v0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},tE=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},x0=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Af=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},nE=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},iE=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?hc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},rE=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},y0=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Wn=function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||v0,this.d=l||this,this.set=c||Tf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=rE,this.m=n,this.mt=s,this.tween=i},r}();Gn(Mf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return yf[r]=1});oi.TweenMax=oi.TweenLite=Kt;oi.TimelineLite=oi.TimelineMax=Dn;Ot=new Dn({sortChildren:!1,defaults:yo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=c0;var fs=[],Ll={},sE=[],ap=0,oE=0,ru=function(e){return(Ll[e]||sE).map(function(t){return t()})},bh=function(){var e=Date.now(),t=[];e-ap>2&&(ru("matchMediaInit"),fs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Pi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),ru("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ap=e,ru("matchMedia"))},M0=function(){function r(t,n){this.selector=n&&Mh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=oE++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Ht(n)&&(s=i,i=n,n=Ht);var o=this,a=function(){var c=Ut,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Mh(s)),Ut=o,h=i.apply(o,arguments),Ht(h)&&o._r.push(h),Ut=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Ht?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ut;Ut=null,n(this),Ut=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=fs.length;o--;)fs[o].id===this.id&&fs.splice(o,1)},e.revert=function(n){this.kill(n||{})},r}(),aE=function(){function r(t){this.contexts=[],this.scope=t,Ut&&Ut.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Vi(n)||(n={matches:n});var o=new M0(0,s||this.scope),a=o.conditions={},l,c,u;Ut&&!o.selector&&(o.selector=Ut.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Pi.matchMedia(n[c]),l&&(fs.indexOf(o)<0&&fs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(bh):l.addEventListener("change",bh)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Kl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return o0(i)})},timeline:function(e){return new Dn(e)},getTweensOf:function(e,t){return Ot.getTweensOf(e,t)},getProperty:function(e,t,n,i){ln(e)&&(e=_i(e)[0]);var s=cs(e||{}).get,o=n?Ym:qm;return n==="native"&&(n=""),e&&(t?o((Qn[t]&&Qn[t].get||s)(e,t,n,i)):function(a,l,c){return o((Qn[a]&&Qn[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=_i(e),e.length>1){var i=e.map(function(u){return qn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=Qn[t],a=cs(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;eo._pt=0,h.init(e,n?u+n:u,eo,0,[e]),h.render(1,h),eo._pt&&Af(1,eo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=qn.to(e,ys((i={},i[t]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Ot.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=hs(e.ease,yo.ease)),np(yo,e||{})},config:function(e){return np(si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Qn[a]&&!oi[a]&&Ma(t+" effect requires "+a+" plugin.")}),eu[t]=function(a,l,c){return n(_i(a),xi(l||{},s),c)},o&&(Dn.prototype[t]=function(a,l,c){return this.add(eu[t](a,Vi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ft[e]=hs(t)},parseEase:function(e,t){return arguments.length?hs(e,t):ft},getById:function(e){return Ot.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Dn(e),i,s;for(n.smoothChildTiming=Vn(e.smoothChildTiming),Ot.remove(n),n._dp=0,n._time=n._tTime=Ot._time,i=Ot._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Ui(n,i,i._start-i._delay),i=s;return Ui(Ot,n,0),n},context:function(e,t){return e?new M0(e,t):Ut},matchMedia:function(e){return new aE(e)},matchMediaRefresh:function(){return fs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||bh()},addEventListener:function(e,t){var n=Ll[e]||(Ll[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ll[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:z1,wrapYoyo:k1,distribute:e0,random:n0,snap:t0,normalize:B1,getUnit:yn,clamp:U1,splitColor:a0,toArray:_i,selector:Mh,mapRange:r0,pipe:O1,unitize:F1,interpolate:H1,shuffle:Qm},install:Hm,effects:eu,ticker:ei,updateRoot:Dn.updateRoot,plugins:Qn,globalTimeline:Ot,core:{PropTween:Wn,globals:Vm,Tween:Kt,Timeline:Dn,Animation:Ta,getCache:cs,_removeLinkedListItem:hc,reverting:function(){return Sn},context:function(e){return e&&Ut&&(Ut.data.push(e),e._ctx=Ut),Ut},suppressOverwrites:function(e){return mf=e}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Kl[r]=Kt[r]});ei.add(Dn.updateRoot);eo=Kl.to({},{duration:0});var lE=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},cE=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=lE(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},su=function(e,t){return{name:e,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(ln(s)&&(l={},Gn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}cE(a,s)}}}},qn=Kl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Sn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},su("roundProps",Sh),su("modifiers"),su("snap",t0))||Kl;Kt.version=Dn.version=qn.version="3.12.5";km=1;gf()&&Eo();ft.Power0;ft.Power1;ft.Power2;ft.Power3;ft.Power4;ft.Linear;ft.Quad;ft.Cubic;ft.Quart;ft.Quint;ft.Strong;ft.Elastic;ft.Back;ft.SteppedEase;ft.Bounce;ft.Sine;ft.Expo;ft.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var lp,br,oo,Cf,ss,cp,Rf,uE=function(){return typeof window<"u"},cr={},Jr=180/Math.PI,ao=Math.PI/180,Ws=Math.atan2,up=1e8,Pf=/([A-Z])/g,hE=/(left|right|width|margin|padding|x)/i,fE=/[\s,\(]\S/,Fi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Th=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},dE=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pE=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},mE=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},S0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},E0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},_E=function(e,t,n){return e.style[t]=n},gE=function(e,t,n){return e.style.setProperty(t,n)},vE=function(e,t,n){return e._gsap[t]=n},xE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},yE=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},ME=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Bt="transform",Xn=Bt+"Origin",SE=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in cr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Fi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Ji(i,a)}):this.tfm[e]=o.x?o[e]:Ji(i,e),e===Xn&&(this.tfm.zOrigin=o.zOrigin);else return Fi.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Bt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Xn,t,"")),e=Bt}(s||t)&&this.props.push(e,t,s[e])},b0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},EE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Pf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Rf(),(!s||!s.isStart)&&!n[Bt]&&(b0(n),i.zOrigin&&n[Xn]&&(n[Xn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},T0=function(e,t){var n={target:e,props:[],revert:EE,save:SE};return e._gsap||qn.core.getCache(e),t&&t.split(",").forEach(function(i){return n.save(i)}),n},w0,wh=function(e,t){var n=br.createElementNS?br.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):br.createElement(e);return n&&n.style?n:br.createElement(e)},ki=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Pf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,bo(t)||t,1)||""},hp="O,Moz,ms,Ms,Webkit".split(","),bo=function(e,t,n){var i=t||ss,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(hp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?hp[o]:"")+e},Ah=function(){uE()&&window.document&&(lp=window,br=lp.document,oo=br.documentElement,ss=wh("div")||{style:{}},wh("div"),Bt=bo(Bt),Xn=Bt+"Origin",ss.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",w0=!!bo("perspective"),Rf=qn.core.reverting,Cf=1)},ou=function r(e){var t=wh("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(oo.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),oo.removeChild(t),this.style.cssText=s,o},fp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},A0=function(e){var t;try{t=e.getBBox()}catch{t=ou.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===ou||(t=ou.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+fp(e,["x","cx","x1"])||0,y:+fp(e,["y","cy","y1"])||0,width:0,height:0}:t},C0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&A0(e))},Ms=function(e,t){if(t){var n=e.style,i;t in cr&&t!==Xn&&(t=Bt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Pf,"-$1").toLowerCase())):n.removeAttribute(t)}},Tr=function(e,t,n,i,s,o){var a=new Wn(e._pt,t,n,0,1,o?E0:S0);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},dp={deg:1,rad:1,turn:1},bE={grid:1,flex:1},Br=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=ss.style,l=hE.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",_,g,m,p;if(i===o||!s||dp[i]||dp[o])return s;if(o!=="px"&&!d&&(s=r(e,t,n,"px")),p=e.getCTM&&C0(e),(f||o==="%")&&(cr[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],Gt(f?s/_*h:s/100*_);if(a[l?"width":"height"]=h+(d?o:i),g=~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===br||!g.appendChild)&&(g=br.body),m=g._gsap,m&&f&&m.width&&l&&m.time===ei.time&&!m.uncache)return Gt(s/m.width*h);if(f&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=h+i,_=e[u],S?e.style[t]=S:Ms(e,t)}else(f||o==="%")&&!bE[ki(g,"display")]&&(a.position=ki(e,"position")),g===e&&(a.position="static"),g.appendChild(ss),_=ss[u],g.removeChild(ss),a.position="absolute";return l&&f&&(m=cs(g),m.time=ei.time,m.width=g[u]),Gt(d?_*s/h:_&&s?h/_*s:0)},Ji=function(e,t,n,i){var s;return Cf||Ah(),t in Fi&&t!=="transform"&&(t=Fi[t],~t.indexOf(",")&&(t=t.split(",")[0])),cr[t]&&t!=="transform"?(s=Aa(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Zl(ki(e,Xn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=jl[t]&&jl[t](e,t,n)||ki(e,t)||Wm(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Br(e,t,s,n)+n:s},TE=function(e,t,n,i){if(!n||n==="none"){var s=bo(t,e,1),o=s&&ki(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=ki(e,"borderTopColor"))}var a=new Wn(this._pt,e.style,t,0,1,x0),l=0,c=0,u,h,d,f,_,g,m,p,S,v,x,A;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=e.style[t],e.style[t]=i,i=ki(e,t)||i,g?e.style[t]=g:Ms(e,t)),u=[n,i],c0(u),n=u[0],i=u[1],d=n.match(Qs)||[],A=i.match(Qs)||[],A.length){for(;h=Qs.exec(i);)m=h[0],S=i.substring(l,h.index),_?_=(_+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),m.charAt(1)==="="&&(m=so(f,m)+x),p=parseFloat(m),v=m.substr((p+"").length),l=Qs.lastIndex-v.length,v||(v=v||si.units[t]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(f=Br(e,t,g,v)||0),a._pt={_next:a._pt,p:S||c===1?S:",",s:f,c:p-f,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?E0:S0;return Bm.test(i)&&(a.e=0),this._pt=a,a},pp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},wE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=pp[n]||n,t[1]=pp[i]||i,t.join(" ")},AE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],cr[a]&&(l=1,a=a==="transformOrigin"?Xn:Bt),Ms(n,a);l&&(Ms(n,Bt),o&&(o.svg&&n.removeAttribute("transform"),Aa(n,1),o.uncache=1,b0(i)))}},jl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Wn(e._pt,t,n,0,0,AE);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},wa=[1,0,0,1,0,0],R0={},P0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},mp=function(e){var t=ki(e,Bt);return P0(t)?wa:t.substr(7).match(Fm).map(Gt)},Lf=function(e,t){var n=e._gsap||cs(e),i=e.style,s=mp(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?wa:s):(s===wa&&!e.offsetParent&&e!==oo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,oo.appendChild(e)),s=mp(e),l?i.display=l:Ms(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):oo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Ch=function(e,t,n,i,s,o){var a=e._gsap,l=s||Lf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],S=l[5],v=t.split(" "),x=parseFloat(v[0])||0,A=parseFloat(v[1])||0,b,T,R,M;n?l!==wa&&(T=f*m-_*g)&&(R=x*(m/T)+A*(-g/T)+(g*S-m*p)/T,M=x*(-_/T)+A*(f/T)-(f*S-_*p)/T,x=R,A=M):(b=A0(e),x=b.x+(~v[0].indexOf("%")?x/100*b.width:x),A=b.y+(~(v[1]||v[0]).indexOf("%")?A/100*b.height:A)),i||i!==!1&&a.smooth?(p=x-c,S=A-u,a.xOffset=h+(p*f+S*g)-p,a.yOffset=d+(p*_+S*m)-S):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=A,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Xn]="0px 0px",o&&(Tr(o,a,"xOrigin",c,x),Tr(o,a,"yOrigin",u,A),Tr(o,a,"xOffset",h,a.xOffset),Tr(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+A)},Aa=function(e,t){var n=e._gsap||new d0(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=ki(e,Xn)||"0",u,h,d,f,_,g,m,p,S,v,x,A,b,T,R,M,y,L,N,k,X,Y,F,H,U,V,D,oe,Le,Oe,j,ae;return u=h=d=g=m=p=S=v=x=0,f=_=1,n.svg=!!(e.getCTM&&C0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Bt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Bt]!=="none"?l[Bt]:"")),i.scale=i.rotate=i.translate="none"),T=Lf(e,n.svg),n.svg&&(n.uncache?(U=e.getBBox(),c=n.xOrigin-U.x+"px "+(n.yOrigin-U.y)+"px",H=""):H=!t&&e.getAttribute("data-svg-origin"),Ch(e,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,T)),A=n.xOrigin||0,b=n.yOrigin||0,T!==wa&&(L=T[0],N=T[1],k=T[2],X=T[3],u=Y=T[4],h=F=T[5],T.length===6?(f=Math.sqrt(L*L+N*N),_=Math.sqrt(X*X+k*k),g=L||N?Ws(N,L)*Jr:0,S=k||X?Ws(k,X)*Jr+g:0,S&&(_*=Math.abs(Math.cos(S*ao))),n.svg&&(u-=A-(A*L+b*k),h-=b-(A*N+b*X))):(ae=T[6],Oe=T[7],D=T[8],oe=T[9],Le=T[10],j=T[11],u=T[12],h=T[13],d=T[14],R=Ws(ae,Le),m=R*Jr,R&&(M=Math.cos(-R),y=Math.sin(-R),H=Y*M+D*y,U=F*M+oe*y,V=ae*M+Le*y,D=Y*-y+D*M,oe=F*-y+oe*M,Le=ae*-y+Le*M,j=Oe*-y+j*M,Y=H,F=U,ae=V),R=Ws(-k,Le),p=R*Jr,R&&(M=Math.cos(-R),y=Math.sin(-R),H=L*M-D*y,U=N*M-oe*y,V=k*M-Le*y,j=X*y+j*M,L=H,N=U,k=V),R=Ws(N,L),g=R*Jr,R&&(M=Math.cos(R),y=Math.sin(R),H=L*M+N*y,U=Y*M+F*y,N=N*M-L*y,F=F*M-Y*y,L=H,Y=U),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Gt(Math.sqrt(L*L+N*N+k*k)),_=Gt(Math.sqrt(F*F+ae*ae)),R=Ws(Y,F),S=Math.abs(R)>2e-4?R*Jr:0,x=j?1/(j<0?-j:j):0),n.svg&&(H=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!P0(ki(e,Bt)),H&&e.setAttribute("transform",H))),Math.abs(S)>90&&Math.abs(S)<270&&(s?(f*=-1,S+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,S+=S<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Gt(f),n.scaleY=Gt(_),n.rotation=Gt(g)+a,n.rotationX=Gt(m)+a,n.rotationY=Gt(p)+a,n.skewX=S+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Xn]=Zl(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?RE:w0?L0:CE,n.uncache=0,n},Zl=function(e){return(e=e.split(" "))[0]+" "+e[1]},au=function(e,t,n){var i=yn(t);return Gt(parseFloat(t)+parseFloat(Br(e,"x",n+"px",i)))+i},CE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,L0(e,t)},Kr="0deg",Ho="0px",jr=") ",L0=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,S=n.target,v=n.zOrigin,x="",A=p==="auto"&&e&&e!==1||p===!0;if(v&&(h!==Kr||u!==Kr)){var b=parseFloat(u)*ao,T=Math.sin(b),R=Math.cos(b),M;b=parseFloat(h)*ao,M=Math.cos(b),o=au(S,o,T*M*-v),a=au(S,a,-Math.sin(b)*-v),l=au(S,l,R*M*-v+v)}m!==Ho&&(x+="perspective("+m+jr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(A||o!==Ho||a!==Ho||l!==Ho)&&(x+=l!==Ho||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+jr),c!==Kr&&(x+="rotate("+c+jr),u!==Kr&&(x+="rotateY("+u+jr),h!==Kr&&(x+="rotateX("+h+jr),(d!==Kr||f!==Kr)&&(x+="skew("+d+", "+f+jr),(_!==1||g!==1)&&(x+="scale("+_+", "+g+jr),S.style[Bt]=x||"translate(0, 0)"},RE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,S=n.forceCSS,v=parseFloat(o),x=parseFloat(a),A,b,T,R,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ao,c*=ao,A=Math.cos(l)*h,b=Math.sin(l)*h,T=Math.sin(l-c)*-d,R=Math.cos(l-c)*d,c&&(u*=ao,M=Math.tan(c-u),M=Math.sqrt(1+M*M),T*=M,R*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),A*=M,b*=M)),A=Gt(A),b=Gt(b),T=Gt(T),R=Gt(R)):(A=h,R=d,b=T=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=Br(f,"x",o,"px"),x=Br(f,"y",a,"px")),(_||g||m||p)&&(v=Gt(v+_-(_*A+g*T)+m),x=Gt(x+g-(_*b+g*R)+p)),(i||s)&&(M=f.getBBox(),v=Gt(v+i/100*M.width),x=Gt(x+s/100*M.height)),M="matrix("+A+","+b+","+T+","+R+","+v+","+x+")",f.setAttribute("transform",M),S&&(f.style[Bt]=M)},PE=function(e,t,n,i,s){var o=360,a=ln(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Jr:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*up)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*up)%o-~~(c/o)*o)),e._pt=d=new Wn(e._pt,t,n,i,c,dE),d.e=u,d.u="deg",e._props.push(n),d},_p=function(e,t){for(var n in t)e[n]=t[n];return e},LE=function(e,t,n){var i=_p({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Bt]=t,a=Aa(n,1),Ms(n,Bt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Bt],o[Bt]=t,a=Aa(n,1),o[Bt]=c);for(l in cr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=yn(c),_=yn(u),h=f!==_?Br(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new Wn(e._pt,a,l,h,d-h,Th),e._pt.u=_||0,e._props.push(l));_p(a,i)};Gn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});jl[e>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(_){return Ji(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});var D0={name:"css",register:Ah,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,_,g,m,p,S,v,x,A,b,T,R;Cf||Ah(),this.styles=this.styles||T0(e),R=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(Qn[g]&&p0(g,t,n,i,e,s)))){if(f=typeof u,_=jl[g],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Ea(u)),_)_(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Lr.lastIndex=0,Lr.test(c)||(m=yn(c),p=yn(u)),p?m!==p&&(c=Br(e,g,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),R.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,s):l[g],ln(c)&&~c.indexOf("random(")&&(c=Ea(c)),yn(c+"")||c==="auto"||(c+=si.units[g]||yn(Ji(e,g))||""),(c+"").charAt(1)==="="&&(c=Ji(e,g))):c=Ji(e,g),d=parseFloat(c),S=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),h=parseFloat(u),g in Fi&&(g==="autoAlpha"&&(d===1&&Ji(e,"visibility")==="hidden"&&h&&(d=0),R.push("visibility",0,a.visibility),Tr(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Fi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),v=g in cr,v){if(this.styles.save(g),x||(A=e._gsap,A.renderTransform&&!t.parseTransform||Aa(e,t.parseTransform),b=t.smoothOrigin!==!1&&A.smooth,x=this._pt=new Wn(this._pt,a,Bt,0,1,A.renderTransform,A,0,-1),x.dep=1),g==="scale")this._pt=new Wn(this._pt,A,"scaleY",A.scaleY,(S?so(A.scaleY,S+h):h)-A.scaleY||0,Th),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(Xn,0,a[Xn]),u=wE(u),A.svg?Ch(e,u,0,b,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==A.zOrigin&&Tr(this,A,"zOrigin",A.zOrigin,p),Tr(this,a,g,Zl(c),Zl(u)));continue}else if(g==="svgOrigin"){Ch(e,u,1,b,0,this);continue}else if(g in R0){PE(this,A,g,d,S?so(d,S+u):u);continue}else if(g==="smoothOrigin"){Tr(this,A,"smooth",A.smooth,u);continue}else if(g==="force3D"){A[g]=u;continue}else if(g==="transform"){LE(this,u,e);continue}}else g in a||(g=bo(g)||g);if(v||(h||h===0)&&(d||d===0)&&!fE.test(u)&&g in a)m=(c+"").substr((d+"").length),h||(h=0),p=yn(u)||(g in si.units?si.units[g]:m),m!==p&&(d=Br(e,g,c,p)),this._pt=new Wn(this._pt,v?A:a,g,d,(S?so(d,S+h):h)-d,!v&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?mE:Th),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=pE);else if(g in a)TE.call(this,e,g,c,S?S+u:u);else if(g in e)this.add(e,g,c||e[g],S?S+u:u,i,s);else if(g!=="parseTransform"){xf(g,u);continue}v||(g in a?R.push(g,0,a[g]):R.push(g,1,c||e[g])),o.push(g)}}T&&y0(this)},render:function(e,t){if(t.tween._time||!Rf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ji,aliases:Fi,getSetter:function(e,t,n){var i=Fi[t];return i&&i.indexOf(",")<0&&(t=i),t in cr&&t!==Xn&&(e._gsap.x||Ji(e,"x"))?n&&cp===n?t==="scale"?xE:vE:(cp=n||{})&&(t==="scale"?yE:ME):e.style&&!_f(e.style[t])?_E:~t.indexOf("-")?gE:wf(e,t)},core:{_removeProperty:Ms,_getMatrix:Lf}};qn.utils.checkPrefix=bo;qn.core.getStyleSaver=T0;(function(r,e,t,n){var i=Gn(r+","+e+","+t,function(s){cr[s]=1});Gn(e,function(s){si.units[s]="deg",R0[s]=1}),Fi[i[13]]=r+","+e,Gn(n,function(s){var o=s.split(":");Fi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});qn.registerPlugin(D0);var Dr=qn.registerPlugin(D0)||qn;Dr.core.Tween;class DE extends lc{constructor(){super();const e=new di;e.deleteAttribute("uv");const t=new pt({side:Nn}),n=new pt,i=new _1(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new lt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new lt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new lt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new lt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new lt(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new lt(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new lt(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new lt(e,Xs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new lt(e,Xs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const _=new lt(e,Xs(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new lt(e,Xs(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new lt(e,Xs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new lt(e,Xs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Xs(r){const e=new Di;return e.color.setScalar(r),e}const IE=["plinth","cabinetL","cabinetR","frameL","wallR","header","reelUnit","forming","web","feeder","hmi","sealing","foilReel","rollers","punch","bins","doorsL","doorsR","tower"],ot=1.95,Ce={stainless:new pt({color:14146527,metalness:1,roughness:.27}),brushed:new pt({color:12173253,metalness:.9,roughness:.38}),panel:new pt({color:15264750,metalness:.15,roughness:.42}),grey:new pt({color:10134187,metalness:.4,roughness:.5}),dark:new pt({color:2830392,metalness:.45,roughness:.5}),black:new pt({color:1316378,metalness:.2,roughness:.7}),navy:new pt({color:1911621,metalness:.35,roughness:.45}),blue:new pt({color:3108822,metalness:.1,roughness:.35}),film:new pt({color:6989567,metalness:0,roughness:.2,transparent:!0,opacity:.55,side:fi}),foil:new pt({color:13620184,metalness:1,roughness:.18}),glass:new pt({color:14478591,metalness:0,roughness:.06,transparent:!0,opacity:.12,depthWrite:!1,side:fi}),orange:new pt({color:16734740,roughness:.4}),pill:new pt({color:16773862,roughness:.5}),lampR:new pt({color:5902864,emissive:16722458,emissiveIntensity:0,roughness:.3}),lampY:new pt({color:5916688,emissive:16761370,emissiveIntensity:0,roughness:.3}),lampG:new pt({color:1196062,emissive:2883434,emissiveIntensity:0,roughness:.3})},pc=(r,e,t=0,n=0,i=0)=>{const s=new lt(r,e);return s.position.set(t,n,i),s.castShadow=!0,s.receiveShadow=!0,s},at=(r,e,t,n,i,s,o)=>pc(new di(r,e,t),n,i,s,o),kt=(r,e,t,n,i,s,o="z",a=40)=>{const l=pc(new Fn(r,r,e,a),t,n,i,s);return o==="z"?l.rotation.x=Math.PI/2:o==="x"&&(l.rotation.z=Math.PI/2),l},lu=(r,e,t,n,i,s,o,a=.04)=>{const l=new Am,c=r/2-a,u=e/2-a;l.moveTo(-c,-e/2),l.lineTo(c,-e/2),l.quadraticCurveTo(r/2,-e/2,r/2,-u),l.lineTo(r/2,u),l.quadraticCurveTo(r/2,e/2,c,e/2),l.lineTo(-c,e/2),l.quadraticCurveTo(-r/2,e/2,-r/2,u),l.lineTo(-r/2,-u),l.quadraticCurveTo(-r/2,-e/2,-c,-e/2);const h=new uf(l,{depth:t,bevelEnabled:!1});return h.translate(0,0,-t/2),pc(h,n,i,s,o)};function I0(r,e,t){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=r,n.height=e;const i=n.getContext&&n.getContext("2d");if(!i)return null;t(i,r,e);const s=new sf(n);return s.colorSpace=vn,s.anisotropy=4,s}const UE=()=>I0(512,340,(r,e,t)=>{r.fillStyle="#eef2f6",r.fillRect(0,0,e,t),r.fillStyle="#1d2b45",r.fillRect(0,0,e,46),r.fillStyle="#fff",r.font="bold 24px sans-serif",r.fillText("F.PLAZA · BLISTER LINE",16,31),r.fillStyle="#2bbf5a",r.beginPath(),r.arc(e-26,23,10,0,7),r.fill(),[["FORMING","148 °C"],["FILLING","100 %"],["SEALING","210 °C"],["OUTPUT","320 /min"],["COUNTRIES","17"],["STATUS","AVAILABLE"]].forEach(([i,s],o)=>{const a=16+o%3*164,l=66+Math.floor(o/3)*128;r.fillStyle="#fff",r.fillRect(a,l,150,112),r.strokeStyle="#c9d2dc",r.strokeRect(a,l,150,112),r.fillStyle="#5b6b7d",r.font="15px sans-serif",r.fillText(i,a+12,l+28),r.fillStyle=o===5?"#ff5a14":"#1d2b45",r.font="bold 26px sans-serif",r.fillText(s,a+12,l+74)}),r.fillStyle="#ff5a14",r.fillRect(16,t-30,e*.7,10)}),NE=()=>I0(1024,96,(r,e,t)=>{r.fillStyle="#1d2b45",r.fillRect(0,0,e,t),r.fillStyle="#7fa6e6",r.font="bold 40px sans-serif",r.fillText("F.PLAZA",360,60),r.fillStyle="#c9d6ee",r.font="26px sans-serif",r.fillText("BLISTER LINE · 950",540,60)});function OE(r){const e=new kr().setFromObject(r),t=e.getCenter(new B);return r.children.forEach(n=>n.position.sub(t)),r.position.copy(t),r.userData.home={x:t.x,y:t.y,z:t.z},r}function FE(){const r=new pi;r.name="nbp";const e={},t=(v,x)=>{const A=new pi;return A.name=v,x(A),e[v]=OE(A),r.add(A),A},n=-4.3,i=.05,s=.35,o=4.45,a=2;t("plinth",v=>{v.add(at(o-n+.2,.3,a+.1,Ce.stainless,(n+o)/2,.2,0)),v.add(at(o-n+.1,.12,.04,Ce.dark,(n+o)/2,.12,a/2+.04));for(const x of[n+.2,(n+o)/2,o-.2])for(const A of[-.8,.8])v.add(kt(.07,.1,Ce.black,x,.05,A,"y",16))}),t("cabinetL",v=>{v.add(at(i-n,1.25,a-.1,Ce.panel,(n+i)/2,.98,-.05));for(let x=0;x<3;x++){const A=n+.75+x*1.45;v.add(lu(1.32,1.05,.04,Ce.panel,A,.98,a/2-.06)),v.add(at(.05,.3,.05,Ce.stainless,A+.55,1,a/2-.01))}}),t("cabinetR",v=>{v.add(at(o-s,1.05,a-.1,Ce.brushed,(s+o)/2,.88,-.05)),v.add(lu(1.6,.85,.04,Ce.stainless,s+.95,.88,a/2-.06))}),t("frameL",v=>{for(const x of[n,i])for(const A of[-a/2+.05,a/2-.05])v.add(at(.09,2.15,.09,Ce.stainless,x,2.68,A));v.add(at(i-n,.06,a,Ce.stainless,(n+i)/2,ot-.25,0)),v.add(at(i-n,1.9,.05,Ce.panel,(n+i)/2,2.7,-a/2+.03))}),t("wallR",v=>{v.add(at(o-s,2.5,.12,Ce.stainless,(s+o)/2,2.65,-.55));for(const x of[s,o])v.add(at(.09,2.5,.09,Ce.stainless,x,2.65,.85));v.add(at(o-s,.08,1.5,Ce.stainless,(s+o)/2,3.93,.15)),v.add(at(o-s,.05,1.45,Ce.brushed,(s+o)/2,1.42,.2))}),t("header",v=>{const x=at(i-n+.1,.42,a+.05,Ce.navy,(n+i)/2,3.95,0);v.add(x);const A=NE();if(A){const b=new lt(new ls(i-n,.4),new pt({map:A,roughness:.5}));b.position.set((n+i)/2,3.95,a/2+.035),v.add(b)}}),t("reelUnit",v=>{v.add(at(.75,1.85,1.5,Ce.panel,n-.55,1.28,.05)),v.add(kt(.78,.48,Ce.blue,n-.55,1.55,.95)),v.add(kt(.22,.52,Ce.stainless,n-.55,1.55,.95)),v.add(kt(.05,.9,Ce.stainless,n-.55,1.55,.7)),v.add(kt(.06,1.2,Ce.stainless,n-.1,2.05,.4))}),t("forming",v=>{v.add(at(1.15,.45,.95,Ce.stainless,-2.85,ot-.02,.1)),v.add(at(1.05,.28,.85,Ce.dark,-2.85,ot+.62,.1)),v.add(at(1.15,.12,.95,Ce.orange,-2.85,ot+.42,.1));for(const A of[-.45,.45])for(const b of[-.3,.5])v.add(kt(.045,.75,Ce.stainless,-2.85+A,ot+.4,.1+b,"y",16));v.add(kt(.2,.55,Ce.black,-2.85,ot+1.05,-.45,"y")),v.add(at(.36,.2,.36,Ce.dark,-2.85,ot+1.4,-.45)),v.add(at(.5,.35,.5,Ce.blue,-2.85-.85,ot-.05,.1))}),t("web",v=>{v.add(at(6.7,.012,.56,Ce.film,-1,ot+.22,.1))}),t("feeder",v=>{const A=pc(new Fn(.5,.16,.65,32,1,!0),Ce.stainless,-1.35,ot+1.65,0);v.add(A),v.add(kt(.5,.06,Ce.stainless,-1.35,ot+1.98,0,"y"));for(let b=0;b<4;b++)v.add(kt(.05,.9,Ce.glass,-1.35-.3+b*.2,ot+.85,.1,"y",12));v.add(at(1.1,.22,.75,Ce.stainless,-1.35,ot+.4,.1)),v.add(at(1,.06,.6,Ce.dark,-1.35,ot+.28,.1)),v.add(kt(.12,.7,Ce.brushed,-1.35+.25,ot+1.4,0,"y")),v.add(at(.15,1.2,.15,Ce.stainless,-1.35,ot+1.1,-.6))}),t("hmi",v=>{v.add(at(.18,2,.18,Ce.stainless,.2,ot+.75,.75)),v.add(at(.12,.12,.5,Ce.stainless,.2,ot+1.72,.95));const x=lu(1,.7,.07,Ce.dark,.2,ot+1.72,1.24,.05);x.rotation.x=-.18,v.add(x);const A=UE(),b=new lt(new ls(.9,.6),A?new Di({map:A,toneMapped:!1}):Ce.panel);b.position.set(.2,ot+1.72,1.285),b.rotation.x=-.18,v.add(b)}),t("sealing",v=>{v.add(kt(.5,.7,Ce.stainless,1.45,ot+.55,.1)),v.add(kt(.52,.06,Ce.dark,1.45,ot+.55,.47)),v.add(kt(.26,.66,Ce.brushed,1.45,ot+1.3,.1)),v.add(at(.75,.3,.75,Ce.orange,1.45,ot+1.68,.1)),v.add(at(.9,1.6,.25,Ce.dark,1.45,ot+.9,-.38))}),t("foilReel",v=>{v.add(kt(.6,.26,Ce.foil,3.35,ot+1.35,.15)),v.add(kt(.2,.3,Ce.dark,3.35,ot+1.35,.15)),v.add(kt(.05,.75,Ce.stainless,3.35,ot+1.35,-.15))}),t("rollers",v=>{for(const[x,A,b]of[[2.15,3.55,.12],[2.55,3.1,.1],[2.1,2.85,.08],[2.85,3.65,.09],[3.95,2.55,.1],[2.45,2.5,.14],[.85,2.9,.09]])v.add(kt(b,.6,Ce.brushed,x,A,.12)),v.add(kt(b*.4,.66,Ce.dark,x,A,.12));v.add(at(1.35,.01,.42,Ce.foil,2.75,3.3,.12))}),t("punch",v=>{v.add(at(.95,.75,.85,Ce.stainless,3.25,ot+.1,.1)),v.add(at(.85,.12,.7,Ce.dark,3.25,ot+.52,.1)),v.add(kt(.16,.5,Ce.black,3.25,ot+.85,-.25,"y")),v.add(at(.6,.06,.55,Ce.foil,3.95,ot-.25,.25))}),t("bins",v=>{for(const x of[3.15,3.95])v.add(at(.7,.85,.75,Ce.stainless,x,.8,.62)),v.add(at(.6,.04,.05,Ce.dark,x,1.05,1))});const l=(v,x,A,b,T,R)=>{const M=A-x,y=T-b,L=(x+A)/2,N=(b+T)/2,k=new lt(new ls(M,y),Ce.glass);k.position.set(L,N,R),v.add(k),v.add(at(M,.05,.05,Ce.stainless,L,b,R),at(M,.05,.05,Ce.stainless,L,T,R));for(let X=0;X<=2;X++)v.add(at(.05,y,.05,Ce.stainless,x+M*X/2,N,R))};t("doorsL",v=>l(v,n,i,ot-.22,3.72,a/2+.02)),t("doorsR",v=>l(v,s,o,ot-.5,3.9,.98)),t("tower",v=>{v.add(kt(.035,.6,Ce.stainless,4.25,4.25,.5,"y",12)),[Ce.lampG,Ce.lampY,Ce.lampR].forEach((A,b)=>v.add(kt(.085,.16,A,4.25,4.6+b*.17,.5,"y",20))),v.add(kt(.085,.05,Ce.dark,4.25,5.12,.5,"y",20))});const c=48,u=new Hl(new zi(.06,12,8,0,Math.PI*2,0,Math.PI/2),Ce.film,c);u.rotation.x=Math.PI,u.castShadow=!1;const h=new Hl(new zi(.035,10,8),Ce.pill,c);e.web.add(u,h);const d=e.web.userData.home,f=new jt;let _=0;function g(v){_=(_+v*.45)%.3;for(let x=0;x<c;x++){const A=Math.floor(x/3),b=x%3,T=-3.3+A*.3+_,R=.1-.15+b*.15;f.position.set(T-d.x,-(ot+.215-d.y),R-d.z),f.updateMatrix(),u.setMatrixAt(x,f.matrix);const M=T>-1.35;f.position.set(T-d.x,ot+.25-d.y,R-d.z),f.scale.setScalar(M&&T<3?1:1e-4),f.updateMatrix(),h.setMatrixAt(x,f.matrix),f.scale.setScalar(1)}u.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0}g(0);const m=[];e.reelUnit.children.slice(1,3).forEach(v=>m.push([v,.8])),e.sealing.children.slice(0,3).forEach((v,x)=>m.push([v,x===2?-2.2:1.1])),e.foilReel.children.slice(0,2).forEach(v=>m.push([v,-.7])),e.rollers.children.forEach((v,x)=>{var A;((A=v.geometry)==null?void 0:A.type)==="CylinderGeometry"&&m.push([v,x%2?2:-2])});function p(v){Ce.lampG.emissiveIntensity=v==="running"?2.4:0,Ce.lampY.emissiveIntensity=v==="idle"||v==="booting"?2:0,Ce.lampR.emissiveIntensity=v==="estop"?3:0}function S(v,x){x&&(g(v),m.forEach(([A,b])=>{A.rotation.y+=v*b}))}return{group:r,parts:e,update:S,setTower:p}}const BE={p:[23,6.5,21],l:[-1,1.8,-5]},hn={steel:new pt({color:14672871,metalness:.85,roughness:.32}),galv:new pt({color:11844804,metalness:.8,roughness:.45}),tyre:new pt({color:1710620,roughness:.9}),solar:new pt({color:1915507,metalness:.6,roughness:.25}),wall:new pt({color:15853266,roughness:.8}),roof:new pt({color:11883311,roughness:.7}),leaf:new pt({color:5214010,roughness:.8}),trunk:new pt({color:7031343,roughness:.9}),orange:new pt({color:16734740,roughness:.5}),green:new pt({color:2883434,emissive:2883434,emissiveIntensity:2})},rn=(r,e,t=0,n=0,i=0)=>{const s=new lt(r,e);return s.position.set(t,n,i),s.castShadow=!0,s.receiveShadow=!0,s},ul=(r,e)=>(r.rotation.z=e,r);function zE(){if(typeof document>"u")return null;const r=document.createElement("canvas");r.width=r.height=1024;const e=r.getContext&&r.getContext("2d");if(!e)return null;e.fillStyle="#c9b77a",e.fillRect(0,0,1024,1024);for(let s=0;s<1024;s+=16)e.fillStyle=s%32?"#bfa96c":"#cdbd84",e.fillRect(0,s,1024,8);const t=512,n=432;for(let s=300;s>0;s-=10)e.fillStyle=s/10%2?"#6fae4c":"#79b955",e.beginPath(),e.arc(t,n,s,0,7),e.fill();const i=new sf(r);return i.colorSpace=vn,i.anisotropy=8,i}function kE(){if(typeof document>"u")return null;const r=document.createElement("canvas");r.width=4,r.height=256;const e=r.getContext&&r.getContext("2d");if(!e)return null;const t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#6fa4d8"),t.addColorStop(.55,"#f6c99a"),t.addColorStop(1,"#ffe6c4"),e.fillStyle=t,e.fillRect(0,0,4,256);const n=new sf(r);return n.colorSpace=vn,n}function HE(){const r=new pi;r.name="field";const e=zE(),t=rn(new cc(60,96),new pt({color:e?16777215:7977301,map:e,roughness:.95}));t.rotation.x=-Math.PI/2,t.castShadow=!1,e&&e.repeat.set(1,1),r.add(t);const n=new B(0,0,-4),i=13,s=2.6,o=new pi;o.position.copy(n),r.add(o),r.add(rn(new Fn(.35,.5,3.1,16),hn.galv,n.x,1.55,n.z)),r.add(rn(new di(.6,.5,.4),hn.steel,n.x+.5,1.2,n.z)),r.add(rn(new zi(.07,10,8),hn.green,n.x+.5,1.5,n.z+.21));const a=new pi;o.add(a),a.add(ul(rn(new Fn(.09,.09,i,12),hn.galv,i/2,s+.4,0),Math.PI/2));for(let v=0;v<5;v++){const x=v*i/5,A=(v+1)*i/5,b=(x+A)/2,T=new Xt().setFromPoints([new B(x,s+.4,0),new B(b,s-.35,0),new B(A,s+.4,0)]);a.add(new Mm(T,new nf({color:10134445}))),a.add(ul(rn(new Fn(.03,.03,A-x,6),hn.galv,b,s-.35,0),Math.PI/2));for(const R of[-.7,.7]){const M=rn(new Fn(.05,.05,s+.6,8),hn.galv,A,(s+.4)/2,R/2);M.rotation.x=R>0?-.26:.26,a.add(M);const y=rn(new Fn(.42,.42,.28,20),hn.tyre,A,.42,R);y.rotation.x=Math.PI/2,a.add(y)}a.add(rn(new di(.3,.25,.3),hn.orange,A,.9,0))}a.add(ul(rn(new Wl(.22,.5,12),hn.galv,i+.3,s+.25,0),Math.PI/2));const l=900,c=new Xt,u=new Float32Array(l*3),h=new Float32Array(l);for(let v=0;v<l;v++)h[v]=Math.random(),u[v*3]=.6+Math.random()*(i-.4);c.setAttribute("position",new Hn(u,3));const d=new rf({color:14086399,size:.11,transparent:!0,opacity:.9,depthWrite:!1}),f=new ah(c,d);a.add(f);const _=[];for(const[v,x]of[[6,7],[11,3],[2,9.5]]){const A=new pi;A.position.set(v,0,x),r.add(A),A.add(rn(new Fn(.06,.08,.5,10),hn.galv,0,.25,0));const b=220,T=new Xt,R=new Float32Array(b*3);T.setAttribute("position",new Hn(R,3));const M=new ah(T,d);A.add(M),_.push({g:A,geo:T,n:b,off:Math.random()*6})}for(let v=0;v<3;v++)for(let x=0;x<9;x++){const A=rn(new di(1,.05,1.6),hn.solar,-16+x*1.15,1.1,-15-v*2.4);A.rotation.x=-.5,r.add(A),r.add(rn(new Fn(.04,.04,1.1,6),hn.galv,-16+x*1.15,.55,-15-v*2.4))}r.add(rn(new di(2.6,1.8,2),hn.wall,-6.5,.9,-12));const g=rn(new Wl(2.05,1,4),hn.roof,-6.5,2.3,-12);g.rotation.y=Math.PI/4,g.scale.set(1,1,.8),r.add(g),r.add(ul(rn(new Fn(.08,.08,6,8),hn.galv,-3.3,.15,-8),Math.PI/2.6));for(let v=0;v<14;v++){const x=v/14*Math.PI*1.2+2.2,A=26+Math.random()*6,b=Math.cos(x)*A,T=Math.sin(x)*A-6,R=.8+Math.random()*.8;r.add(rn(new Fn(.15*R,.2*R,1.6*R,8),hn.trunk,b,.8*R,T)),r.add(rn(new zi(1.2*R,12,10),hn.leaf,b,2.2*R,T))}const m=kE();let p=0;function S(v){p+=v,a.rotation.y=-.6+p*.06;const x=f.geometry.attributes.position;for(let A=0;A<l;A++){const b=(p*.9+h[A])%1;x.array[A*3+1]=s+.1-b*(s+.1),x.array[A*3+2]=(h[A]-.5)*.9*(.3+b)}x.needsUpdate=!0;for(const A of _){const b=A.geo.attributes.position,T=Math.sin(p*.7+A.off)*1.3+A.off;for(let R=0;R<A.n;R++){const M=(R/A.n+p*.8)%1,y=M*5.5;b.array[R*3]=Math.cos(T)*y,b.array[R*3+2]=Math.sin(T)*y,b.array[R*3+1]=.5+Math.sin(M*Math.PI)*1.8-M*.5}b.needsUpdate=!0}}return S(0),{group:r,update:S,sky:m}}const gp={start:.02,end:.74},Df=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),VE=r=>1-Math.pow(1-r,3);function GE(r,e,t,{start:n=gp.start,end:i=gp.end,overlap:s=4}={}){if(r>=i)return 1;if(r<=n)return 0;const o=i-n,a=o*Math.min(1,s/(t+s-1)),l=n+(t>1?e*(o-a)/(t-1):0);return Df((r-l)/a)}const qs=r=>{const e=Math.sin(r*78.233+12.9898)*43758.5453;return e-Math.floor(e)};function WE(r,e){const t=e%2?1:-1;return{x:t*(5+qs(e)*3.5)-.5,y:Math.max(.8,1+qs(e+7)*5),z:r.z+1+qs(e+3)*2.5,rx:(qs(e+11)-.5)*5,ry:t*(1.5+qs(e+13)*2),rz:(qs(e+17)-.5)*4}}function XE(r,e,t){if(r>=1)return{x:e.x,y:e.y,z:e.z,rx:0,ry:0,rz:0};const n=VE(Df(r)),i=Math.sin(n*Math.PI)*1.2,s=(o,a)=>o+(a-o)*n;return{x:s(t.x,e.x),y:s(t.y,e.y)+i,z:s(t.z,e.z),rx:s(t.rx,0),ry:s(t.ry,0),rz:s(t.rz,0)}}function qE(r){const e=Df(r);return{machine:e<.5,field:e>.5,flash:Math.round((1-Math.abs(2*e-1))*1e3)/1e3}}function YE(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}const U0=r=>window.matchMedia?window.matchMedia(r).matches:!1;function N0(){return U0("(prefers-reduced-motion: reduce)")}function O0(){return U0("(pointer: coarse)")||typeof innerWidth=="number"&&innerWidth<700}const Qi={hero:{p:[6.5,5.2,17],l:[-.6,2.4,0]},formado:{p:[-3.5,4.8,14],l:[-1.4,2.4,0]},llenado:{p:[3.5,6.2,13.5],l:[-.6,2.6,0]},machines:{p:[11,5,11],l:[.8,2.5,0]},sellado:{p:[7.5,4.4,11.5],l:[1.4,2.6,0]},contact:{p:[3.5,7.5,17],l:[0,2.2,0]}};function $E(r,e,{webgl:t=YE(),light:n=N0(),lite:i=O0()}={}){if(!t)return document.documentElement.classList.add("no-webgl"),null;let s;try{s=new ef({canvas:r,antialias:!i,alpha:!0,powerPreference:"high-performance"})}catch{return document.documentElement.classList.add("no-webgl"),null}s.setPixelRatio(Math.min(devicePixelRatio||1,n||i?1.25:1.75)),s.outputColorSpace=vn,s.toneMapping=Gh,s.toneMappingExposure=.95,s.shadowMap.enabled=!n&&!i,s.shadowMap.type=Xp;const o=new lc,a=new rh(s);o.environment=a.fromScene(new DE,.04).texture;const l=new Ln(36,1,.1,200),c={px:Qi.hero.p[0],py:Qi.hero.p[1],pz:Qi.hero.p[2],lx:Qi.hero.l[0],ly:Qi.hero.l[1],lz:Qi.hero.l[2]};o.add(new Lm(15134197,1709072,.6));const u=new fh(16777215,2.4);u.position.set(6,12,9),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:60}),u.shadow.bias=-4e-4;const h=new fh(16742963,1.2);h.position.set(-8,5,-6),o.add(u,h);const d=new lt(new cc(18,64),new p1({opacity:.4}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,o.add(d);const f=FE();f.group.traverse(U=>{var V;U.isMesh&&((V=U.material)!=null&&V.transparent)&&(U.castShadow=!1)});const _=new pi;_.add(f.group),o.add(_);const g=IE.map((U,V)=>{const D=f.parts[U],oe=D.userData.home;return{g:D,home:oe,from:WE(oe,V)}}),m=HE();m.group.visible=!1,o.add(m.group);const p=new tf(16177072,30,95);let S=0,v=0,x=n,A=0;function b(){g.forEach(({g:U,home:V,from:D},oe)=>{const Le=x?1:GE(S,oe,g.length),Oe=XE(Le,V,D),j=1-Math.min(1,Le*1.4);U.position.set(Oe.x,Oe.y+Math.sin(A*.7+oe)*.22*j,Oe.z),U.rotation.set(Oe.rx+A*.11*j,Oe.ry+Math.sin(A*.3+oe)*.4*j,Oe.rz)})}b();const T=document.querySelector(".jump-flash");function R(){const U=qE(v);_.visible=U.machine,d.visible=U.machine,m.group.visible=U.field,o.background=U.field?m.sky:null,o.fog=U.field?p:null,T&&(T.style.opacity=String(U.flash)),document.body.classList.toggle("in-field",U.field)}let M=null,y=0,L=0;r.addEventListener("pointerdown",U=>{M={x:U.clientX,yaw:y}}),addEventListener("pointerup",()=>{M=null}),addEventListener("pointermove",U=>{M&&(y=Math.max(-.9,Math.min(.9,M.yaw+(U.clientX-M.x)*.004)))});function N(){const U=innerWidth,V=innerHeight;s.setSize(U,V,!1),l.aspect=U/V,l.fov=U/V<1?58:36,U>900?l.setViewOffset(U,V,-U*.14,0,U,V):l.clearViewOffset(),l.updateProjectionMatrix()}addEventListener("resize",N),N();const k=()=>e.state==="running",X=U=>{f.setTower(U),U==="estop"?Dr.globalTimeline.pause():Dr.globalTimeline.resume()};e.on(X),X(e.state);const Y=new pf,F=new B;let H=!0;return document.addEventListener("visibilitychange",()=>{H=!document.hidden}),s.setAnimationLoop(()=>{const U=Math.min(Y.getDelta(),.05);if(H){if(e.state!=="estop")if(M||(L+=(0-y)*.02,L*=.85,y+=L),_.rotation.y=y,n||(f.update(U,k()),m.group.visible&&m.update(U),!x&&S<.8&&(A+=U,b())),v>0){const V=Math.min(1,v),D=V<.5?V*2:(1-V)*2,oe=V<.5?{p:[c.px,c.py,c.pz],l:[c.lx,c.ly,c.lz]}:BE;l.position.set(oe.p[0],oe.p[1]+D*D*14,oe.p[2]+D*4),l.lookAt(F.set(oe.l[0],oe.l[1]+D*6,oe.l[2]))}else l.position.set(c.px,c.py,c.pz),l.lookAt(F.set(c.lx,c.ly,c.lz));s.render(o,l)}}),{camera:l,cam:c,nbp:f,field:m,setProgress(U){S=U,x||b()},setJump(U){v=Math.max(0,Math.min(1,U)),R()},assemble:()=>Dr.to({},{duration:.2}),dispose(){s.setAnimationLoop(null),s.dispose()}}}function KE(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function jE(r,e,t){return e&&KE(r.prototype,e),r}/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var dn,Dl,ti,wr,Ar,lo,F0,Qr,aa,B0,ir,bi,z0,k0=function(){return dn||typeof window<"u"&&(dn=window.gsap)&&dn.registerPlugin&&dn},H0=1,to=[],st=[],Hi=[],la=Date.now,Rh=function(e,t){return t},ZE=function(){var e=aa.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,st),i.push.apply(i,Hi),st=n,Hi=i,Rh=function(o,a){return t[o](a)}},Ir=function(e,t){return~Hi.indexOf(e)&&Hi[Hi.indexOf(e)+1][t]},ca=function(e){return!!~B0.indexOf(e)},wn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Tn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},hl="scrollLeft",fl="scrollTop",Ph=function(){return ir&&ir.isPressed||st.cache++},Jl=function(e,t){var n=function i(s){if(s||s===0){H0&&(ti.history.scrollRestoration="manual");var o=ir&&ir.isPressed;s=i.v=Math.round(s)||(ir&&ir.iOS?1:0),e(s),i.cacheID=st.cache,o&&Rh("ss",s)}else(t||st.cache!==i.cacheID||Rh("ref"))&&(i.cacheID=st.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},In={s:hl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Jl(function(r){return arguments.length?ti.scrollTo(r,Qt.sc()):ti.pageXOffset||wr[hl]||Ar[hl]||lo[hl]||0})},Qt={s:fl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:In,sc:Jl(function(r){return arguments.length?ti.scrollTo(In.sc(),r):ti.pageYOffset||wr[fl]||Ar[fl]||lo[fl]||0})},Bn=function(e,t){return(t&&t._ctx&&t._ctx.selector||dn.utils.toArray)(e)[0]||(typeof e=="string"&&dn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},zr=function(e,t){var n=t.s,i=t.sc;ca(e)&&(e=wr.scrollingElement||Ar);var s=st.indexOf(e),o=i===Qt.sc?1:2;!~s&&(s=st.push(e)-1),st[s+o]||wn(e,"scroll",Ph);var a=st[s+o],l=a||(st[s+o]=Jl(Ir(e,n),!0)||(ca(e)?i:Jl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=dn.getProperty(e,"scrollBehavior")==="smooth"),l},Lh=function(e,t,n){var i=e,s=e,o=la(),a=o,l=t||50,c=Math.max(500,l*3),u=function(_,g){var m=la();g||m-o>l?(s=i,i=_,a=o,o=m):n?i+=_:i=s+(_-s)/(m-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},d=function(_){var g=a,m=s,p=la();return(_||_===0)&&_!==i&&u(_),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-g)*1e3};return{update:u,reset:h,getVelocity:d}},Vo=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},vp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},V0=function(){aa=dn.core.globals().ScrollTrigger,aa&&aa.core&&ZE()},G0=function(e){return dn=e||k0(),!Dl&&dn&&typeof document<"u"&&document.body&&(ti=window,wr=document,Ar=wr.documentElement,lo=wr.body,B0=[ti,wr,Ar,lo],dn.utils.clamp,z0=dn.core.context||function(){},Qr="onpointerenter"in lo?"pointer":"mouse",F0=Wt.isTouch=ti.matchMedia&&ti.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ti||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,bi=Wt.eventTypes=("ontouchstart"in Ar?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ar?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return H0=0},500),V0(),Dl=1),Dl};In.op=Qt;st.cache=0;var Wt=function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Dl||G0(dn)||console.warn("Please gsap.registerPlugin(Observer)"),aa||V0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,g=n.event,m=n.onDragStart,p=n.onDragEnd,S=n.onDrag,v=n.onPress,x=n.onRelease,A=n.onRight,b=n.onLeft,T=n.onUp,R=n.onDown,M=n.onChangeX,y=n.onChangeY,L=n.onChange,N=n.onToggleX,k=n.onToggleY,X=n.onHover,Y=n.onHoverEnd,F=n.onMove,H=n.ignoreCheck,U=n.isNormalizer,V=n.onGestureStart,D=n.onGestureEnd,oe=n.onWheel,Le=n.onEnable,Oe=n.onDisable,j=n.onClick,ae=n.scrollSpeed,fe=n.capture,ce=n.allowClicks,Me=n.lockAxis,Ue=n.onLockAxis;this.target=a=Bn(a)||Ar,this.vars=n,f&&(f=dn.utils.toArray(f)),i=i||1e-9,s=s||0,_=_||1,ae=ae||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ti.getComputedStyle(lo).lineHeight)||22);var Be,ze,re,ne,I,Te,le,P=this,q=0,ie=0,Q=n.passive||!u,w=zr(a,In),E=zr(a,Qt),z=w(),Z=E(),ee=~o.indexOf("touch")&&!~o.indexOf("pointer")&&bi[0]==="pointerdown",te=ca(a),pe=a.ownerDocument||wr,de=[0,0,0],ye=[0,0,0],$e=0,ue=function(){return $e=la()},_e=function(Ne,Qe){return(P.event=Ne)&&f&&~f.indexOf(Ne.target)||Qe&&ee&&Ne.pointerType!=="touch"||H&&H(Ne,Qe)},Ve=function(){P._vx.reset(),P._vy.reset(),ze.pause(),h&&h(P)},He=function(){var Ne=P.deltaX=vp(de),Qe=P.deltaY=vp(ye),be=Math.abs(Ne)>=i,Ke=Math.abs(Qe)>=i;L&&(be||Ke)&&L(P,Ne,Qe,de,ye),be&&(A&&P.deltaX>0&&A(P),b&&P.deltaX<0&&b(P),M&&M(P),N&&P.deltaX<0!=q<0&&N(P),q=P.deltaX,de[0]=de[1]=de[2]=0),Ke&&(R&&P.deltaY>0&&R(P),T&&P.deltaY<0&&T(P),y&&y(P),k&&P.deltaY<0!=ie<0&&k(P),ie=P.deltaY,ye[0]=ye[1]=ye[2]=0),(ne||re)&&(F&&F(P),re&&(S(P),re=!1),ne=!1),Te&&!(Te=!1)&&Ue&&Ue(P),I&&(oe(P),I=!1),Be=0},Re=function(Ne,Qe,be){de[be]+=Ne,ye[be]+=Qe,P._vx.update(Ne),P._vy.update(Qe),c?Be||(Be=requestAnimationFrame(He)):He()},Je=function(Ne,Qe){Me&&!le&&(P.axis=le=Math.abs(Ne)>Math.abs(Qe)?"x":"y",Te=!0),le!=="y"&&(de[2]+=Ne,P._vx.update(Ne,!0)),le!=="x"&&(ye[2]+=Qe,P._vy.update(Qe,!0)),c?Be||(Be=requestAnimationFrame(He)):He()},We=function(Ne){if(!_e(Ne,1)){Ne=Vo(Ne,u);var Qe=Ne.clientX,be=Ne.clientY,Ke=Qe-P.x,Fe=be-P.y,Ye=P.isDragging;P.x=Qe,P.y=be,(Ye||Math.abs(P.startX-Qe)>=s||Math.abs(P.startY-be)>=s)&&(S&&(re=!0),Ye||(P.isDragging=!0),Je(Ke,Fe),Ye||m&&m(P))}},dt=P.onPress=function(Ae){_e(Ae,1)||Ae&&Ae.button||(P.axis=le=null,ze.pause(),P.isPressed=!0,Ae=Vo(Ae),q=ie=0,P.startX=P.x=Ae.clientX,P.startY=P.y=Ae.clientY,P._vx.reset(),P._vy.reset(),wn(U?a:pe,bi[1],We,Q,!0),P.deltaX=P.deltaY=0,v&&v(P))},O=P.onRelease=function(Ae){if(!_e(Ae,1)){Tn(U?a:pe,bi[1],We,!0);var Ne=!isNaN(P.y-P.startY),Qe=P.isDragging,be=Qe&&(Math.abs(P.x-P.startX)>3||Math.abs(P.y-P.startY)>3),Ke=Vo(Ae);!be&&Ne&&(P._vx.reset(),P._vy.reset(),u&&ce&&dn.delayedCall(.08,function(){if(la()-$e>300&&!Ae.defaultPrevented){if(Ae.target.click)Ae.target.click();else if(pe.createEvent){var Fe=pe.createEvent("MouseEvents");Fe.initMouseEvent("click",!0,!0,ti,1,Ke.screenX,Ke.screenY,Ke.clientX,Ke.clientY,!1,!1,!1,!1,0,null),Ae.target.dispatchEvent(Fe)}}})),P.isDragging=P.isGesturing=P.isPressed=!1,h&&Qe&&!U&&ze.restart(!0),p&&Qe&&p(P),x&&x(P,be)}},xe=function(Ne){return Ne.touches&&Ne.touches.length>1&&(P.isGesturing=!0)&&V(Ne,P.isDragging)},J=function(){return(P.isGesturing=!1)||D(P)},se=function(Ne){if(!_e(Ne)){var Qe=w(),be=E();Re((Qe-z)*ae,(be-Z)*ae,1),z=Qe,Z=be,h&&ze.restart(!0)}},ge=function(Ne){if(!_e(Ne)){Ne=Vo(Ne,u),oe&&(I=!0);var Qe=(Ne.deltaMode===1?l:Ne.deltaMode===2?ti.innerHeight:1)*_;Re(Ne.deltaX*Qe,Ne.deltaY*Qe,0),h&&!U&&ze.restart(!0)}},Se=function(Ne){if(!_e(Ne)){var Qe=Ne.clientX,be=Ne.clientY,Ke=Qe-P.x,Fe=be-P.y;P.x=Qe,P.y=be,ne=!0,h&&ze.restart(!0),(Ke||Fe)&&Je(Ke,Fe)}},Xe=function(Ne){P.event=Ne,X(P)},_t=function(Ne){P.event=Ne,Y(P)},zt=function(Ne){return _e(Ne)||Vo(Ne,u)&&j(P)};ze=P._dc=dn.delayedCall(d||.25,Ve).pause(),P.deltaX=P.deltaY=0,P._vx=Lh(0,50,!0),P._vy=Lh(0,50,!0),P.scrollX=w,P.scrollY=E,P.isDragging=P.isGesturing=P.isPressed=!1,z0(this),P.enable=function(Ae){return P.isEnabled||(wn(te?pe:a,"scroll",Ph),o.indexOf("scroll")>=0&&wn(te?pe:a,"scroll",se,Q,fe),o.indexOf("wheel")>=0&&wn(a,"wheel",ge,Q,fe),(o.indexOf("touch")>=0&&F0||o.indexOf("pointer")>=0)&&(wn(a,bi[0],dt,Q,fe),wn(pe,bi[2],O),wn(pe,bi[3],O),ce&&wn(a,"click",ue,!0,!0),j&&wn(a,"click",zt),V&&wn(pe,"gesturestart",xe),D&&wn(pe,"gestureend",J),X&&wn(a,Qr+"enter",Xe),Y&&wn(a,Qr+"leave",_t),F&&wn(a,Qr+"move",Se)),P.isEnabled=!0,Ae&&Ae.type&&dt(Ae),Le&&Le(P)),P},P.disable=function(){P.isEnabled&&(to.filter(function(Ae){return Ae!==P&&ca(Ae.target)}).length||Tn(te?pe:a,"scroll",Ph),P.isPressed&&(P._vx.reset(),P._vy.reset(),Tn(U?a:pe,bi[1],We,!0)),Tn(te?pe:a,"scroll",se,fe),Tn(a,"wheel",ge,fe),Tn(a,bi[0],dt,fe),Tn(pe,bi[2],O),Tn(pe,bi[3],O),Tn(a,"click",ue,!0),Tn(a,"click",zt),Tn(pe,"gesturestart",xe),Tn(pe,"gestureend",J),Tn(a,Qr+"enter",Xe),Tn(a,Qr+"leave",_t),Tn(a,Qr+"move",Se),P.isEnabled=P.isPressed=P.isDragging=!1,Oe&&Oe(P))},P.kill=P.revert=function(){P.disable();var Ae=to.indexOf(P);Ae>=0&&to.splice(Ae,1),ir===P&&(ir=0)},to.push(P),U&&ca(a)&&(ir=P),P.enable(g)},jE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Wt.version="3.12.5";Wt.create=function(r){return new Wt(r)};Wt.register=G0;Wt.getAll=function(){return to.slice()};Wt.getById=function(r){return to.filter(function(e){return e.vars.id===r})[0]};k0()&&dn.registerPlugin(Wt);/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var De,Ks,ht,Nt,wi,It,W0,Ql,Ca,ua,jo,dl,_n,mc,Dh,Rn,xp,yp,js,X0,cu,q0,Cn,Ih,Y0,$0,yr,Uh,If,co,Uf,ec,Nh,uu,pl=1,gn=Date.now,hu=gn(),vi=0,Zo=0,Mp=function(e,t,n){var i=Jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Sp=function(e,t){return t&&(!Jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},JE=function r(){return Zo&&requestAnimationFrame(r)},Ep=function(){return mc=1},bp=function(){return mc=0},Li=function(e){return e},Jo=function(e){return Math.round(e*1e5)/1e5||0},K0=function(){return typeof window<"u"},j0=function(){return De||K0()&&(De=window.gsap)&&De.registerPlugin&&De},Ss=function(e){return!!~W0.indexOf(e)},Z0=function(e){return(e==="Height"?Uf:ht["inner"+e])||wi["client"+e]||It["client"+e]},J0=function(e){return Ir(e,"getBoundingClientRect")||(Ss(e)?function(){return Fl.width=ht.innerWidth,Fl.height=Uf,Fl}:function(){return tr(e)})},QE=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Ir(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Z0(s):e["client"+s])||0}},eb=function(e,t){return!t||~Hi.indexOf(e)?J0(e):function(){return Fl}},Bi=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ir(e,n))?o()-J0(e)()[s]:Ss(e)?(wi[n]||It[n])-Z0(i):e[n]-e["offset"+i])},ml=function(e,t){for(var n=0;n<js.length;n+=3)(!t||~t.indexOf(js[n+1]))&&e(js[n],js[n+1],js[n+2])},Jn=function(e){return typeof e=="string"},Un=function(e){return typeof e=="function"},Qo=function(e){return typeof e=="number"},es=function(e){return typeof e=="object"},Go=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},fu=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},Ys=Math.abs,Q0="left",e_="top",Nf="right",Of="bottom",ds="width",ps="height",ha="Right",fa="Left",da="Top",pa="Bottom",$t="padding",ui="margin",To="Width",Ff="Height",Jt="px",hi=function(e){return ht.getComputedStyle(e)},tb=function(e){var t=hi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Tp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},tr=function(e,t){var n=t&&hi(e)[Dh]!=="matrix(1, 0, 0, 1, 0, 0)"&&De.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},tc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},t_=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},nb=function(e){return function(t){return De.utils.snap(t_(e),t)}},Bf=function(e){var t=De.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},ib=function(e){return function(t,n){return Bf(t_(e))(t,n.direction)}},_l=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},on=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},sn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},gl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},wp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},vl={toggleActions:"play",anticipatePin:0},nc={top:0,left:0,center:.5,bottom:1,right:1},Il=function(e,t){if(Jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in nc?nc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},xl=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,_=Nt.createElement("div"),g=Ss(n)||Ir(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=g?It:n,S=e.indexOf("start")!==-1,v=S?c:u,x="border-color:"+v+";font-size:"+h+";color:"+v+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(x+=(i===Qt?Nf:Of)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=S,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=x,_.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(_,p.children[0]):p.appendChild(_),_._offset=_["offset"+i.op.d2],Ul(_,0,i,S),_},Ul=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+To]=1,s["border"+a+To]=0,s[n.p]=t+"px",De.set(e,s)},rt=[],Oh={},Ra,Ap=function(){return gn()-vi>34&&(Ra||(Ra=requestAnimationFrame(or)))},$s=function(){(!Cn||!Cn.isPressed||Cn.startX>It.clientWidth)&&(st.cache++,Cn?Ra||(Ra=requestAnimationFrame(or)):or(),vi||bs("scrollStart"),vi=gn())},du=function(){$0=ht.innerWidth,Y0=ht.innerHeight},ea=function(){st.cache++,!_n&&!q0&&!Nt.fullscreenElement&&!Nt.webkitFullscreenElement&&(!Ih||$0!==ht.innerWidth||Math.abs(ht.innerHeight-Y0)>ht.innerHeight*.25)&&Ql.restart(!0)},Es={},rb=[],n_=function r(){return sn(tt,"scrollEnd",r)||os(!0)},bs=function(e){return Es[e]&&Es[e].map(function(t){return t()})||rb},Zn=[],i_=function(e){for(var t=0;t<Zn.length;t+=5)(!e||Zn[t+4]&&Zn[t+4].query===e)&&(Zn[t].style.cssText=Zn[t+1],Zn[t].getBBox&&Zn[t].setAttribute("transform",Zn[t+2]||""),Zn[t+3].uncache=1)},zf=function(e,t){var n;for(Rn=0;Rn<rt.length;Rn++)n=rt[Rn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));ec=!0,t&&i_(t),t||bs("revert")},r_=function(e,t){st.cache++,(t||!Pn)&&st.forEach(function(n){return Un(n)&&n.cacheID++&&(n.rec=0)}),Jn(e)&&(ht.history.scrollRestoration=If=e)},Pn,ms=0,Cp,sb=function(){if(Cp!==ms){var e=Cp=ms;requestAnimationFrame(function(){return e===ms&&os(!0)})}},s_=function(){It.appendChild(co),Uf=!Cn&&co.offsetHeight||ht.innerHeight,It.removeChild(co)},Rp=function(e){return Ca(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},os=function(e,t){if(vi&&!e&&!ec){on(tt,"scrollEnd",n_);return}s_(),Pn=tt.isRefreshing=!0,st.forEach(function(i){return Un(i)&&++i.cacheID&&(i.rec=i())});var n=bs("refreshInit");X0&&tt.sort(),t||zf(),st.forEach(function(i){Un(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),rt.slice(0).forEach(function(i){return i.refresh()}),ec=!1,rt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Nh=1,Rp(!0),rt.forEach(function(i){var s=Bi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Rp(!1),Nh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),st.forEach(function(i){Un(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),r_(If,1),Ql.pause(),ms++,Pn=2,or(2),rt.forEach(function(i){return Un(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Pn=tt.isRefreshing=!1,bs("refresh")},Fh=0,Nl=1,ma,or=function(e){if(e===2||!Pn&&!ec){tt.isUpdating=!0,ma&&ma.update(0);var t=rt.length,n=gn(),i=n-hu>=50,s=t&&rt[0].scroll();if(Nl=Fh>s?-1:1,Pn||(Fh=s),i&&(vi&&!mc&&n-vi>200&&(vi=0,bs("scrollEnd")),jo=hu,hu=n),Nl<0){for(Rn=t;Rn-- >0;)rt[Rn]&&rt[Rn].update(0,i);Nl=1}else for(Rn=0;Rn<t;Rn++)rt[Rn]&&rt[Rn].update(0,i);tt.isUpdating=!1}Ra=0},Bh=[Q0,e_,Of,Nf,ui+pa,ui+ha,ui+da,ui+fa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ol=Bh.concat([ds,ps,"boxSizing","max"+To,"max"+Ff,"position",ui,$t,$t+da,$t+ha,$t+pa,$t+fa]),ob=function(e,t,n){uo(n);var i=e._gsap;if(i.spacerIsNative)uo(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},pu=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Bh.length,o=t.style,a=e.style,l;s--;)l=Bh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Of]=a[Nf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ds]=tc(e,In)+Jt,o[ps]=tc(e,Qt)+Jt,o[$t]=a[ui]=a[e_]=a[Q0]="0",uo(i),a[ds]=a["max"+To]=n[ds],a[ps]=a["max"+Ff]=n[ps],a[$t]=n[$t],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},ab=/([A-Z])/g,uo=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||De.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(ab,"-$1").toLowerCase())}},yl=function(e){for(var t=Ol.length,n=e.style,i=[],s=0;s<t;s++)i.push(Ol[s],n[Ol[s]]);return i.t=e,i},lb=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Fl={left:0,top:0},Pp=function(e,t,n,i,s,o,a,l,c,u,h,d,f,_){Un(e)&&(e=e(l)),Jn(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Il("0"+e.substr(3),n):0));var g=f?f.time():0,m,p,S;if(f&&f.seek(0),isNaN(e)||(e=+e),Qo(e))f&&(e=De.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&Ul(a,n,i,!0);else{Un(t)&&(t=t(l));var v=(e||"0").split(" "),x,A,b,T;S=Bn(t,l)||It,x=tr(S)||{},(!x||!x.left&&!x.top)&&hi(S).display==="none"&&(T=S.style.display,S.style.display="block",x=tr(S),T?S.style.display=T:S.style.removeProperty("display")),A=Il(v[0],x[i.d]),b=Il(v[1]||"0",n),e=x[i.p]-c[i.p]-u+A+s-b,a&&Ul(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(_&&(l[_]=e||-.001,e<0&&(e=0)),o){var R=e+n,M=o._isStart;m="scroll"+i.d2,Ul(o,R,i,M&&R>20||!M&&(h?Math.max(It[m],wi[m]):o.parentNode[m])<=R+1),h&&(c=tr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Jt))}return f&&S&&(m=tr(S),f.seek(d),p=tr(S),f._caScrollDist=m[i.p]-p[i.p],e=e/f._caScrollDist*d),f&&f.seek(g),f?e:Math.round(e)},cb=/(webkit|moz|length|cssText|inset)/i,Lp=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===It){e._stOrig=s.cssText,a=hi(e);for(o in a)!+o&&!cb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;De.core.getCache(e).uncache=1,t.appendChild(e)}},o_=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Ml=function(e,t,n){var i={};i[t.p]="+="+n,De.set(e,i)},Dp=function(e,t){var n=zr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,_={};c=c||n();var g=o_(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=_,_[i]=function(){return g(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){st.cache++,o.tween&&or()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=De.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},on(e,"wheel",n.wheelHandler),tt.isTouch&&on(e,"touchmove",n.wheelHandler),s},tt=function(){function r(t,n){Ks||r.register(De)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Uh(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Zo){this.update=this.refresh=this.kill=Li;return}n=Tp(Jn(n)||Qo(n)||n.nodeType?{trigger:n}:n,vl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,_=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,S=s.onSnapComplete,v=s.once,x=s.snap,A=s.pinReparent,b=s.pinSpacer,T=s.containerAnimation,R=s.fastScrollEnd,M=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?In:Qt,L=!h&&h!==0,N=Bn(n.scroller||ht),k=De.core.getCache(N),X=Ss(N),Y=("pinType"in n?n.pinType:Ir(N,"pinType")||X&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],H=L&&n.toggleActions.split(" "),U="markers"in n?n.markers:vl.markers,V=X?0:parseFloat(hi(N)["border"+y.p2+To])||0,D=this,oe=n.onRefreshInit&&function(){return n.onRefreshInit(D)},Le=QE(N,X,y),Oe=eb(N,X),j=0,ae=0,fe=0,ce=zr(N,y),Me,Ue,Be,ze,re,ne,I,Te,le,P,q,ie,Q,w,E,z,Z,ee,te,pe,de,ye,$e,ue,_e,Ve,He,Re,Je,We,dt,O,xe,J,se,ge,Se,Xe,_t;if(D._startClamp=D._endClamp=!1,D._dir=y,m*=45,D.scroller=N,D.scroll=T?T.time.bind(T):ce,ze=ce(),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(X0=1,n.refreshPriority===-9999&&(ma=D)),k.tweenScroll=k.tweenScroll||{top:Dp(N,Qt),left:Dp(N,In)},D.tweenTo=Me=k.tweenScroll[y.p],D.scrubDuration=function(be){xe=Qo(be)&&be,xe?O?O.duration(be):O=De.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:xe,paused:!0,onComplete:function(){return p&&p(D)}}):(O&&O.progress(1).kill(),O=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(h),We=0,l||(l=i.vars.id)),x&&((!es(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in It.style&&De.set(X?[It,wi]:N,{scrollBehavior:"auto"}),st.forEach(function(be){return Un(be)&&be.target===(X?Nt.scrollingElement||wi:N)&&(be.smooth=!1)}),Be=Un(x.snapTo)?x.snapTo:x.snapTo==="labels"?nb(i):x.snapTo==="labelsDirectional"?ib(i):x.directional!==!1?function(be,Ke){return Bf(x.snapTo)(be,gn()-ae<500?0:Ke.direction)}:De.utils.snap(x.snapTo),J=x.duration||{min:.1,max:2},J=es(J)?ua(J.min,J.max):ua(J,J),se=De.delayedCall(x.delay||xe/2||.1,function(){var be=ce(),Ke=gn()-ae<500,Fe=Me.tween;if((Ke||Math.abs(D.getVelocity())<10)&&!Fe&&!mc&&j!==be){var Ye=(be-ne)/w,Vt=i&&!L?i.totalProgress():Ye,it=Ke?0:(Vt-dt)/(gn()-jo)*1e3||0,Rt=De.utils.clamp(-Ye,1-Ye,Ys(it/2)*it/.185),Zt=Ye+(x.inertia===!1?0:Rt),wt,At,xt=x,Yn=xt.onStart,Lt=xt.onInterrupt,bn=xt.onComplete;if(wt=Be(Zt,D),Qo(wt)||(wt=Zt),At=Math.round(ne+wt*w),be<=I&&be>=ne&&At!==be){if(Fe&&!Fe._initted&&Fe.data<=Ys(At-be))return;x.inertia===!1&&(Rt=wt-Ye),Me(At,{duration:J(Ys(Math.max(Ys(Zt-Vt),Ys(wt-Vt))*.185/it/.05||0)),ease:x.ease||"power3",data:Ys(At-be),onInterrupt:function(){return se.restart(!0)&&Lt&&Lt(D)},onComplete:function(){D.update(),j=ce(),i&&(O?O.resetTo("totalProgress",wt,i._tTime/i._tDur):i.progress(wt)),We=dt=i&&!L?i.totalProgress():D.progress,S&&S(D),bn&&bn(D)}},be,Rt*w,At-be-Rt*w),Yn&&Yn(D,Me.tween)}}else D.isActive&&j!==be&&se.restart(!0)}).pause()),l&&(Oh[l]=D),d=D.trigger=Bn(d||f!==!0&&f),_t=d&&d._gsap&&d._gsap.stRevert,_t&&(_t=_t(D)),f=f===!0?d:Bn(f),Jn(a)&&(a={targets:d,className:a}),f&&(_===!1||_===ui||(_=!_&&f.parentNode&&f.parentNode.style&&hi(f.parentNode).display==="flex"?!1:$t),D.pin=f,Ue=De.core.getCache(f),Ue.spacer?E=Ue.pinState:(b&&(b=Bn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Ue.spacerIsNative=!!b,b&&(Ue.spacerState=yl(b))),Ue.spacer=ee=b||Nt.createElement("div"),ee.classList.add("pin-spacer"),l&&ee.classList.add("pin-spacer-"+l),Ue.pinState=E=yl(f)),n.force3D!==!1&&De.set(f,{force3D:!0}),D.spacer=ee=Ue.spacer,Je=hi(f),ue=Je[_+y.os2],pe=De.getProperty(f),de=De.quickSetter(f,y.a,Jt),pu(f,ee,Je),Z=yl(f)),U){ie=es(U)?Tp(U,wp):wp,P=xl("scroller-start",l,N,y,ie,0),q=xl("scroller-end",l,N,y,ie,0,P),te=P["offset"+y.op.d2];var zt=Bn(Ir(N,"content")||N);Te=this.markerStart=xl("start",l,zt,y,ie,te,0,T),le=this.markerEnd=xl("end",l,zt,y,ie,te,0,T),T&&(Xe=De.quickSetter([Te,le],y.a,Jt)),!Y&&!(Hi.length&&Ir(N,"fixedMarkers")===!0)&&(tb(X?It:N),De.set([P,q],{force3D:!0}),Ve=De.quickSetter(P,y.a,Jt),Re=De.quickSetter(q,y.a,Jt))}if(T){var Ae=T.vars.onUpdate,Ne=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){D.update(0,0,1),Ae&&Ae.apply(T,Ne||[])})}if(D.previous=function(){return rt[rt.indexOf(D)-1]},D.next=function(){return rt[rt.indexOf(D)+1]},D.revert=function(be,Ke){if(!Ke)return D.kill(!0);var Fe=be!==!1||!D.enabled,Ye=_n;Fe!==D.isReverted&&(Fe&&(ge=Math.max(ce(),D.scroll.rec||0),fe=D.progress,Se=i&&i.progress()),Te&&[Te,le,P,q].forEach(function(Vt){return Vt.style.display=Fe?"none":"block"}),Fe&&(_n=D,D.update(Fe)),f&&(!A||!D.isActive)&&(Fe?ob(f,ee,E):pu(f,ee,hi(f),_e)),Fe||D.update(Fe),_n=Ye,D.isReverted=Fe)},D.refresh=function(be,Ke,Fe,Ye){if(!((_n||!D.enabled)&&!Ke)){if(f&&be&&vi){on(r,"scrollEnd",n_);return}!Pn&&oe&&oe(D),_n=D,Me.tween&&!Fe&&(Me.tween.kill(),Me.tween=0),O&&O.pause(),g&&i&&i.revert({kill:!1}).invalidate(),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var Vt=Le(),it=Oe(),Rt=T?T.duration():Bi(N,y),Zt=w<=.01,wt=0,At=Ye||0,xt=es(Fe)?Fe.end:n.end,Yn=n.endTrigger||d,Lt=es(Fe)?Fe.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),bn=D.pinnedContainer=n.pinnedContainer&&Bn(n.pinnedContainer,D),C=d&&Math.max(0,rt.indexOf(D))||0,G=C,$,K,W,he,me,Ee,Pe,qe,je,Ie,Ze,gt,yt;for(U&&es(Fe)&&(gt=De.getProperty(P,y.p),yt=De.getProperty(q,y.p));G--;)Ee=rt[G],Ee.end||Ee.refresh(0,1)||(_n=D),Pe=Ee.pin,Pe&&(Pe===d||Pe===f||Pe===bn)&&!Ee.isReverted&&(Ie||(Ie=[]),Ie.unshift(Ee),Ee.revert(!0,!0)),Ee!==rt[G]&&(C--,G--);for(Un(Lt)&&(Lt=Lt(D)),Lt=Mp(Lt,"start",D),ne=Pp(Lt,d,Vt,y,ce(),Te,P,D,it,V,Y,Rt,T,D._startClamp&&"_startClamp")||(f?-.001:0),Un(xt)&&(xt=xt(D)),Jn(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(Jn(Lt)?Lt.split(" ")[0]:"")+xt:(wt=Il(xt.substr(2),Vt),xt=Jn(Lt)?Lt:(T?De.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,ne):ne)+wt,Yn=d)),xt=Mp(xt,"end",D),I=Math.max(ne,Pp(xt||(Yn?"100% 0":Rt),Yn,Vt,y,ce()+wt,le,q,D,it,V,Y,Rt,T,D._endClamp&&"_endClamp"))||-.001,wt=0,G=C;G--;)Ee=rt[G],Pe=Ee.pin,Pe&&Ee.start-Ee._pinPush<=ne&&!T&&Ee.end>0&&($=Ee.end-(D._startClamp?Math.max(0,Ee.start):Ee.start),(Pe===d&&Ee.start-Ee._pinPush<ne||Pe===bn)&&isNaN(Lt)&&(wt+=$*(1-Ee.progress)),Pe===f&&(At+=$));if(ne+=wt,I+=wt,D._startClamp&&(D._startClamp+=wt),D._endClamp&&!Pn&&(D._endClamp=I||-.001,I=Math.min(I,Bi(N,y))),w=I-ne||(ne-=.01)&&.001,Zt&&(fe=De.utils.clamp(0,1,De.utils.normalize(ne,I,ge))),D._pinPush=At,Te&&wt&&($={},$[y.a]="+="+wt,bn&&($[y.p]="-="+ce()),De.set([Te,le],$)),f&&!(Nh&&D.end>=Bi(N,y)))$=hi(f),he=y===Qt,W=ce(),ye=parseFloat(pe(y.a))+At,!Rt&&I>1&&(Ze=(X?Nt.scrollingElement||wi:N).style,Ze={style:Ze,value:Ze["overflow"+y.a.toUpperCase()]},X&&hi(It)["overflow"+y.a.toUpperCase()]!=="scroll"&&(Ze.style["overflow"+y.a.toUpperCase()]="scroll")),pu(f,ee,$),Z=yl(f),K=tr(f,!0),qe=Y&&zr(N,he?In:Qt)(),_?(_e=[_+y.os2,w+At+Jt],_e.t=ee,G=_===$t?tc(f,y)+w+At:0,G&&(_e.push(y.d,G+Jt),ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=G+Jt)),uo(_e),bn&&rt.forEach(function(qt){qt.pin===bn&&qt.vars.pinSpacing!==!1&&(qt._subPinOffset=!0)}),Y&&ce(ge)):(G=tc(f,y),G&&ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=G+Jt)),Y&&(me={top:K.top+(he?W-ne:qe)+Jt,left:K.left+(he?qe:W-ne)+Jt,boxSizing:"border-box",position:"fixed"},me[ds]=me["max"+To]=Math.ceil(K.width)+Jt,me[ps]=me["max"+Ff]=Math.ceil(K.height)+Jt,me[ui]=me[ui+da]=me[ui+ha]=me[ui+pa]=me[ui+fa]="0",me[$t]=$[$t],me[$t+da]=$[$t+da],me[$t+ha]=$[$t+ha],me[$t+pa]=$[$t+pa],me[$t+fa]=$[$t+fa],z=lb(E,me,A),Pn&&ce(0)),i?(je=i._initted,cu(1),i.render(i.duration(),!0,!0),$e=pe(y.a)-ye+w+At,He=Math.abs(w-$e)>1,Y&&He&&z.splice(z.length-2,2),i.render(0,!0,!0),je||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),cu(0)):$e=w,Ze&&(Ze.value?Ze.style["overflow"+y.a.toUpperCase()]=Ze.value:Ze.style.removeProperty("overflow-"+y.a));else if(d&&ce()&&!T)for(K=d.parentNode;K&&K!==It;)K._pinOffset&&(ne-=K._pinOffset,I-=K._pinOffset),K=K.parentNode;Ie&&Ie.forEach(function(qt){return qt.revert(!1,!0)}),D.start=ne,D.end=I,ze=re=Pn?ge:ce(),!T&&!Pn&&(ze<ge&&ce(ge),D.scroll.rec=0),D.revert(!1,!0),ae=gn(),se&&(j=-1,se.restart(!0)),_n=0,i&&L&&(i._initted||Se)&&i.progress()!==Se&&i.progress(Se||0,!0).render(i.time(),!0,!0),(Zt||fe!==D.progress||T||g)&&(i&&!L&&i.totalProgress(T&&ne<-.001&&!fe?De.utils.normalize(ne,I,0):fe,!0),D.progress=Zt||(ze-ne)/w===fe?0:fe),f&&_&&(ee._pinOffset=Math.round(D.progress*$e)),O&&O.invalidate(),isNaN(gt)||(gt-=De.getProperty(P,y.p),yt-=De.getProperty(q,y.p),Ml(P,y,gt),Ml(Te,y,gt-(Ye||0)),Ml(q,y,yt),Ml(le,y,yt-(Ye||0))),Zt&&!Pn&&D.update(),u&&!Pn&&!Q&&(Q=!0,u(D),Q=!1)}},D.getVelocity=function(){return(ce()-re)/(gn()-jo)*1e3||0},D.endAnimation=function(){Go(D.callbackAnimation),i&&(O?O.progress(1):i.paused()?L||Go(i,D.direction<0,1):Go(i,i.reversed()))},D.labelToScroll=function(be){return i&&i.labels&&(ne||D.refresh()||ne)+i.labels[be]/i.duration()*w||0},D.getTrailing=function(be){var Ke=rt.indexOf(D),Fe=D.direction>0?rt.slice(0,Ke).reverse():rt.slice(Ke+1);return(Jn(be)?Fe.filter(function(Ye){return Ye.vars.preventOverlaps===be}):Fe).filter(function(Ye){return D.direction>0?Ye.end<=ne:Ye.start>=I})},D.update=function(be,Ke,Fe){if(!(T&&!Fe&&!be)){var Ye=Pn===!0?ge:D.scroll(),Vt=be?0:(Ye-ne)/w,it=Vt<0?0:Vt>1?1:Vt||0,Rt=D.progress,Zt,wt,At,xt,Yn,Lt,bn,C;if(Ke&&(re=ze,ze=T?ce():Ye,x&&(dt=We,We=i&&!L?i.totalProgress():it)),m&&f&&!_n&&!pl&&vi&&(!it&&ne<Ye+(Ye-re)/(gn()-jo)*m?it=1e-4:it===1&&I>Ye+(Ye-re)/(gn()-jo)*m&&(it=.9999)),it!==Rt&&D.enabled){if(Zt=D.isActive=!!it&&it<1,wt=!!Rt&&Rt<1,Lt=Zt!==wt,Yn=Lt||!!it!=!!Rt,D.direction=it>Rt?1:-1,D.progress=it,Yn&&!_n&&(At=it&&!Rt?0:it===1?1:Rt===1?2:3,L&&(xt=!Lt&&H[At+1]!=="none"&&H[At+1]||H[At],C=i&&(xt==="complete"||xt==="reset"||xt in i))),M&&(Lt||C)&&(C||h||!i)&&(Un(M)?M(D):D.getTrailing(M).forEach(function(W){return W.endAnimation()})),L||(O&&!_n&&!pl?(O._dp._time-O._start!==O._time&&O.render(O._dp._time-O._start),O.resetTo?O.resetTo("totalProgress",it,i._tTime/i._tDur):(O.vars.totalProgress=it,O.invalidate().restart())):i&&i.totalProgress(it,!!(_n&&(ae||be)))),f){if(be&&_&&(ee.style[_+y.os2]=ue),!Y)de(Jo(ye+$e*it));else if(Yn){if(bn=!be&&it>Rt&&I+1>Ye&&Ye+1>=Bi(N,y),A)if(!be&&(Zt||bn)){var G=tr(f,!0),$=Ye-ne;Lp(f,It,G.top+(y===Qt?$:0)+Jt,G.left+(y===Qt?0:$)+Jt)}else Lp(f,ee);uo(Zt||bn?z:Z),He&&it<1&&Zt||de(ye+(it===1&&!bn?$e:0))}}x&&!Me.tween&&!_n&&!pl&&se.restart(!0),a&&(Lt||v&&it&&(it<1||!uu))&&Ca(a.targets).forEach(function(W){return W.classList[Zt||v?"add":"remove"](a.className)}),o&&!L&&!be&&o(D),Yn&&!_n?(L&&(C&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),o&&o(D)),(Lt||!uu)&&(c&&Lt&&fu(D,c),F[At]&&fu(D,F[At]),v&&(it===1?D.kill(!1,1):F[At]=0),Lt||(At=it===1?1:3,F[At]&&fu(D,F[At]))),R&&!Zt&&Math.abs(D.getVelocity())>(Qo(R)?R:2500)&&(Go(D.callbackAnimation),O?O.progress(1):Go(i,xt==="reverse"?1:!it,1))):L&&o&&!_n&&o(D)}if(Re){var K=T?Ye/T.duration()*(T._caScrollDist||0):Ye;Ve(K+(P._isFlipped?1:0)),Re(K)}Xe&&Xe(-Ye/T.duration()*(T._caScrollDist||0))}},D.enable=function(be,Ke){D.enabled||(D.enabled=!0,on(N,"resize",ea),X||on(N,"scroll",$s),oe&&on(r,"refreshInit",oe),be!==!1&&(D.progress=fe=0,ze=re=j=ce()),Ke!==!1&&D.refresh())},D.getTween=function(be){return be&&Me?Me.tween:O},D.setPositions=function(be,Ke,Fe,Ye){if(T){var Vt=T.scrollTrigger,it=T.duration(),Rt=Vt.end-Vt.start;be=Vt.start+Rt*be/it,Ke=Vt.start+Rt*Ke/it}D.refresh(!1,!1,{start:Sp(be,Fe&&!!D._startClamp),end:Sp(Ke,Fe&&!!D._endClamp)},Ye),D.update()},D.adjustPinSpacing=function(be){if(_e&&be){var Ke=_e.indexOf(y.d)+1;_e[Ke]=parseFloat(_e[Ke])+be+Jt,_e[1]=parseFloat(_e[1])+be+Jt,uo(_e)}},D.disable=function(be,Ke){if(D.enabled&&(be!==!1&&D.revert(!0,!0),D.enabled=D.isActive=!1,Ke||O&&O.pause(),ge=0,Ue&&(Ue.uncache=1),oe&&sn(r,"refreshInit",oe),se&&(se.pause(),Me.tween&&Me.tween.kill()&&(Me.tween=0)),!X)){for(var Fe=rt.length;Fe--;)if(rt[Fe].scroller===N&&rt[Fe]!==D)return;sn(N,"resize",ea),X||sn(N,"scroll",$s)}},D.kill=function(be,Ke){D.disable(be,Ke),O&&!Ke&&O.kill(),l&&delete Oh[l];var Fe=rt.indexOf(D);Fe>=0&&rt.splice(Fe,1),Fe===Rn&&Nl>0&&Rn--,Fe=0,rt.forEach(function(Ye){return Ye.scroller===D.scroller&&(Fe=1)}),Fe||Pn||(D.scroll.rec=0),i&&(i.scrollTrigger=null,be&&i.revert({kill:!1}),Ke||i.kill()),Te&&[Te,le,P,q].forEach(function(Ye){return Ye.parentNode&&Ye.parentNode.removeChild(Ye)}),ma===D&&(ma=0),f&&(Ue&&(Ue.uncache=1),Fe=0,rt.forEach(function(Ye){return Ye.pin===f&&Fe++}),Fe||(Ue.spacer=0)),n.onKill&&n.onKill(D)},rt.push(D),D.enable(!1,!1),_t&&_t(D),i&&i.add&&!w){var Qe=D.update;D.update=function(){D.update=Qe,ne||I||D.refresh()},De.delayedCall(.01,D.update),w=.01,ne=I=0}else D.refresh();f&&sb()},r.register=function(n){return Ks||(De=n||j0(),K0()&&window.document&&r.enable(),Ks=Zo),Ks},r.defaults=function(n){if(n)for(var i in n)vl[i]=n[i];return vl},r.disable=function(n,i){Zo=0,rt.forEach(function(o){return o[i?"kill":"disable"](n)}),sn(ht,"wheel",$s),sn(Nt,"scroll",$s),clearInterval(dl),sn(Nt,"touchcancel",Li),sn(It,"touchstart",Li),_l(sn,Nt,"pointerdown,touchstart,mousedown",Ep),_l(sn,Nt,"pointerup,touchend,mouseup",bp),Ql.kill(),ml(sn);for(var s=0;s<st.length;s+=3)gl(sn,st[s],st[s+1]),gl(sn,st[s],st[s+2])},r.enable=function(){if(ht=window,Nt=document,wi=Nt.documentElement,It=Nt.body,De&&(Ca=De.utils.toArray,ua=De.utils.clamp,Uh=De.core.context||Li,cu=De.core.suppressOverwrites||Li,If=ht.history.scrollRestoration||"auto",Fh=ht.pageYOffset,De.core.globals("ScrollTrigger",r),It)){Zo=1,co=document.createElement("div"),co.style.height="100vh",co.style.position="absolute",s_(),JE(),Wt.register(De),r.isTouch=Wt.isTouch,yr=Wt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ih=Wt.isTouch===1,on(ht,"wheel",$s),W0=[ht,Nt,wi,It],De.matchMedia?(r.matchMedia=function(l){var c=De.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},De.addEventListener("matchMediaInit",function(){return zf()}),De.addEventListener("matchMediaRevert",function(){return i_()}),De.addEventListener("matchMedia",function(){os(0,1),bs("matchMedia")}),De.matchMedia("(orientation: portrait)",function(){return du(),du})):console.warn("Requires GSAP 3.11.0 or later"),du(),on(Nt,"scroll",$s);var n=It.style,i=n.borderTopStyle,s=De.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=tr(It),Qt.m=Math.round(o.top+Qt.sc())||0,In.m=Math.round(o.left+In.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),dl=setInterval(Ap,250),De.delayedCall(.5,function(){return pl=0}),on(Nt,"touchcancel",Li),on(It,"touchstart",Li),_l(on,Nt,"pointerdown,touchstart,mousedown",Ep),_l(on,Nt,"pointerup,touchend,mouseup",bp),Dh=De.utils.checkPrefix("transform"),Ol.push(Dh),Ks=gn(),Ql=De.delayedCall(.2,os).pause(),js=[Nt,"visibilitychange",function(){var l=ht.innerWidth,c=ht.innerHeight;Nt.hidden?(xp=l,yp=c):(xp!==l||yp!==c)&&ea()},Nt,"DOMContentLoaded",os,ht,"load",os,ht,"resize",ea],ml(on),rt.forEach(function(l){return l.enable(0,1)}),a=0;a<st.length;a+=3)gl(sn,st[a],st[a+1]),gl(sn,st[a],st[a+2])}},r.config=function(n){"limitCallbacks"in n&&(uu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(dl)||(dl=i)&&setInterval(Ap,i),"ignoreMobileResize"in n&&(Ih=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ml(sn)||ml(on,n.autoRefreshEvents||"none"),q0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Bn(n),o=st.indexOf(s),a=Ss(s);~o&&st.splice(o,a?6:2),i&&(a?Hi.unshift(ht,i,It,i,wi,i):Hi.unshift(s,i))},r.clearMatchMedia=function(n){rt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Jn(n)?Bn(n):n).getBoundingClientRect(),a=o[s?ds:ps]*i||0;return s?o.right-a>0&&o.left+a<ht.innerWidth:o.bottom-a>0&&o.top+a<ht.innerHeight},r.positionInViewport=function(n,i,s){Jn(n)&&(n=Bn(n));var o=n.getBoundingClientRect(),a=o[s?ds:ps],l=i==null?a/2:i in nc?nc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ht.innerWidth:(o.top+l)/ht.innerHeight},r.killAll=function(n){if(rt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Es.killAll||[];Es={},i.forEach(function(s){return s()})}},r}();tt.version="3.12.5";tt.saveStyles=function(r){return r?Ca(r).forEach(function(e){if(e&&e.style){var t=Zn.indexOf(e);t>=0&&Zn.splice(t,5),Zn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),De.core.getCache(e),Uh())}}):Zn};tt.revert=function(r,e){return zf(!r,e)};tt.create=function(r,e){return new tt(r,e)};tt.refresh=function(r){return r?ea():(Ks||tt.register())&&os(!0)};tt.update=function(r){return++st.cache&&or(r===!0?2:0)};tt.clearScrollMemory=r_;tt.maxScroll=function(r,e){return Bi(r,e?In:Qt)};tt.getScrollFunc=function(r,e){return zr(Bn(r),e?In:Qt)};tt.getById=function(r){return Oh[r]};tt.getAll=function(){return rt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};tt.isScrolling=function(){return!!vi};tt.snapDirectional=Bf;tt.addEventListener=function(r,e){var t=Es[r]||(Es[r]=[]);~t.indexOf(e)||t.push(e)};tt.removeEventListener=function(r,e){var t=Es[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};tt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=De.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(_){h.length||f.restart(!0),h.push(_.trigger),d.push(_),s<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Un(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Un(s)&&(s=s(),on(tt,"refresh",function(){return s=e.batchMax()})),Ca(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(tt.create(c))}),t};var Ip=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},mu=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Wt.isTouch?" pinch-zoom":""):"none",e===wi&&r(It,t)},Sl={auto:1,scroll:1},ub=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||De.core.getCache(s),a=gn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==It&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Sl[(l=hi(s)).overflowY]||Sl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ss(s)&&(Sl[(l=hi(s)).overflowY]||Sl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},a_=function(e,t,n,i){return Wt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&ub,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&on(Nt,Wt.eventTypes[0],Np,!1,!0)},onDisable:function(){return sn(Nt,Wt.eventTypes[0],Np,!0)}})},hb=/(input|label|select|textarea)/i,Up,Np=function(e){var t=hb.test(e.target.tagName);(t||Up)&&(e._gsapAllow=!0,Up=t)},fb=function(e){es(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Bn(e.target)||wi,u=De.core.globals().ScrollSmoother,h=u&&u.get(),d=yr&&(e.content&&Bn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=zr(c,Qt),_=zr(c,In),g=1,m=(Wt.isTouch&&ht.visualViewport?ht.visualViewport.scale*ht.visualViewport.width:ht.outerWidth)/ht.innerWidth,p=0,S=Un(i)?function(){return i(a)}:function(){return i||2.8},v,x,A=a_(c,e.type,!0,s),b=function(){return x=!1},T=Li,R=Li,M=function(){l=Bi(c,Qt),R=ua(yr?1:0,l),n&&(T=ua(0,Bi(c,In))),v=ms},y=function(){d._gsap.y=Jo(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},L=function(){if(x){requestAnimationFrame(b);var U=Jo(a.deltaY/2),V=R(f.v-U);if(d&&V!==f.v+f.offset){f.offset=V-f.v;var D=Jo((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",d._gsap.y=D+"px",f.cacheID=st.cache,or()}return!0}f.offset&&y(),x=!0},N,k,X,Y,F=function(){M(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return d&&De.set(d,{y:"+=0"}),e.ignoreCheck=function(H){return yr&&H.type==="touchmove"&&L()||g>1.05&&H.type!=="touchstart"||a.isGesturing||H.touches&&H.touches.length>1},e.onPress=function(){x=!1;var H=g;g=Jo((ht.visualViewport&&ht.visualViewport.scale||1)/m),N.pause(),H!==g&&mu(c,g>1.01?!0:n?!1:"x"),k=_(),X=f(),M(),v=ms},e.onRelease=e.onGestureStart=function(H,U){if(f.offset&&y(),!U)Y.restart(!0);else{st.cache++;var V=S(),D,oe;n&&(D=_(),oe=D+V*.05*-H.velocityX/.227,V*=Ip(_,D,oe,Bi(c,In)),N.vars.scrollX=T(oe)),D=f(),oe=D+V*.05*-H.velocityY/.227,V*=Ip(f,D,oe,Bi(c,Qt)),N.vars.scrollY=R(oe),N.invalidate().duration(V).play(.01),(yr&&N.vars.scrollY>=l||D>=l-1)&&De.to({},{onUpdate:F,duration:V})}o&&o(H)},e.onWheel=function(){N._ts&&N.pause(),gn()-p>1e3&&(v=0,p=gn())},e.onChange=function(H,U,V,D,oe){if(ms!==v&&M(),U&&n&&_(T(D[2]===U?k+(H.startX-H.x):_()+U-D[1])),V){f.offset&&y();var Le=oe[2]===V,Oe=Le?X+H.startY-H.y:f()+V-oe[1],j=R(Oe);Le&&Oe!==j&&(X+=j-Oe),f(j)}(V||U)&&or()},e.onEnable=function(){mu(c,n?!1:"x"),tt.addEventListener("refresh",F),on(ht,"resize",F),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),A.enable()},e.onDisable=function(){mu(c,!0),sn(ht,"resize",F),tt.removeEventListener("refresh",F),A.kill()},e.lockAxis=e.lockAxis!==!1,a=new Wt(e),a.iOS=yr,yr&&!f()&&f(1),yr&&De.ticker.add(Li),Y=a._dc,N=De.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:o_(f,f(),function(){return N.pause()})},onUpdate:or,onComplete:Y.vars.onComplete}),a};tt.sort=function(r){return rt.sort(r||function(e,t){return(e.vars.refreshPriority||0)*-1e6+e.start-(t.start+(t.vars.refreshPriority||0)*-1e6)})};tt.observe=function(r){return new Wt(r)};tt.normalizeScroll=function(r){if(typeof r>"u")return Cn;if(r===!0&&Cn)return Cn.enable();if(r===!1){Cn&&Cn.kill(),Cn=r;return}var e=r instanceof Wt?r:fb(r);return Cn&&Cn.target===e.target&&Cn.kill(),Ss(e.target)&&(Cn=e),e};tt.core={_getVelocityProp:Lh,_inputObserver:a_,_scrollers:st,_proxies:Hi,bridge:{ss:function(){vi||bs("scrollStart"),vi=gn()},ref:function(){return _n}}};j0()&&De.registerPlugin(tt);var db="1.1.18";function l_(r,e,t){return Math.max(r,Math.min(e,t))}function pb(r,e,t){return(1-t)*r+t*e}function mb(r,e,t,n){return pb(r,e,1-Math.exp(-t*n))}function _b(r,e){return(r%e+e)%e}var gb=class{constructor(){Ge(this,"isRunning",!1);Ge(this,"value",0);Ge(this,"from",0);Ge(this,"to",0);Ge(this,"currentTime",0);Ge(this,"lerp");Ge(this,"duration");Ge(this,"easing");Ge(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=l_(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=mb(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function vb(r,e){let t;return function(...n){let i=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(i,n)},e)}}var xb=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Ge(this,"width",0);Ge(this,"height",0);Ge(this,"scrollHeight",0);Ge(this,"scrollWidth",0);Ge(this,"debouncedResize");Ge(this,"wrapperResizeObserver");Ge(this,"contentResizeObserver");Ge(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ge(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ge(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=vb(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},c_=class{constructor(){Ge(this,"events",{})}emit(r,...e){var n;let t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){var t;return(t=this.events[r])!=null&&t.push(e)||(this.events[r]=[e]),()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}},Op=100/6,vr={passive:!1},yb=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Ge(this,"touchStart",{x:0,y:0});Ge(this,"lastDelta",{x:0,y:0});Ge(this,"window",{width:0,height:0});Ge(this,"emitter",new c_);Ge(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Ge(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Ge(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Ge(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=n===1?Op:n===2?this.window.width:1,s=n===1?Op:n===2?this.window.height:1;e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});Ge(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vr),this.element.addEventListener("touchstart",this.onTouchStart,vr),this.element.addEventListener("touchmove",this.onTouchMove,vr),this.element.addEventListener("touchend",this.onTouchEnd,vr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,vr),this.element.removeEventListener("touchstart",this.onTouchStart,vr),this.element.removeEventListener("touchmove",this.onTouchMove,vr),this.element.removeEventListener("touchend",this.onTouchEnd,vr)}},Mb=class{constructor({wrapper:r=window,content:e=document.documentElement,eventsTarget:t=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=A=>Math.min(1,1.001-Math.pow(2,-10*A)),lerp:c=.1,infinite:u=!1,orientation:h="vertical",gestureOrientation:d="vertical",touchMultiplier:f=1,wheelMultiplier:_=1,autoResize:g=!0,prevent:m,virtualScroll:p,overscroll:S=!0,autoRaf:v=!1,__experimental__naiveDimensions:x=!1}={}){Ge(this,"_isScrolling",!1);Ge(this,"_isStopped",!1);Ge(this,"_isLocked",!1);Ge(this,"_preventNextNativeScrollEvent",!1);Ge(this,"_resetVelocityTimeout",null);Ge(this,"__rafID",null);Ge(this,"isTouching");Ge(this,"time",0);Ge(this,"userData",{});Ge(this,"lastVelocity",0);Ge(this,"velocity",0);Ge(this,"direction",0);Ge(this,"options");Ge(this,"targetScroll");Ge(this,"animatedScroll");Ge(this,"animate",new gb);Ge(this,"emitter",new c_);Ge(this,"dimensions");Ge(this,"virtualScroll");Ge(this,"onPointerDown",r=>{r.button===1&&this.reset()});Ge(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;const{deltaX:e,deltaY:t,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const l=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));const u=this.options.prevent;if(c.find(m=>{var p,S,v;return m instanceof HTMLElement&&(typeof u=="function"&&(u==null?void 0:u(m))||((p=m.hasAttribute)==null?void 0:p.call(m,"data-lenis-prevent"))||i&&((S=m.hasAttribute)==null?void 0:S.call(m,"data-lenis-prevent-touch"))||s&&((v=m.hasAttribute)==null?void 0:v.call(m,"data-lenis-prevent-wheel")))}))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=t;this.options.gestureOrientation==="both"?d=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(d=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.preventDefault();const f=i&&this.options.syncTouch,g=i&&n.type==="touchend"&&Math.abs(d)>5;g&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:g?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ge(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Ge(this,"raf",r=>{const e=r-(this.time||r);this.time=r,this.animate.advance(e*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=db,(!r||r===document.documentElement||r===document.body)&&(r=window),this.options={wrapper:r,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:d,orientation:h,touchMultiplier:f,wheelMultiplier:_,autoResize:g,prevent:m,virtualScroll:p,overscroll:S,autoRaf:v,__experimental__naiveDimensions:x},this.dimensions=new xb(r,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new yb(t,{touchMultiplier:f,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,e){return this.emitter.on(r,e)}off(r,e){return this.emitter.off(r,e)}setScroll(r){this.isHorizontal?this.rootElement.scrollLeft=r:this.rootElement.scrollTop=r}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:e=0,immediate:t=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:h}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let d;if(typeof r=="string"?d=document.querySelector(r):r instanceof HTMLElement&&(r!=null&&r.nodeType)&&(d=r),d){if(this.options.wrapper!==window){const _=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?_.left:_.top}const f=d.getBoundingClientRect();r=(this.isHorizontal?f.left:f.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=e,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=l_(0,r,this.limit),r===this.targetScroll){a==null||a(this),l==null||l(this);return}if(this.userData=h??{},t){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l==null||l(this),this.userData={};return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a==null||a(this)},onUpdate:(d,f)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),u&&(this.targetScroll=d),f||this.emit(),f&&(this.reset(),this.emit(),l==null||l(this),this.userData={},this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?_b(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};Dr.registerPlugin(tt);const Sb=["formado","llenado","sellado","contact"],Fp=["formado","llenado","machines","sellado","contact"];function Eb(r,{light:e,lite:t=!1,onProgress:n}={}){let i=null;if(!e&&!t&&(i=new Mb({lerp:.09}),i.on("scroll",tt.update),Dr.ticker.add(o=>i.raf(o*1e3)),Dr.ticker.lagSmoothing(0)),Sb.forEach((o,a)=>{const l=document.getElementById(o);l&&tt.create({trigger:l,start:"top 60%",end:"bottom 40%",onToggle:c=>{c.isActive?(document.body.dataset.ch=String(a+1),document.querySelectorAll(".hmi-nav button").forEach(u=>u.classList.toggle("on",u.dataset.go===o))):a===0&&c.direction<0&&(document.body.dataset.ch="0",document.querySelectorAll(".hmi-nav button").forEach(u=>u.classList.remove("on")))}})}),r){const o=r.cam,a=l=>({px:l.p[0],py:l.p[1],pz:l.p[2],lx:l.l[0],ly:l.l[1],lz:l.l[2],ease:"power1.inOut"});Fp.forEach((l,c)=>{const u=document.getElementById(l);if(!u)return;const h=c===0?Qi.hero:Qi[Fp[c-1]];Dr.fromTo(o,a(h),{...a(Qi[l]),immediateRender:!1,scrollTrigger:{trigger:u,start:"top bottom",end:"top 25%",scrub:e?!0:1.2}})})}return r!=null&&r.setJump&&tt.create({trigger:"#contact",start:"top 80%",end:"top 30%",scrub:e?!0:.6,onUpdate:o=>r.setJump(o.progress)}),n&&tt.create({start:0,end:"max",onUpdate:o=>n(o.progress)}),{lenis:i,goTo:o=>{const a=document.getElementById(o);a&&(i?i.scrollTo(a,{offset:-60,duration:1.6}):a.scrollIntoView())},refresh:()=>tt.refresh()}}const Ti=1,_u=(r,e,t=Ti)=>{const n=(90-r)*Math.PI/180,i=(e+180)*Math.PI/180;return new B(-t*Math.sin(n)*Math.cos(i),t*Math.cos(n),t*Math.sin(n)*Math.sin(i))},Bp=[39.3,-2.6];function bb(r,e,t,{light:n=!1,onPick:i=null}={}){let s;try{s=new ef({canvas:r,antialias:!0,alpha:!0})}catch{return r.style.display="none",null}s.setPixelRatio(Math.min(devicePixelRatio||1,2));const o=new lc,a=new Ln(32,1,.1,50);a.position.set(0,.4,4.4),a.lookAt(0,0,0);const l=new pi;o.add(l);const c=2600,u=new Float32Array(c*3);for(let F=0;F<c;F++){const H=1-F/(c-1)*2,U=Math.sqrt(1-H*H),V=F*2.39996323;u.set([Math.cos(V)*U*Ti,H*Ti,Math.sin(V)*U*Ti],F*3)}const h=new Xt;h.setAttribute("position",new Hn(u,3)),l.add(new ah(h,new rf({color:7041659,size:.018,sizeAttenuation:!0}))),l.add(new lt(new zi(Ti*.985,48,32),new Di({color:921619,transparent:!0,opacity:.85})));const d=new lt(new ff(Ti*1.18,.003,6,120),new Di({color:3817286}));d.rotation.x=Math.PI/2.2,o.add(d);const f=new lt(new zi(.028,16,12),new Di({color:15321482}));f.position.copy(_u(...Bp,Ti*1.01)),l.add(f);const _={},g=new Di({color:15527664}),m=new Di({color:16731904});for(const[F,[H,U]]of Object.entries(e)){const V=new lt(new zi(.026,16,12),g);V.position.copy(_u(H,U,Ti*1.02)),V.userData.code=F;const D=new lt(new hf(.04,.05,32),new Di({color:16731904,transparent:!0,opacity:0,side:fi}));D.position.copy(V.position),D.lookAt(new B(0,0,0)),D.userData.halo=!0,l.add(V,D),_[F]={m:V,halo:D,arc:null}}const p=new nf({color:16731904,transparent:!0,opacity:.85});function S(F){const H=_[F];if(H){if(H.m.material=m,H.halo.material.opacity=.9,!H.arc){const U=_u(...Bp,Ti),V=H.m.position.clone().setLength(Ti),D=U.clone().add(V).multiplyScalar(.5);D.setLength(Ti+.25+U.distanceTo(V)*.35);const oe=new Tm(U,D,V).getPoints(48);H.arc=new Mm(new Xt().setFromPoints(oe),p),l.add(H.arc)}H.flash=1}}function v(F){const H=_[F];H&&(H.m.material=g,H.halo.material.opacity=0,H.arc&&(l.remove(H.arc),H.arc.geometry.dispose(),H.arc=null))}Object.keys(_).forEach(F=>t.has(F)&&S(F)),t.on((F,H,U)=>U===!1?v(F):S(F));const x=new Im,A=new ve;let b=-.6,T=.35,R=null,M=0;r.addEventListener("pointerdown",F=>{var H;R={x:F.clientX,y:F.clientY,ry:b,rx:T},M=0,(H=r.setPointerCapture)==null||H.call(r,F.pointerId),r.style.cursor="grabbing"}),r.addEventListener("pointermove",F=>{if(!R)return;const H=F.clientX-R.x,U=F.clientY-R.y;M=Math.max(M,Math.abs(H)+Math.abs(U)),b=R.ry+H*.008,T=Math.max(-1,Math.min(1,R.rx+U*.006))}),r.addEventListener("pointerup",F=>{r.style.cursor="grab";const H=R;if(R=null,!H||M>6)return;const U=r.getBoundingClientRect();A.set((F.clientX-U.left)/U.width*2-1,-((F.clientY-U.top)/U.height)*2+1),x.setFromCamera(A,a);const V=x.intersectObjects(Object.values(_).map(D=>D.m))[0];V&&(i?i(V.object.userData.code):t.toggle(V.object.userData.code))});let y=null;function L(F){if(!_[F])return;const[U,V]=e[F];y={y:-(V+90)*Math.PI/180,x:U*Math.PI/180*.8}}function N(){const F=r.getBoundingClientRect();F.width&&(s.setSize(F.width,F.height,!1),a.aspect=F.width/F.height,a.updateProjectionMatrix())}new ResizeObserver(N).observe(r),N();let k=!1;new IntersectionObserver(([F])=>{k=F.isIntersecting}).observe(r);let X=!1;const Y=new pf;return s.setAnimationLoop(()=>{const F=Math.min(Y.getDelta(),.05);if(!(!k||X)){if(y){const H=(y.y-b)%(Math.PI*2);b+=((H+Math.PI*3)%(Math.PI*2)-Math.PI)*.08,T+=(y.x-T)*.08,Math.abs(y.x-T)<.002&&(y=null)}else!R&&!n&&(b+=F*.12);l.rotation.set(T,b,0);for(const H of Object.values(_))if(H.flash>0){H.flash=Math.max(0,H.flash-F*1.2);const U=1+H.flash*2.5;H.halo.scale.set(U,U,U)}s.render(o,a)}}),{focus:L,setPaused:F=>{X=F}}}const Tb={F:["11111","10000","10000","11110","10000","10000","10000"],".":["00000","00000","00000","00000","00000","01100","01100"],P:["11110","10001","10001","11110","10000","10000","10000"],L:["10000","10000","10000","10000","10000","10000","11111"],A:["01110","10001","10001","11111","10001","10001","10001"],Z:["11111","00001","00010","00100","01000","10000","11111"]};function wb(r){const e=[];return[...r].forEach((t,n)=>{const i=Tb[t];i&&i.forEach((s,o)=>[...s].forEach((a,l)=>{a==="1"&&e.push([n*6+l,o])}))}),{cells:e,cols:r.length*6-1,rows:7}}function Ab(r,e,{light:t=!1}={}){const n=document.createElement("canvas");n.className="pills-canvas",r.appendChild(n);let i;try{i=new ef({canvas:n,antialias:!0,alpha:!0})}catch{return n.remove(),null}i.setPixelRatio(Math.min(devicePixelRatio||1,2)),i.toneMapping=Gh;const s=new lc,o=new Ln(30,1,.1,100);s.add(new Lm(16777215,2236962,1.1));const a=new fh(16777215,2.4);a.position.set(-3,6,8),s.add(a);const{cells:l,cols:c,rows:u}=wb(e),h=.34,d=c*h,f=u*h,_=new lt(new di(d+.5,f+.5,.04),new pt({color:14278114,metalness:1,roughness:.28}));s.add(_);const g=new Hl(new zi(.13,16,10,0,Math.PI*2,0,Math.PI/2),new pt({color:13621470,transparent:!0,opacity:.22,roughness:.1}),c*u),m=new vt,p=new vs,S=new vs().setFromEuler(new ri(Math.PI/2,0,0)),v=new B,x=new B(1,.55,1);let A=0;for(let U=0;U<u;U++)for(let V=0;V<c;V++)m.compose(v.set(V*h-d/2+h/2,f/2-U*h-h/2,.02),S,x),g.setMatrixAt(A++,m);s.add(g);const b=new Hl(new cf(.075,.1,6,14),new pt({color:16731904,roughness:.35,emissive:4198400}),l.length);s.add(b);const T=l.map(([U,V])=>({bx:U*h-d/2+h/2,by:f/2-V*h-h/2,z:.03,vz:0,out:!1,t:0,vy:0,py:0,rot:0})),R=new ve(9,9),M=new Im,y=new Mr(new B(0,0,1),0),L=new B;let N=!1;const k=U=>{const V=n.getBoundingClientRect();R.set((U.clientX-V.left)/V.width*2-1,-((U.clientY-V.top)/V.height)*2+1),M.setFromCamera(R,o),N=!!M.ray.intersectPlane(y,L)};addEventListener("pointermove",k,{passive:!0}),n.addEventListener("pointerdown",U=>{k(U),N&&T.forEach(V=>{!V.out&&Math.hypot(V.bx-L.x,V.by-L.y)<.36&&(V.out=!0,V.t=0,V.vz=2.2,V.vy=1.2+Math.random(),V.py=0)})});function X(){const U=r.getBoundingClientRect();if(!U.width)return;i.setSize(U.width,U.height,!1),o.aspect=U.width/U.height;const V=Math.max((d+.6)/o.aspect,f+.6)/(2*Math.tan(o.fov*Math.PI/360));o.position.set(0,-.35,V*1.12),o.lookAt(0,0,0),o.updateProjectionMatrix()}new ResizeObserver(X).observe(r),X();let Y=!0,F=!1;new IntersectionObserver(([U])=>{Y=U.isIntersecting}).observe(r);const H=new pf;return i.setAnimationLoop(()=>{const U=Math.min(H.getDelta(),.05);!Y||F||(T.forEach((V,D)=>{let oe=V.bx,Le=V.by,Oe;if(V.out)V.t+=U,V.vz-=9.8*U*.6,V.py+=V.vy*U,V.rot+=U*6,Oe=.03+V.vz*V.t,Le=V.by+V.py,V.t>2.6&&(V.out=!1,V.z=-.4),p.setFromEuler(new ri(V.rot,V.rot*.7,Math.PI/2));else{const j=N?Math.hypot(oe-L.x,Le-L.y):9,ae=.03+(t?0:Math.max(0,.5-j)*.9);V.z+=(ae-V.z)*.18,Oe=V.z,p.setFromEuler(new ri(0,0,Math.PI/2+(Oe-.03)*1.5))}m.compose(v.set(oe,Le,Oe),p,x.set(1,1,1)),b.setMatrixAt(D,m),x.set(1,.55,1)}),b.instanceMatrix.needsUpdate=!0,_.rotation.x=N?R.y*.06:0,_.rotation.y=N?R.x*.05:0,g.rotation.copy(_.rotation),b.rotation.copy(_.rotation),i.render(s,o))}),{setPaused:U=>{F=U}}}const zp="fp-countries";function Cb(r,e){const t=new Set(r),n=new Set,i=[];try{const a=JSON.parse((e==null?void 0:e.getItem(zp))||"[]");Array.isArray(a)&&a.forEach(l=>t.has(l)&&n.add(l))}catch{}const s=()=>{try{e==null||e.setItem(zp,JSON.stringify([...n]))}catch{}},o={get count(){return n.size},total:t.size,has:a=>n.has(a),on(a){i.push(a)},remove(a){return n.has(a)&&(n.delete(a),s(),i.forEach(l=>l(a,n.size,!1))),n.size},toggle(a){return t.has(a)?n.has(a)?(o.remove(a),!1):(o.add(a),!0):!1},add(a){return!t.has(a)||n.has(a)||(n.add(a),s(),i.forEach(l=>l(a,n.size,!0))),n.size}};return o}function Rb(r,e,t,n,i){let s=null;try{s=new Intl.DisplayNames([n],{type:"region"})}catch{}r.innerHTML=Object.entries(e).map(([o,a])=>`
    <div class="ct"><h4>${ut(gi(n,"ct_"+o))}</h4><div class="chips">${a.map(l=>`<button class="chip${t.has(l)?" sealed":""}" data-code="${ut(l)}" aria-pressed="${t.has(l)}">${ut(s?s.of(l):l)}</button>`).join("")}</div></div>`).join(""),r.querySelectorAll("[data-code]").forEach(o=>o.addEventListener("click",()=>i(o.dataset.code)))}function Pb(r,e,t=!0){const n=r.querySelector(`[data-code="${e}"]`);n&&(n.classList.toggle("sealed",t),n.setAttribute("aria-pressed",String(t)))}function Lb(r,e){const t=Gp[r];if(!t)return"";let n=r;try{n=new Intl.DisplayNames([e],{type:"region"}).of(r)}catch{}const i=t.clients.length?`<p class="cc-label">${ut(gi(e,"cc_clients"))}</p><div class="chips">${t.clients.map(s=>`<span class="chip sealed">${ut(s)}</span>`).join("")}</div>`:`<p class="cc-label">${ut(gi(e,"cc_none"))}</p>`;return`<div class="cc-art">${t.icon}</div>
    <div class="cc-body"><p class="cc-name">${ut(n)}</p><p class="cc-landmark">${ut(t.landmark)}</p>${i}
    <p class="cc-hint">${ut(gi(e,"cc_hint"))}</p></div>`}const kp={en:["> POWER ON · 24 V DC OK","> LOADING F.PLAZA PLC PROGRAM v2026","> CHECKING SAFETY CIRCUIT · E-STOP OK","> SERVO AXES 1–6 · REFERENCED","> HMI CONNECTED · zenon RUNTIME","> LANGUAGES ES / DE / EN · OK"],de:["> NETZ EIN · 24 V DC OK","> LADE F.PLAZA SPS-PROGRAMM v2026","> PRÜFE SICHERHEITSKREIS · NOT-AUS OK","> SERVOACHSEN 1–6 · REFERENZIERT","> HMI VERBUNDEN · zenon RUNTIME","> SPRACHEN ES / DE / EN · OK"],es:["> ALIMENTACIÓN · 24 V DC OK","> CARGANDO PROGRAMA PLC F.PLAZA v2026","> COMPROBANDO CIRCUITO DE SEGURIDAD · SETA OK","> EJES SERVO 1–6 · REFERENCIADOS","> HMI CONECTADA · RUNTIME zenon","> IDIOMAS ES / DE / EN · OK"]};function Db(r){return[...kp[r]||kp.en,`> ${r==="de"?"BEREIT":r==="es"?"LISTO":"READY"} · 100%`]}function Ib(r,e,t,{fast:n=!1}={}){var f,_;const i=document.getElementById("preloader");if(!i){t(!1);return}const s=document.getElementById("pl-log"),o=document.getElementById("pl-pct"),a=document.getElementById("pl-bar"),l=document.getElementById("pl-enter"),c=Db(e());let u=0;const h=()=>{var g;if(u<c.length){s.textContent+=(u?`
`:"")+c[u];const m=Math.round((u+1)/c.length*100);o&&(o.textContent=m+"%"),a&&(a.style.width=m+"%"),u++,setTimeout(h,n?0:260+Math.random()*220)}else l.hidden=!1,(g=document.getElementById("enter-sound"))==null||g.focus()};h();const d=g=>{i.classList.add("done"),i.setAttribute("aria-hidden","true"),setTimeout(()=>i.remove(),900),t(g)};(f=document.getElementById("enter-sound"))==null||f.addEventListener("click",()=>d(!0)),(_=document.getElementById("enter-mute"))==null||_.addEventListener("click",()=>d(!1))}function Ub(r,e){const t=document.getElementById("folder-btn"),n=document.getElementById("folder-panel");if(!t||!n)return;const i=t.querySelector(".folder-act");t.addEventListener("click",()=>{const s=n.hidden;n.hidden=!s,t.setAttribute("aria-expanded",String(s)),i&&(i.textContent=gi(r(),s?"fo_close":"fo_open")),s&&(e==null||e())})}const Nb=86,_a=["pad","skank","drop","bass","bubble","perc","flute","keys","pluck","bells","dub","shaker","steppers"],xr={skank:"electric_guitar_muted",bubble:"drawbar_organ",bass:"electric_bass_finger",flute:"pan_flute",keys:"electric_piano_1",bells:"kalimba",dub:"electric_guitar_clean"};function Hp(r){const e=Math.min(1,Math.max(0,Number(r)||0)),t=Math.floor(e*(_a.length-2)+1e-9);return _a.slice(0,2+t)}const Ob=[[43,[0,4,7,14]],[48,[0,4,7,14]],[50,[0,4,7,10]],[43,[0,4,7,11]],[52,[0,3,7,10]],[48,[0,4,7,14]],[50,[0,4,7,9]],[43,[0,4,7,14]]],er=r=>Ob[(r%8+8)%8],Fb=[[[0,71,2],[2,74,2],[4,79,4],[8,78,2],[10,76,2],[12,74,4]],[[0,72,3],[3,76,3],[6,79,2],[8,81,4],[12,79,4]],[[2,78,2],[4,76,2],[6,74,2],[8,74,2],[10,76,2],[12,78,4]],[[0,79,6],[8,74,4],[12,71,4]],[[0,71,2],[2,76,2],[4,79,2],[6,83,4],[12,81,4]],[[0,79,2],[2,76,2],[4,72,4],[8,76,2],[10,79,6]],[[0,78,2],[2,81,2],[4,78,2],[6,74,2],[8,76,4],[12,78,4]],[[0,79,12]]];function Bb(r){const e=(r%16+16)%16,t=Fb[e%8];return e<8?t:t.map(([n,i,s],o)=>[n,o===t.length-1&&i<79?i+12:i,s])}const zb=[[0,0],[3,1],[6,2],[8,3],[10,2],[13,1]];function kb(r){const[e,t]=er(r),n=Array(16).fill(null),i=Math.floor(r/4)%2;return zb.forEach(([s,o])=>{n[(s+i*2)%16]=e+24+t[(o+i)%t.length]}),n}const Hb=[[2,0,2],[4,0,1],[6,4,2],[8,7,2],[11,4,1],[12,2,2],[14,0,2]],Vb=[[2,0,3],[6,0,1],[7,2,1],[8,4,2],[10,7,2],[13,5,1],[14,4,2]];function Gb(r){let e=er(r)[0];e>47&&(e-=12);const t=er(r)[1][1];return(r%2?Vb:Hb).map(([n,i,s])=>[n,e+(i===4?t:i),s])}function Wb(r){const e=(r%8+8)%8;return{fill:e===7,ghost:e%2===1}}const Wo=r=>440*Math.pow(2,(r-69)/12);function Xb(r,e,{sampler:t=null}={}){const n=r.createGain();n.gain.value=0;const i=r.createBiquadFilter();i.type="highshelf",i.frequency.value=3500,i.gain.value=3;const s=r.createBiquadFilter();s.type="lowshelf",s.frequency.value=110,s.gain.value=-4;const o=r.createDynamicsCompressor();o.threshold.value=-16,o.ratio.value=3,o.attack.value=.01,o.release.value=.2,n.connect(s),s.connect(i),i.connect(o),o.connect(e);const a=60/Nb,l=a/4,c=l*16,u=l*.14,h=r.createConvolver(),d=Math.floor(r.sampleRate*2.2),f=r.createBuffer(2,d,r.sampleRate);for(let P=0;P<2;P++){const q=f.getChannelData(P);for(let ie=0;ie<d;ie++)q[ie]=(Math.random()*2-1)*Math.pow(1-ie/d,3.2)}h.buffer=f;const _=r.createGain();_.gain.value=1;const g=r.createBiquadFilter();g.type="lowpass",g.frequency.value=7500;const m=r.createGain();m.gain.value=.26,_.connect(g),g.connect(h),h.connect(m),m.connect(n);const p=r.createDelay(3),S=r.createDelay(3);p.delayTime.value=a*.75,S.delayTime.value=a*1.5;const v=r.createGain(),x=r.createGain();v.gain.value=.38,x.gain.value=.38;const A=r.createBiquadFilter();A.type="highpass",A.frequency.value=380;const b=r.createBiquadFilter();b.type="lowpass",b.frequency.value=4200;const T=r.createStereoPanner?r.createStereoPanner():r.createGain(),R=r.createStereoPanner?r.createStereoPanner():r.createGain();T.pan&&(T.pan.value=-.7,R.pan.value=.7);const M=r.createGain();M.connect(A),A.connect(b),b.connect(p),p.connect(v),v.connect(S),S.connect(x),x.connect(p),p.connect(T),S.connect(R);const y=r.createGain();y.gain.value=.42,T.connect(y),R.connect(y),y.connect(n),y.connect(_);const L=r.createOscillator(),N=r.createGain();L.frequency.value=.35,N.gain.value=.0025,L.connect(N),N.connect(p.delayTime),N.connect(S.delayTime),L.start();const k=r.createGain();k.gain.value=1,k.connect(n),k.connect(_);const X=new Set(["pad"]),Y={},F={},H={},U={pad:.35,skank:.2,drop:.18,bass:0,bubble:.1,perc:.15,flute:.35,keys:.25,pluck:.3,bells:.35,dub:.4,shaker:.05,steppers:.03};for(const P of _a){const q=r.createGain();q.gain.value=0,q.connect(X.has(P)?k:n),Y[P]=q;const ie=r.createGain();ie.gain.value=0,ie.connect(M),F[P]=ie;const Q=r.createGain();Q.gain.value=0,Q.connect(_),H[P]=Q}const V=P=>P+(Math.random()-.5)*.01,D=P=>P*(.82+Math.random()*.28);let oe=null;const Le=()=>{if(oe)return oe;oe=r.createBuffer(1,r.sampleRate,r.sampleRate);const P=oe.getChannelData(0);for(let q=0;q<P.length;q++)P[q]=Math.random()*2-1;return oe},Oe=(P,q,ie,Q,w)=>{P.gain.setValueAtTime(1e-4,q),P.gain.exponentialRampToValueAtTime(Math.max(Q,2e-4),q+ie),P.gain.exponentialRampToValueAtTime(1e-4,q+ie+w)},j=(P,q,ie,Q,w,E=0)=>{const z=r.createOscillator();return z.type=P,z.frequency.setValueAtTime(q,ie),z.detune.value=E,z.connect(w),z.start(ie),z.stop(ie+Q+.1),z},ae=(P,q,ie,Q,w,E,z=1.1)=>{const Z=r.createBufferSource();Z.buffer=Le();const ee=r.createBiquadFilter();ee.type=ie,ee.frequency.value=Q,ee.Q.value=z;const te=r.createGain();Oe(te,P,.002,w,q),Z.connect(ee),ee.connect(te),te.connect(E),Z.start(P,Math.random()*.5),Z.stop(P+q+.05)},fe=(P,q=0,ie=U[P]||0)=>{const Q=r.createGain();if(Q.connect(Y[P]),q){const w=r.createGain();w.gain.value=q,Q.connect(w),w.connect(F[P])}if(ie){const w=r.createGain();w.gain.value=ie,Q.connect(w),w.connect(H[P])}return Q},ce=(P,q,ie,Q,w,E)=>{const z=r.createGain();z.connect(E),Oe(z,P,.003,w,Q),j("sine",q,P,Q+.05,z).frequency.exponentialRampToValueAtTime(ie,P+Q*.45)},Me=(P,q,ie,Q,w,E,z)=>{if(t!=null&&t.ready&&t.play(P,q,ie,Q,w,E,z))return;const Z=r.createGain();Oe(Z,ie,(z==null?void 0:z.attack)||.01,w*.45,Q),Z.connect(E);const ee=r.createBiquadFilter();ee.type="lowpass",ee.frequency.value=2200,ee.connect(Z),j("triangle",Wo(q),ie,Q,ee)},Ue=P=>{k.gain.cancelScheduledValues(P),k.gain.setValueAtTime(.7,P),k.gain.linearRampToValueAtTime(1,P+a*.7)},Be={pad(P,q,ie){if(q)return;const[Q,w]=er(ie),E=fe("pad",0),z=r.createBiquadFilter();z.type="lowpass",z.frequency.value=3200,z.connect(E);const Z=r.createBiquadFilter();Z.type="highpass",Z.frequency.value=260,Z.connect(z),w.forEach((ee,te)=>{const pe=r.createGain();pe.gain.setValueAtTime(1e-4,P),pe.gain.linearRampToValueAtTime(.026,P+.6),pe.gain.linearRampToValueAtTime(1e-4,P+c+.5),pe.connect(Z),j("triangle",Wo(Q+12+ee),P,c+.6,pe,te%2?6:-6);const de=r.createGain();de.gain.value=.35,de.connect(pe),j("sawtooth",Wo(Q+24+ee),P,c+.6,de,te%2?-9:9)})},skank(P,q,ie){if(!(q===4||q===12||ie%2===1&&q===14))return;const[w,E]=er(ie),z=fe("skank",ie%4===3&&q===12?.55:.18);E.slice(1,4).forEach((Z,ee)=>Me(xr.skank,w+24+Z%12,V(P)+ee*.006,.1,D(q===14?.32:.5),z,{release:.05})),Me(xr.bubble,w+24+E[1],P,.09,D(.16),z,{release:.04})},drop(P,q,ie){const Q=Wb(ie);if(Q.fill&&q>=10){(q%2===0||q===15)&&ce(V(P),260-(q-10)*20,120,.16,D(.24),fe("drop",q===15?.5:0));return}if(q===8){ce(P,110,50,.3,.46,Y.drop),Ue(P);const w=fe("drop",Q.ghost?.3:0);Me("woodblock",76,P,.05,.3,w,{release:.03}),ae(P,.06,"bandpass",2600,.12,w,2.5)}Q.ghost&&(q===3||q===14)&&ae(V(P),.025,"bandpass",2800,.04,Y.drop,2.5),q%2===0&&ae(V(P),q%4===2?.07:.025,"highpass",8200,D(q%4===2?.04:.02),Y.drop)},bass(P,q,ie){const Q=Gb(ie).find(([w])=>w===q);Q&&Me(xr.bass,Q[1],V(P),Q[2]*l*.9,D(.8),fe("bass"),{release:.07})},bubble(P,q,ie){if(q%2===0)return;const[Q,w]=er(ie),E=q%4===3,z=fe("bubble");(E?w.slice(1,3):[w[0]]).forEach(Z=>Me(xr.bubble,Q+12+(E?12:0)+Z%12,V(P),.07,D(E?.17:.13),z,{release:.04}))},perc(P,q,ie){if(!(ie%2?[3,6,7,11,14]:[2,5,10,13,15]).includes(q))return;const w=q%2===1;ce(V(P),w?620:420,w?520:330,.08,D(.09),fe("perc")),ae(P,.01,"bandpass",w?4200:2600,.02,Y.perc,4)},flute(P,q,ie){if(Math.floor(ie/4)%2===1&&ie%4!==3)return;const Q=Bb(ie).find(([w])=>w===q);Q&&Me(xr.flute,Q[1],V(P),Q[2]*l,D(.42),fe("flute",.3),{attack:.03,release:.25})},keys(P,q,ie){if(q!==2&&q!==10)return;const[Q,w]=er(ie),E=fe("keys",.12);w.slice(1).forEach((z,Z)=>Me(xr.keys,Q+12+z,V(P)+Z*.01,a*.8,D(.2),E,{release:.3}))},pluck(P,q,ie){const Q=kb(ie)[q];if(!Q)return;const w=r.createBiquadFilter();w.type="lowpass",w.Q.value=3;const E=.5-.5*Math.cos(ie%16/16*Math.PI*2);w.frequency.setValueAtTime(1800+E*3500,P),w.frequency.exponentialRampToValueAtTime(700,P+.25);const z=r.createGain();Oe(z,P,.003,D(.06),.28),w.connect(z),z.connect(fe("pluck",.35)),j("square",Wo(Q),P,.32,w),j("triangle",Wo(Q+12),P,.32,w,4)},bells(P,q,ie){if(ie%2===0||![3,6,11].includes(q))return;const[Q,w]=er(ie);Me(xr.bells,Q+24+w[[1,2,3][[3,6,11].indexOf(q)]]%24,V(P),.4,D(.22),fe("bells",.3),{release:.6})},dub(P,q,ie){if(ie%2===0&&q===15&&Me(xr.dub,er(ie)[0]+31,P,.1,.3,F.dub,{release:.05}),ie%8===6&&q===8){const Q=c*1.5,w=r.createBufferSource();w.buffer=Le(),w.loop=!0;const E=r.createBiquadFilter();E.type="bandpass",E.Q.value=3,E.frequency.setValueAtTime(800,P),E.frequency.exponentialRampToValueAtTime(7e3,P+Q);const z=r.createGain();z.gain.setValueAtTime(1e-4,P),z.gain.linearRampToValueAtTime(.03,P+Q*.95),z.gain.linearRampToValueAtTime(1e-4,P+Q),w.connect(E),E.connect(z),z.connect(fe("dub",.2)),w.start(P),w.stop(P+Q+.1)}},shaker(P,q){ae(V(P),.035,"highpass",6500,D(q%2?.014:.024),Y.shaker)},steppers(P,q){q%4===0&&ce(P,105,50,.22,.22,Y.steppers),q%4===2&&ae(V(P),.1,"highpass",7400,.026,Y.steppers)}};let ze=null,re=0,ne=0,I=0;function Te(P){const q=new Set(Hp(I));for(const ie of _a){const Q=q.has(ie)?1:0;Y[ie].gain.setTargetAtTime(Q,P,1.6),F[ie].gain.setTargetAtTime(Q,P,1.6),H[ie].gain.setTargetAtTime(Q,P,1.6)}}function le(P=r.currentTime+.12){for(;ne<P;){const q=Math.floor(re/16),ie=re%16,Q=ne+(ie%2?u:0);ie===0&&Te(ne);const w=Hp(I);for(const E of _a)(w.includes(E)||Y[E].gain.value>.02)&&Be[E](Q,ie,q);ne+=l,re++}}return{get playing(){return!!ze},setProgress(P){I=Math.min(1,Math.max(0,P))},start(){ze||(re=0,ne=r.currentTime+.05,Te(r.currentTime),n.gain.cancelScheduledValues(r.currentTime),n.gain.setTargetAtTime(1.3,r.currentTime,.9),ze=setInterval(le,25),le())},render(P){for(re=0,ne=.05,n.gain.setValueAtTime(1.3,0);ne<P;)I=ne/P,le(ne+l*16)},stop(P=!1){ze&&(clearInterval(ze),ze=null,n.gain.cancelScheduledValues(r.currentTime),n.gain.setTargetAtTime(1e-4,r.currentTime,P?.02:.8))}}}const gu={electric_guitar_muted:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5"],electric_guitar_clean:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5"],drawbar_organ:["A2","C3","Eb3","Gb3","A3","C4","Eb4","Gb4","A4","C5"],electric_piano_1:["A3","C4","Eb4","Gb4","A4","C5","Eb5"],pan_flute:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5","A5"],electric_bass_finger:["A1","C2","Eb2","Gb2","A2","C3","Eb3"],kalimba:["A3","C4","Eb4","Gb4","A4","C5","Eb5","Gb5","A5"],woodblock:["C5"]},qb={C:0,Db:1,D:2,Eb:3,E:4,F:5,Gb:6,G:7,Ab:8,A:9,Bb:10,B:11};function Vp(r){const e=/^([A-G]b?)(-?\d)$/.exec(r);return e?qb[e[1]]+(Number(e[2])+1)*12:NaN}function Yb(r,e){let t=e[0],n=1/0;for(const i of e){const s=Math.abs(Vp(i)-r);s<n&&(n=s,t=i)}return{note:t,rate:Math.pow(2,(r-Vp(t))/12)}}function $b(r,e="audio/"){const t={};let n=!1;async function i(o=Object.keys(gu)){const a=[];for(const l of o)for(const c of gu[l])a.push(fetch(`${e}${l}/${c}.mp3`).then(u=>u.arrayBuffer()).then(u=>r.decodeAudioData(u)).then(u=>{t[l+"/"+c]=u}).catch(()=>{}));return await Promise.all(a),n=Object.keys(t).length>0,n}function s(o,a,l,c,u,h,{attack:d=.004,release:f=.12,detune:_=0}={}){const g=gu[o];if(!g)return!1;const{note:m,rate:p}=Yb(a,g),S=t[o+"/"+m];if(!S)return!1;const v=r.createBufferSource();v.buffer=S,v.playbackRate.value=p,v.detune.value=_;const x=r.createGain();return x.gain.setValueAtTime(1e-4,l),x.gain.linearRampToValueAtTime(u,l+d),x.gain.setValueAtTime(u,l+Math.max(d,c)),x.gain.exponentialRampToValueAtTime(1e-4,l+c+f),v.connect(x),x.connect(h),v.start(l),v.stop(l+c+f+.05),!0}return{load:i,play:s,get ready(){return n}}}function Kb(){let r=null,e=null,t=!1,n=0,i=null;const s={get enabled(){return t},enable(){var o;try{const a=window.AudioContext||window.webkitAudioContext;if(!a)return;r=r||new a,(o=r.resume)==null||o.call(r),t=!0,i||(i=$b(r,"./audio/"),i.load())}catch{t=!1}},disable(){s.music(!1),t=!1},setProgress(o){n=o,e==null||e.setProgress(o)},music(o,a=!1){!t||!r||(e||(e=Xb(r,r.destination,{sampler:i})),e.setProgress(n),o?e.start():e.stop(a))},clack(){if(!t||!r)return;const o=.08,a=r.createBuffer(1,r.sampleRate*o,r.sampleRate),l=a.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=(Math.random()*2-1)*Math.pow(1-d/l.length,4);const c=r.createBufferSource(),u=r.createGain(),h=r.createBiquadFilter();h.type="bandpass",h.frequency.value=1800,u.gain.value=.25,c.buffer=a,c.connect(h),h.connect(u),u.connect(r.destination),c.start()},alarm(){if(!t||!r)return;const o=r.createOscillator(),a=r.createGain();o.type="square",o.frequency.value=880,a.gain.value=.04,o.connect(a),a.connect(r.destination),o.start(),[.25,.5,.75].forEach((l,c)=>o.frequency.setValueAtTime(c%2?880:660,r.currentTime+l)),o.stop(r.currentTime+1)}};return s}function jb(r=document){r.querySelectorAll(".game").forEach(e=>e.remove()),r.querySelectorAll(".ch-body").forEach(e=>e.classList.add("open"))}const zn=U_();let u_=()=>0;const Zb=r=>{u_=r,ho==null||ho.render()};let ho=null,zh=null;const Pa=N0(),h_=O0();let rr=null,xn="en";const ic={get(r){try{return localStorage.getItem(r)}catch{return null}},set(r,e){try{localStorage.setItem(r,e)}catch{}}},f_=[],d_=r=>f_.push(r),Ia=()=>xn;function kh(r){xn=r,A_(xn),document.querySelectorAll("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.lang===xn))),ic.set("fp-lang",xn),location.hash.slice(1)!==xn&&history.replaceState(null,"","#"+xn),Qb(),f_.forEach(e=>e(xn))}function Jb(){const r=e=>e.map(t=>`<span class="chip">${ut(t)}</span>`).join("");document.getElementById("m-blister").innerHTML=r(Ur.machines.blister),document.getElementById("m-sealing").innerHTML=r(Ur.machines.sealing)}function Qb(){const r=Ur.stack,e=[["sk_auto",r.automation],["sk_hmi",r.hmi],["sk_field",r.field],["sk_ai",r.ai],["sk_cab",[gi(xn,"cab")]]];document.getElementById("gauges").innerHTML=e.map(([t,n])=>`<div class="gauge"><b>${ut(gi(xn,t))}</b><div class="chips">${n.map(i=>`<span class="chip${i.length>40?" wrap":""}">${ut(i)}</span>`).join("")}</div></div>`).join("")}function eT(){var e;document.querySelectorAll("[data-go]").forEach(t=>t.addEventListener("click",n=>{var i;n.preventDefault(),zh?zh.goTo(t.dataset.go):(i=document.getElementById(t.dataset.go))==null||i.scrollIntoView({behavior:"smooth"})}));const r=document.getElementById("btn-start");r==null||r.addEventListener("click",()=>zn.state==="running"?zn.stop():zn.start()),zn.on(t=>{r&&(r.textContent=gi(xn,t==="running"?"btn_stop":"btn_start"))}),document.querySelectorAll("[data-lang]").forEach(t=>t.addEventListener("click",()=>kh(t.dataset.lang))),addEventListener("hashchange",()=>{const t=location.hash.slice(1);["de","en","es"].includes(t)&&t!==xn&&kh(t)}),(e=document.getElementById("btn-copy"))==null||e.addEventListener("click",async t=>{const n=t.currentTarget;try{await navigator.clipboard.writeText(Ur.email),n.textContent=gi(xn,"copied"),setTimeout(()=>n.textContent=gi(xn,"btn_copy"),1600)}catch{}})}document.documentElement.classList.add("js");Jb();N_(zn);ho=O_(zn,()=>u_(),Ia);d_(()=>ho.render());eT();P_(Ia,Ur);kh(w_({hash:location.hash,stored:ic.get("fp-lang"),nav:navigator.language}));const kn=Kb();rr=$E(document.getElementById("gl"),zn,{light:Pa,lite:h_});location.search.includes("debug")&&(window.__scene=rr);zh=Eb(rr,{light:Pa,lite:h_,onProgress:r=>{kn.setProgress(r),rr==null||rr.setProgress(r)}});const fo=document.getElementById("btn-sound"),p_=()=>{fo&&(fo.textContent=kn.enabled?"SOUND ON":"SOUND OFF",fo.setAttribute("aria-pressed",String(kn.enabled)))};fo==null||fo.addEventListener("click",()=>{kn.enabled?kn.disable():(kn.enable(),kn.music(zn.state==="running")),p_()});zn.on(r=>{kn.music(r==="running",r==="estop"),r==="estop"&&kn.alarm()});Ub(Ia,()=>kn.clack());I_(Ia,{onOpen:()=>kn.music(!1,!0),onClose:()=>kn.music(zn.state==="running")});Ib(zn,Ia,r=>{r&&kn.enable(),p_(),rr?rr.assemble({instant:Pa}).eventCallback("onComplete",()=>zn.start()):zn.stop()});const tT={getItem:r=>ic.get(r),setItem:(r,e)=>ic.set(r,e)},Ts=Cb(Object.values(Ur.countries).flat(),tT),m_=document.getElementById("country-list"),__=document.getElementById("seal-count");let as=null;const Xo=document.getElementById("country-card");let Hh=null;const g_=r=>{Hh=r,Xo.innerHTML=r?Lb(r,xn):"",Xo.classList.toggle("on",!!r),r&&(Xo.classList.remove("pop"),Xo.offsetWidth,Xo.classList.add("pop"))},v_=r=>{const e=Ts.toggle(r);as==null||as.focus(r),g_(e?r:null)},x_=()=>Rb(m_,Ur.countries,Ts,xn,v_);Ts.on((r,e,t)=>{kn.clack(),Pb(m_,r,t!==!1),__.textContent=Ts.count,ho.render()});__.textContent=Ts.count;Zb(()=>Ts.count);d_(()=>{x_(),Hh&&g_(Hh)});x_();if(rr){as=bb(document.getElementById("globe"),Ur.geo,Ts,{light:Pa,onPick:v_});const r=Ab(document.getElementById("hero-pills"),"F.PLAZA",{light:Pa});zn.on(e=>{as==null||as.setPaused(e==="estop"),r==null||r.setPaused(e==="estop")})}jb(document);
