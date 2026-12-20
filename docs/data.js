const transport='https://openjicareport.jica.go.jp/pdf/1000050718_02.pdf',power='https://aenert.com/fileadmin/default/templates/images/Cuba/2025_map/aenert_map_Cuba_electr25.pdf',bridge='https://www.ipscuba.net/archivo-espacios/setenta-x-70/visor/la-ciudad-de-los-puentes/',leaders='https://www.cia.gov/resources/world-leaders/foreign-governments/cuba/'
const cities=[
['Havana',-82.37,23.13,0,-23,'Ports|Highways','The capital grew around a sheltered harbor. The Carretera Central connects Havana with cities across the island.'],
['Mariel',-82.75,22.99,-18,6,'Ports','The Mariel container terminal opened in 2014 as part of a special development zone west of Havana.'],
['Matanzas',-81.58,23.05,21,-9,'Ports|Power|Bridges','The port city is home to the Antonio Guiteras power plant. Its bridge heritage includes the Canímar crossing and the nearby Bacunayagua span.'],
['Pinar del Río',-83.7,22.42,0,29,'Highways','The western section of the Autopista Nacional links this tobacco-growing region with Havana.'],
['Cienfuegos',-80.45,22.15,-18,24,'Ports|Power','A south-coast commercial port on a large bay. The Carlos Manuel de Céspedes thermal station serves the national grid.'],
['Santa Clara',-79.97,22.41,0,-22,'Highways','The Carretera Central passes through this inland city in Villa Clara.'],
['Camagüey',-77.92,21.38,-14,28,'Highways','The Carretera Central connects the historic city to western and eastern Cuba.'],
['Nuevitas',-77.27,21.55,0,-22,'Ports','A northern port serving Camagüey province.'],
['Holguín',-76.26,20.89,0,-24,'Power|Highways','Holguín is on the Carretera Central. The Felton thermal plant is elsewhere in the province, near Mayarí.'],
['Santiago de Cuba',-75.82,20.02,-11,29,'Ports|Highways','The city combines a Caribbean harbor with the eastern end of the historic Carretera Central.'],
['Guantánamo',-75.21,20.14,15,-14,'Region','The city and the US naval station on the bay are separate places. See Forces for the dated personnel estimate.']
]
const profiles=[
['Miguel Díaz-Canel','President','An electronics engineer who led provincial party organizations in Villa Clara and Holguín. He succeeded Raúl Castro as head of state in 2018 and became party first secretary in 2021.'],
['Salvador Valdés Mesa','Vice president','A former trade union leader who headed the Cuban Workers’ Federation before serving in the Council of State. He became vice president of the republic in 2019.'],
['Manuel Marrero Cruz','Prime minister','He spent 15 years as tourism minister before taking the restored office of prime minister in 2019. He coordinates the work of the cabinet.'],
['Esteban Lazo Hernández','National Assembly president','A former provincial party leader in Matanzas, Santiago de Cuba and Havana. He has presided over the national legislature since 2013.'],
['Bruno Rodríguez Parrilla','Foreign affairs','A former permanent representative to the UN, Rodríguez became foreign minister in 2009. He presents Cuba’s annual case against the US embargo at the General Assembly.'],
['Álvaro López Miera','Revolutionary armed forces','A career officer who served in Angola and Ethiopia. He was chief of the general staff before becoming armed forces minister in 2021.'],
['Lázaro Alberto Álvarez Casas','Interior','A career security official who served as first deputy interior minister. He succeeded Julio César Gandarilla as minister in 2020.'],
['Óscar Pérez-Oliva Fraga','Deputy prime minister','His career includes leadership at the Mariel Special Development Zone and the foreign trade ministry. His portfolio connects investment policy with international commerce.'],
['Vicente de la O Levy','Energy and mines','An electrical engineer and former head of the Unión Eléctrica. He took over the energy ministry in 2022 during a period of frequent blackouts.'],
['Eduardo Rodríguez Dávila','Transportation','A former first deputy transport minister who became minister in 2018. His portfolio covers passenger travel and freight across road, rail, maritime and aviation networks.']
]
const forces=[
['≈49,000 active personnel','Cuba · 2024','The Military Balance estimated 38,000 ground, 3,000 naval and 8,000 air and air defense personnel. These figures exclude reserves and paramilitary organizations.','https://securesustain.org/wp-content/uploads/2024/03/The-Military-Balance-2024_compressed.pdf#page=428','IISS · The Military Balance'],
['≈3,000 military personnel','Guantánamo Bay · Dec 2026','ABC reported this baseline for the US naval station while covering plans for exercises. Planned arrivals are excluded from this figure.','https://abcnews.com/amp/International/us-plans-send-additional-troops-guantanamo-bay-exercises/story?id=138962713','ABC News'],
['31 countries','US Southern Command','The command covers Central America, South America and much of the Caribbean, including adjacent waters. A current total for US personnel across this area could not be verified.','https://www.southcom.mil/About/Area-of-Responsibility/','SOUTHCOM geography'],
['≈15,000 US personnel','Regional buildup · Dec 2025','AP estimated this force near Venezuela, including personnel aboard ships. It covers one buildup a year earlier. Adding it to the Guantánamo figure would produce a misleading total.','https://www.ksat.com/news/2025/12/18/a-look-at-the-us-militarys-unusually-large-force-near-venezuela/','AP via KSAT']]
const drones=[
['Shahed possession','Unverified · Low confidence','Reporting about military drones broadly does not establish that Cuba received Iranian Shahed aircraft. The sources reviewed here lack a verified delivery record or independently authenticated images identifying that model in Cuban service.','https://eltoque.com/los-drones-de-las-far-quien-los-fabrica-cuanto-cuestan','elTOQUE · Spanish'],
['Reported drone inventory','17 May 2026 · Limited confidence','Axios cited anonymous officials describing more than 300 drones. The sourcing makes it difficult to check the count independently. Treat that number as an allegation covering multiple possible types.','https://www.axios.com/2026/05/17/us-military-drones-cuba','Axios · Original report'],
['Cuban denial','18 May 2026 · On record','Reuters reported that Cuba rejected the allegation. Confidence is high that the denial was made. The statement alone cannot settle the equipment question or establish intent.','https://www.investing.com/news/world-news/us-assesses-drone-threat-from-cuba-axios-reports-4694529','Reuters'],
['What would change the assessment?','Review method','Independent reporting with authenticated records or identifiable equipment would strengthen a model-specific claim. Repetition of the same anonymous account adds no independent evidence. No strike forecast is supported by this review.']]
