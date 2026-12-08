type Bilingual = readonly [si: string, en: string];
type Guide = {
  context: Bilingual;
  arrival: Bilingual;
  photo: Bilingual;
  source?: string;
};

export const guides: Record<string, Guide> = {
  ruwanwelisaya: {
    context: ['දුටුගැමුණු රජු ඇරඹූ මහ සෑය පූජා නගරයේ අටමස්ථානවලින් එකකි. සුදු ගෝලාකාර සිරුරට පහළින් ඇත් රූප පේළිය පාදම වට කරයි.', 'Begun by King Dutugemunu, the Great Stupa is one of Anuradhapura’s eight sacred places. A procession of elephants wraps around the platform beneath its white dome.'],
    arrival: ['ජය ශ්‍රී මහා බෝධියෙන් ලෝවාමහාපාය පසුකර දැන්වීම් සහිත වන්දනා පිවිසුමට යන්න.', 'From Jaya Sri Maha Bodhi, pass the Brazen Palace and follow signs to the pilgrim entrance.'],
    photo: ['පිටත මළුවේ කෙළවරකින් ඇත් පේළිය ඉදිරිපසටත් ගෝලාකාර සෑය පසුබිමටත් ගන්න.', 'From an outer corner of the court, use the elephant wall as the foreground and leave space above the dome.'],
  },
  lovamahapaya: {
    context: ['ලෝහ උළු සහිත වහල නිසා ලෝවාමහාපාය යන නම ලැබුණු බව සම්ප්‍රදාය කියයි. අද ගොඩනැගිල්ලේ මුල් පරිමාණය කියවිය හැක්කේ ගල් කණු ජාලයෙන්ය.', 'Tradition links the Brazen Palace’s name to its metal roof. The grid of stone columns is the clearest way to read the footprint of the former monastic hall.'],
    arrival: ['බෝධි පරිශ්‍රයෙන් රුවන්වැලි සෑය දෙසට ගමන් කර පොදු මාර්ගයේ සිට වැටෙන් පිටත නරඹන්න.', 'Follow the public path from the Bodhi precinct towards Ruwanwelisaya and stop outside the railings.'],
    photo: ['වැටෙන් පිටත පැත්තකට ගොස් කණු පේළි එකිනෙක මත නොවැටෙන කෝණයක් තෝරන්න.', 'Shift sideways outside the railings until the columns form distinct receding rows.'],
  },
  thuparamaya: {
    context: ['දේවානම්පියතිස්ස රජ සමයේ ධාතු තැන්පත් කළ ස්ථානයක් ලෙස ථූපාරාමය සැලකේ. සෑය වටා ඇති කණු පෙළ පැරණි වටදාගෙය කියවීමට උපකාරී වේ.', 'Buddhist tradition links Thuparamaya to a relic deposit in the reign of Devanampiyatissa. Its rings of stone columns show the footprint of a former circular shrine.'],
    arrival: ['රුවන්වැලි සෑයෙන් උතුරට පොදු මාර්ගය ගෙන ථූපාරාම මළුවේ පිවිසුම භාවිත කරන්න.', 'Walk north from Ruwanwelisaya and enter through the signed approach to the Thuparamaya courtyard.'],
    photo: ['මළුවේ පැත්තකින් සෑය මැදට තබා ඉදිරිපස හා පිටුපස කණු දෙපෙළම රාමුවට ගන්න.', 'From the side of the court, frame the dome between a front column and a second row behind it.'],
  },
  jetavanaramaya: {
    context: ['මහසෙන් රජ සමයේ ඉදිවීම ඇරඹුණු ජේතවන ස්තූපය පැරණි ආරාමයක කේන්ද්‍රය විය. ගඩොල් පාදම හා ඉහළට සිහින් වන ගෝලය එහි පරිමාණය පෙන්වයි.', 'Begun under King Mahasena, the Jetavana stupa anchored a monastery. Compare the broad brick base with the tapering upper mass to read the scale from ground level.'],
    arrival: ['පූජා නගරයේ නැගෙනහිර පැත්තේ ජේතවන ස්තූප මළුවට යන්න. කෞතුකාගාරය සඳහා වෙනම නැවතුමක් තබන්න.', 'Head to the stupa court on the eastern side of the Sacred City. Treat the Jetavana Museum as a separate stop.'],
    photo: ['මළුවට ඇතුළුවීමට පෙර ඈතින් සෑයේ සම්පූර්ණ හැඩය ගන්න. ළඟින් ගඩොල් බැඳීම වෙනම රූගත කරන්න.', 'Take the full profile from farther back on the approach, then make a separate close view of the brick courses.'],
  },
  mirisawetiya: {
    context: ['දුටුගැමුණු රජු හා බැඳුණු මිරිසවැටිය අටමස්ථානවලින් එකකි. ප්‍රතිසංස්කරණය කළ සුදු සෑය පැරණි වන්දනා ස්ථානය අද භාවිත වන අයුරු පෙන්වයි.', 'Associated with Dutugemunu, Mirisawetiya is one of the eight sacred sites. Its restored white dome shows how a historic monument continues to serve a living shrine.'],
    arrival: ['තිසා වැව පැත්තේ චාරිකාවට මිරිසවැටිය එක් කර සෑයේ වන්දනා මළුවට යන්න.', 'Pair it with a Tissa Wewa visit and set your drop-off at the Mirisawetiya temple court.'],
    photo: ['මළුවේ පසෙකින් සුදු සෑය සහ පැහැදිලි අහස එකට ගන්න. පූජා මාර්ගයෙන් ඉවත් වී සිටින්න.', 'Use the side of the court to place the dome against open sky while keeping the worship route clear.'],
  },
  isurumuniya: {
    context: ['ඉසුරුමුණියේ පර්වතය, පොකුණ සහ මූර්ති එකට දැකිය හැකිය. පොකුණ අසල කැටයම් එම පරිසරය තුළම නරඹන්න. පෙම් යුවළේ මූර්තිය වෙනම ප්‍රදර්ශනයේ බලන්න.', 'Isurumuniya combines rock, water and sculpture. The carvings around the pond can be read in their landscape, while the Lovers sculpture is displayed separately.'],
    arrival: ['තිසා වැව අසල ඉසුරුමුණි විහාර පිවිසුමට යන්න. පොකුණ මුලින් බලා පියගැට සඳහා වෙනම කාලය තබන්න.', 'Use the Isurumuniya entrance near Tissa Wewa. Start at the pond and budget extra time for the steps.'],
    photo: ['පොකුණේ ඉවුරෙන් ජල තලය සහ පර්වතය එකම රාමුවකට ගන්න. මූර්ති ශාලාවේ දැන්වීම් පිළිපදින්න.', 'Frame the rock above the water from the pond edge. Follow the posted photography rules in the sculpture display.'],
  },
  'dakkhina-stupa': {
    context: ['පූජා නගරයේ දකුණු කොටසේ මෙම ගඩොල් ස්තූපය පැරණි දහන භූමියක් පිළිබඳ විවිධ ඓතිහාසික අර්ථකථන සමඟ බැඳී ඇත. අද ප්‍රධාන දසුන පහත් ගඩොල් වටයයි.', 'This southern brick stupa is associated with competing historical interpretations of a cremation site. The surviving low courses are the clearest architectural feature to examine.'],
    arrival: ['බෝධි පරිශ්‍රයෙන් දකුණු කොටසට ගොස් දක්ඛිණ ස්තූපය වෙනම නැවතුමක් ලෙස තෝරන්න.', 'Plan a separate stop in the southern Sacred City from the Bodhi precinct and use the Dakkhina Stupa search.'],
    photo: ['පහත් කෝණයකින් ගඩොල් වළලු දෙස බලන්න. ගඩොල් මතට නොනැග මාර්ගයේ සිට ඡායාරූප ගන්න.', 'A low view from the path brings out the horizontal brick courses. Keep your feet off the structure.'],
    source: 'https://amazinglanka.com/wp/anuradhapura/',
  },
  vessagiriya: {
    context: ['පැරණි ආරාමයේ ලෙන් විශාල පර්වත යට පිහිටයි. පර්වත දාරවල කටාරම් ලෙන් තුළට වැසි ජලය ගලා යෑම අවම කළ ආකාරය පෙන්වයි.', 'The monastery used sheltered spaces beneath large boulders. Cut drip ledges show how the occupants diverted rain away from the cave mouths.'],
    arrival: ['ඉසුරුමුණියෙන් පසු වෙස්සගිරියට වෙනම නැවතුමක් තබන්න. පර්වත පාමුල මංපෙතෙන් ගමන් කරන්න.', 'After Isurumuniya, make a separate stop at Vessagiriya and take the trail at the foot of the boulders.'],
    photo: ['ලෙනේ දාරය හා ඊට ඉහළින් ඇති කටාරම පැති ආලෝකයෙන් එකට ගන්න.', 'Look for side light and frame a cave opening with its drip ledge above it.'],
    source: 'https://www.orientalarchitecture.com/cid/294/sri-lanka/anuradhapura',
  },
  'anuradhapura-archaeological-museum': {
    context: ['එළිමහන් ස්මාරකවලින් හමු වූ කුඩා පුරාවස්තු සහ මූර්ති නගරයේ දෛනික ජීවිතය හඳුන්වයි. ලේබලවල ස්ථාන නාම ඉදිරි නැවතුම් සමඟ සම්බන්ධ කරන්න.', 'Small finds and sculpture provide a closer view of daily life than the outdoor foundations alone. Read findspot labels against the monuments on your itinerary.'],
    arrival: ['පුරාවිද්‍යා දෙපාර්තමේන්තුවේ නැවත විවෘත කිරීමේ දැන්වීම බලන්න. කෞතුකාගාර නාමය රියදුරුට පෙන්වන්න.', 'Check the Department of Archaeology’s reopening notices and show the driver the full name of this museum.'],
    photo: ['විවෘත වූ විට ප්‍රදර්ශන ශාලාවේ ඡායාරූප උපදෙස් අනුගමනය කරන්න. කැටයම සහ එහි ලේබලය එකට සටහන් කරගන්න.', 'Once open, follow the gallery photography rules. Where permitted, record an object together with its identifying label.'],
  },
  abhayagiri: {
    context: ['අභයගිරිය පුරාණ ආරාම සංකීර්ණයක ප්‍රධාන ස්තූපයයි. ගඩොල් පාදම, ගෝලය සහ ශිඛරය එකම දසුනකින් සැසඳිය හැකිය.', 'The brick stupa was the focal monument of the Abhayagiri monastery. View the platform, dome and spire together before approaching the base.'],
    arrival: ['වටවන්දනා මාර්ගය අසල අභයගිරි ස්තූපය ලෙස රථයෙන් බැසීමට තෝරන්න. කෞතුකාගාරයට වෙනම නැවතුමක් තබන්න.', 'Use the Abhayagiri Stupa stop on the northern circuit, then use the museum’s own pin for a second stop.'],
    photo: ['ගස් අතරින් ලැබෙන විවරයකින් ගෝලයේ හැඩය ගන්න. මළුවේ කෙළවරකින් පාදම තිරස්ව පෙන්වන්න.', 'Use a gap in the trees for the silhouette and a corner of the court for a broad view of the base.'],
  },
  'abhayagiri-museum': {
    context: ['අභයගිරි කැණීම්වල පුරාවස්තු හා ෆාහියන් හිමියන්ගේ සම්බන්ධය කෞතුකාගාරය විස්තර කරයි. ආරාම සැලැස්ම පසුව බලන පොකුණු හා කැටයම් ස්ථානගත කරයි.', 'Excavated objects and the interpretation of the pilgrim Fa-Xian put the monastery into context. The site plan helps locate the ponds and carved entrances before you walk outside.'],
    arrival: ['උතුරු චාරිකාව කෞතුකාගාර පිවිසුමෙන් අරඹා පසුව ස්තූපය වෙත යන්න.', 'Start at the museum entrance on the northern circuit and continue to the stupa afterwards.'],
    photo: ['අවසර ඇති තැන කැටයමක සම්පූර්ණ හැඩය සහ ලේබලය සටහන් කරගන්න. දැල්වෙන ආලෝකයක් භාවිත කිරීමට පෙර විමසන්න.', 'Where photography is allowed, record the full shape and label of a carving. Ask before using flash.'],
  },
  'kuttam-pokuna': {
    context: ['අභයගිරි ආරාමයේ ස්නාන පද්ධතියට සම්බන්ධ මෙම පොකුණු දෙක සමාන ප්‍රමාණයේ නොවේ. ගල් පඩි හා ජල පිවිසුම් දෙකෙහි සැලැස්ම සසඳන්න.', 'The paired bathing tanks belonged to Abhayagiri’s water system. Their different dimensions make the stone steps and water inlets easy to compare.'],
    arrival: ['අභයගිරි චාරිකාවේදී කුට්ටම් පොකුණ සඳහා වෙනම නැවතුමක් තබා ඉහළ මංපෙතෙන් ළඟා වන්න.', 'Make the Twin Ponds a separate stop on the Abhayagiri circuit and approach from the upper path.'],
    photo: ['පොකුණු දෙකම එක රාමුවකට ගත හැකි ඉහළ දාරය තෝරන්න. නාලිකාව වෙනම ළඟින් ගන්න.', 'Use the upper path for both tanks in a single frame, then isolate the inlet in a second photograph.'],
  },
  'samadhi-buddha': {
    context: ['අභයගිරි පෙදෙසේ හිඳි ප්‍රතිමාවේ අත් ධ්‍යාන මුද්‍රාවෙන් තබා ඇත. මුහුණේ සන්සුන් හැඩය හා සිරුරේ සමමිතිය ඉදිරියෙන් නිරීක්ෂණය කරන්න.', 'The seated figure holds the meditation gesture. A frontal view brings out the symmetry of the body, with its hands resting low in the lap.'],
    arrival: ['කුට්ටම් පොකුණ හා අභයගිරි අතර චාරිකාවට සමාධි පිළිමය වෙනම නැවතුමක් ලෙස එක් කරන්න.', 'Use the statue shelter as its own stop between the Twin Ponds and the Abhayagiri stupa area.'],
    photo: ['ඡායාරූප ගැනීමට අවසර ඇති නම් ඉදිරිපසින් හිස සහ දෑත් එක් රාමුවකට ගන්න. පූජා කරන අයට ඉඩ දෙන්න.', 'If permitted, take a frontal view that includes the head and hands, stepping aside for offerings.'],
  },
  ratnaprasada: {
    context: ['අභයගිරි ආරාමයට අයත් රත්නප්‍රාසාදයේ මුරගල පැරණි ගොඩනැගිලි දොරටුවක් කියවීමට උපකාරී වේ. මුරගල, පඩිය සහ දොර පාදම එකම සමූහයක් ලෙස බලන්න.', 'The carved guardstone at Ratnaprasada helps reconstruct how a monastic entrance was composed. Read it with the steps and threshold beside it.'],
    arrival: ['අභයගිරි ප්‍රදේශයේ රත්නප්‍රාසාද මුරගල ලෙස සිතියමේ තෝරා දොරටුවේ පහළ කොටසින් බලන්න.', 'Select the Ratnaprasada guardstone in the Abhayagiri area and start at the foot of the entrance steps.'],
    photo: ['මුරගලේ කැටයම සඳහා තරමක් පැත්තකට වී රූගත කරන්න. පඩි ඇතුළත් පුළුල් රාමුවක්ද ගන්න.', 'Stand slightly off-centre for the relief, then widen the view to include the steps.'],
  },
  'mahasena-moonstone': {
    context: ['බිසෝ මාලිගාව ලෙස හැඳින්වෙන අභයගිරි නටබුන්වල සඳකඩ පහණ දොරටුවේ කොටසකි. පිටත වළල්ලේ සත්ව පෙළෙන් ඇතුළත නෙළුම් රටාවට ඇස යොමු කරන්න.', 'The moonstone at the ruins known as the Queen’s Palace formed part of a threshold. Follow the carving from the outer animal bands towards the lotus pattern.'],
    arrival: ['අභයගිරි බිසෝ මාලිගාවේ සඳකඩ පහණ තෝරන්න. එය රත්නප්‍රාසාද මුරගලෙන් වෙනම නැවතුමකි.', 'Choose the Queen’s Palace moonstone within Abhayagiri. It is a separate stop from the Ratnaprasada guardstone.'],
    photo: ['පහණේ පිටත සිට අර්ධ වෘත්තය සම්පූර්ණයෙන් ගන්න. කැටයම මත පා තබන්න එපා.', 'Frame the full semicircle from below the stairs without standing on the carved stone.'],
  },
  lankaramaya: {
    context: ['ලංකාරාමය අටමස්ථානවලින් එකකි. සුදු සෑය වටා ඉතිරි ගල් කණුවලින් පැරණි වටදාගෙයේ වට සැලැස්ම කියවිය හැකිය.', 'Lankaramaya is one of the eight sacred places. The surviving columns surrounding the white stupa trace a former circular shrine.'],
    arrival: ['උතුරු පූජා නගරයේ ලංකාරාම මළුව තෝරන්න. ථූපාරාමය සමඟ සසඳා බැලීමට කාලය තබන්න.', 'Use the Lankaramaya courtyard pin on the northern circuit and compare the columns with those at Thuparamaya.'],
    photo: ['මළුවේ පිටත දාරයෙන් කණු කිහිපයක් අතරින් සෑයේ ගෝලය රාමු කරන්න.', 'From the outer court, use several columns to frame the dome.'],
  },
  'eth-pokuna': {
    context: ['ඇත් පොකුණේ විශාල සෘජුකෝණාස්‍ර සැලැස්ම අභයගිරි ආරාමයේ ජල භාවිතයේ පරිමාණය පෙන්වයි. කුඩා ස්නාන පොකුණුවලට සාපේක්ෂව මෙහි දිග බැම්මට අවධානය දෙන්න.', 'The rectangular Elephant Pond shows a larger scale of water storage at Abhayagiri. Compare its long retaining sides with the compact paired baths of Kuttam Pokuna.'],
    arrival: ['අභයගිරි පෙදෙසේ ඇත් පොකුණ වෙනම සොයන්න. ඉහළ මාර්ගයෙන් පොකුණේ කෙළවරට ළඟා වන්න.', 'Search for Eth Pokuna in Abhayagiri and approach the end of the tank from the upper path.'],
    photo: ['දාරයෙන් ආරක්ෂිත දුරක සිට දිග බැම්ම සහ එහි කෙළවර එක රාමුවකට ගන්න.', 'From a safe setback, frame the long wall and far corner together to show scale.'],
  },
  asokaramaya: {
    context: ['පන්කුලිය අශෝකාරාමයේ හිඳි බුද්ධ රූපය වටා ඇති ගල් පාදම් පැරණි ආරාම භූමියේ ඉතිරි කොටස්ය. ප්‍රතිමාවෙන් පසුව ඒවා සොයා බලන්න.', 'The seated Buddha at Pankuliya stands amid the remaining stone foundations of a monastery. After seeing the figure, look beyond its shelter for the older footprint.'],
    arrival: ['රියදුරුට පන්කුලිය අශෝකාරාමය පෙන්වන්න. එය අභයගිරියේ සමාධි පිළිමයෙන් වෙන්වූ ස්ථානයකි.', 'Give your driver the full name Pankuliya Asokaramaya. The seated figure is at a different site from the Samadhi Buddha in Abhayagiri.'],
    photo: ['අවසර ඇති තැන ඉදිරිපසින් ප්‍රතිමාව ගන්න. පාදම් පෙන්වීමට මංපෙතෙන් දෙවැනි රාමුවක් තෝරන්න.', 'Where permitted, photograph the figure head-on and use a second view from the path for the foundations.'],
    source: 'https://archive.roar.media/sinhala/main/travel/pankuliya-arama-anuradhapura',
  },
  'kiribath-vehera': {
    context: ['විජයාරාමය හා මල්වතු ඔයේ පැරණි ගල් පාලම අතර මෙම ගඩොල් සෑය පිහිටයි. පහත් ගඩොල් ගෝලය සහ අවට ආරාම ඉතිරි කොටස් බලන්න.', 'Kiribath Vehera stands between Vijayarama and the old stone bridge over the Malwathu Oya. Look for the low brick mound and surviving monastery fragments.'],
    arrival: ['උතුරු නටබුන් චාරිකාවේ වෙනම රථ නැවතුමක් තබා කිරිබත් වෙහෙරට යන මංපෙත භාවිත කරන්න.', 'Plan a separate drop-off on the northern circuit and follow the path towards Kiribath Vehera.'],
    photo: ['ගමන් මාර්ගයෙන් ගඩොල් ගොඩැල්ලේ දිග හා අවට ගල් අවශේෂ දෙකම ගන්න.', 'From the approach, frame the width of the mound and nearby loose stonework.'],
    source: 'https://amazinglanka.com/wp/kiribath-vehera/',
  },
  'ranmasu-uyana': {
    context: ['තිසා වැවට යාබද රාජකීය උයනේ පොකුණු හා නාලිකා පර්වතය සමඟ සම්බන්ධ වී ඇත. පහළට බැසෙන ගල් පඩි හා ජල නාලිකා එකට කියවන්න.', 'In the royal garden beside Tissa Wewa, pools and channels were fitted to the natural rock. Look at the carved steps and the water channels as one design.'],
    arrival: ['ඉසුරුමුණිය හා තිසා වැව අතර උයන වෙනම නැවතුමක් ලෙස තෝරා පොකුණු මංපෙතෙන් ඇතුළුවන්න.', 'Use the garden’s own entrance between the Isurumuniya and Tissa Wewa stops. Follow the paths towards the rock-cut pools.'],
    photo: ['පොකුණේ පිටත කෙළවරකින් පඩි හා පර්වතය එක රාමුවකට ගන්න. පොකුණට බසින්න එපා.', 'Frame the steps and surrounding rock from outside a pool corner. Stay out of the basin.'],
  },
  'tissa-wewa': {
    context: ['තිසා වැව පූජා නගරයේ පැරණි ජල පද්ධතියේ කොටසකි. රණමසු උයනේ කුඩා පොකුණු බැලූ පසු වැව් බැම්මේ විශාල පරිමාණය සසඳන්න.', 'Tissa Wewa belongs to the ancient city’s water landscape. The bund is easier to appreciate after seeing the far smaller pools of Ranmasu Uyana nearby.'],
    arrival: ['ඉසුරුමුණිය අසල අනුරාධපුර තිසා වැව තෝරන්න. රථයෙන් බැසීමට බැම්මේ ආරක්ෂිත ස්ථානයක් තෝරන්න.', 'Choose Tissa Wewa in Anuradhapura near Isurumuniya and arrange a safe drop-off along the bund.'],
    photo: ['වැව් බැම්ම රූපයේ දාරයකින් ඇතුළට ගෙන ජල තලය විවෘතව තබන්න. ගමනාගමනයට ඉඩ දෙන්න.', 'Use the bund as a leading line into the open water, leaving room for traffic to pass.'],
  },
  basawakkulama: {
    context: ['අභය වැව ලෙසද හැඳින්වෙන බසවක්කුලම පැරණි නගරයේ බටහිර වැව් පෙදෙසට අයත් වේ. විවෘත ජලය හරහා සෑය සහිත ක්ෂිතිජය බලන්න.', 'Basawakkulama, also called Abhaya Wewa, forms part of the old city’s western water landscape. Its open water gives a long view towards the sacred skyline.'],
    arrival: ['සිතියමේ අභය වැව හෝ බසවක්කුලම යන නම තෝරා පූජා නගරය පැත්තේ බැම්ම වෙත යන්න.', 'Choose Abhaya Wewa or Basawakkulama and approach the bund from the Sacred City side.'],
    photo: ['ඉවුරේ සිට ජලයට ඉඩ තබා දුරින් පෙනෙන සෑය ඇතුළත් පුළුල් දසුනක් ගන්න.', 'Use the water as foreground and leave the distant stupa small in the wider skyline.'],
  },
  'nuwara-wewa': {
    context: ['නුවර වැව අනුරාධපුරයේ නැගෙනහිර පැත්තේ පුළුල් වැව් තලයකි. ගොඩබිම, බැම්ම හා විවෘත ජලය හමුවන තැනින් වාරි භූ දර්ශනය කියවන්න.', 'Nuwara Wewa is a broad reservoir east of the city. From the public shore, look at how the bund separates the open water from the land beyond it.'],
    arrival: ['නූතන අනුරාධපුරය පැත්තෙන් ඉවුර තෝරා කෙටි ගමනකට ආපසු හැරෙන ස්ථානයක් කලින් තීරණය කරන්න.', 'Approach the shore from modern Anuradhapura and choose a turnaround point for a short out-and-back walk.'],
    photo: ['ඉවුරේ ගස් හෝ පැළෑටි ඉදිරිපසට ගෙන ඈත ජල තලය රාමු කරන්න.', 'Use shore vegetation to frame the expanse of water and distant bank.'],
  },
  mihintale: {
    context: ['මිහිඳු හිමියන් ශ්‍රී ලංකාවට බුදු දහම හඳුන්වා දුන් සම්ප්‍රදාය හා මිහින්තලේ බැඳී ඇත. ගල් පඩි හා මළු කඳු බෑවුමට ගැළපෙන පරිදි සකස් වී ඇත.', 'Mihintale is associated with Mahinda and the introduction of Buddhism to Sri Lanka. Flights of stone steps and terraces organise the ascent through the hillside.'],
    arrival: ['අනුරාධපුරයෙන් මිහින්තලේ පහළ පඩිපෙළට රථයෙන් යන්න. ඉහළ මළුව ප්‍රධාන ඉලක්කය කරගන්න.', 'Travel from Anuradhapura to the lower stairway and make the upper terrace your first objective.'],
    photo: ['පළල් ගල් පඩිපෙළේ පසෙකින් පඩි ඉහළට ගලා යන රාමුවක් ගන්න. මාර්ගයෙන් ඉවත් නොවන්න.', 'From the side of the broad staircase, align the rising steps through the frame while leaving the route clear.'],
  },
  'kaludiya-pokuna': {
    context: ['මිහින්තලේ බටහිර බෑවුමේ පොකුණ අසල ලෙන් හා ආරාම අවශේෂ පිහිටයි. ජල තලයෙන් ඉහළ පර්වත අතර ලෙන් සැඟවෙන ආකාරය බලන්න.', 'On Mihintale’s western slope, the pool sits below boulders and monastic shelters. Look at how the rock spaces step up the hillside above the water.'],
    arrival: ['මිහින්තලේ ප්‍රධාන පඩිපෙළට පෙර කළුදිය පොකුණේ වෙනම පිවිසුම සිතියමේ තෝරන්න.', 'Use the separate Kaludiya Pokuna approach before or after the main Mihintale stairway visit.'],
    photo: ['ඉවුරෙන් පොකුණ සහ ඉහළ පර්වත තලය එකට ගන්න. ජල දාරයෙන් ආරක්ෂිත දුරක් තබන්න.', 'From the bank, place the water below the rocks in the same frame and keep back from the edge.'],
    source: 'https://www.uniquesrilanka.com/heritage/kaludiya-pokuna-of-mihintale',
  },
  'rajagiri-lena': {
    context: ['රාජගිරි ලෙනේ පර්වත යට ඇති ස්වාභාවික ඉඩ පුරාණ ආරාමවාසීන් භාවිත කළහ. පර්වත දාරය, ලෙන් කට සහ ඉදිරියෙන් ඇති පියගැට සසඳන්න.', 'Rajagiri Lena preserves spaces adapted under boulders for monastic use. Compare the natural overhang with the shaped approaches to the shelters.'],
    arrival: ['මිහින්තලේ සිට රාජගිරි ලෙන වෙනම සොයා බෑවුමේ පහළ මාර්ගයෙන් ගමන ආරම්භ කරන්න.', 'Use the Rajagiri Lena search as a separate stop near Mihintale and start at the foot of the slope.'],
    photo: ['වියළි මංපෙතෙන් ලෙනේ විවරය හා එය ආවරණය කරන පර්වතය එක් රාමුවකට ගන්න.', 'From the dry path, frame a shelter with the overhanging rock that protects it.'],
    source: 'https://www.tikalanka.com/sri-lanka/explore-sri-lanka/cultural-triangle/mihintale/mihintale-site-details',
  },
  'nachchaduwa-wewa': {
    context: ['නාච්චාදූව වැව කෘෂිකාර්මික බිම්වලට ජලය බෙදා දෙන වාරි පද්ධතියකි. බැම්මේ සිට විවෘත ජල තලය හා පහළ භූමිය අතර උස වෙනස බලන්න.', 'Nachchaduwa feeds an irrigation network serving surrounding farmland. The height difference between the reservoir and the land below makes the scheme’s function visible.'],
    arrival: ['අනුරාධපුරයෙන් නාච්චාදූව දෙසට රථයෙන් යන්න. ආපසු ගමනට පෙර බැම්මේ නීත්‍යානුකූලව රථය නවත්වන ස්ථානය තෝරන්න.', 'Drive from Anuradhapura towards Nachchaduwa and agree on a legal stopping point before taking a shore walk.'],
    photo: ['පොදු මාර්ගයෙන් බැම්ම සහ වැව් තලය ගන්න. වාන් දොරටු හා සේවා බිම්වලට ඇතුළු නොවන්න.', 'Frame the bund and reservoir from the public side and leave the sluices and service areas alone.'],
  },
  'avukana-buddha': {
    context: ['අවුකනේ හිටි බුද්ධ පිළිමය පර්වතයෙන් කැටයම් කර ඇත. අතේ මුද්‍රාව, සිවුරේ දිග නැමි සහ පර්වතයට සම්බන්ධ පිටුපස කොටස සසඳන්න.', 'The tall standing Buddha at Avukana is cut from the rock. Compare the raised hand, long robe folds and the way the figure remains connected to the stone behind it.'],
    arrival: ['අනුරාධපුරයෙන් රථයෙන් අවුකන විහාර පිවිසුමට යන්න. කලා වැව වෙනම නැවතුමකට තබන්න.', 'Drive to the Avukana temple entrance from Anuradhapura and plan a separate stop for Kala Wewa.'],
    photo: ['මළුවේ පිටුපසින් පාදම හා හිස දෙකම ඇතුළත් සිරස් රාමුවක් තෝරන්න.', 'Stand well back in the court and use a vertical frame that includes both pedestal and head.'],
  },
  'kala-wewa': {
    context: ['ධාතුසේන රජු සමඟ බැඳුණු කලා වැව උතුරු මැද පළාතේ පැරණි වාරි උරුමයකි. දිගු බැම්ම ජලය රඳවා ගන්නා භූමි සැලැස්ම හඳුන්වයි.', 'Associated with King Dhatusena, Kala Wewa belongs to Sri Lanka’s ancient irrigation landscape. Its long bund makes the scale of the earthwork clear.'],
    arrival: ['අවුකනෙන් පසු කලා වැව් බැම්ම වෙනම රථ නැවතුමකට තබන්න. ආපසු මාර්ගය රියදුරු සමඟ කලින් සලසන්න.', 'After Avukana, plan a separate reservoir-side stop and agree on the return route with your driver.'],
    photo: ['බැම්මේ ආරක්ෂිත තැනකින් ජල තලය හා දුර ඉවුර රාමුවට එක් කරන්න.', 'Use a safe setback on the bund to include both open water and the distant shore.'],
  },
  vijithapura: {
    context: ['විජිතපුර සටන පිළිබඳ වංශකථා සමඟ විජිතපුර විහාරය බැඳී ඇත. අද නරඹන්නේ වන්දනා මළුව හා එහි සෑයයි.', 'The site is associated with chronicle accounts of the battle of Vijithapura. Today the visit centres on the working temple court and its stupa.'],
    arrival: ['කලා වැව අසල විජිතපුර රජමහා විහාරයේ පිවිසුම සිතියමෙන් තෝරන්න.', 'Choose the Vijithapura Raja Maha Viharaya entrance near Kala Wewa as a separate temple stop.'],
    photo: ['මළුවේ පැත්තෙන් සෑය හා ප්‍රවේශ මාර්ගය එකට ගන්න. පූජා කරන අයට ඉඩ දෙන්න.', 'From the edge of the court, frame the stupa with its approach and leave space for worshippers.'],
    source: 'https://www.360view.lk/vijithapura-raja-maha-viharaya/',
  },
  ritigala: {
    context: ['රිටිගල වනාන්තරයේ ගල් අතුරන ලද මාර්ග හා උස් වේදිකා පුරාණ ආරාමයක සැලැස්ම පෙන්වයි. පහළ කොටසේ ගල් වැඩ හා වනාන්තර බෑවුම එකට නිරීක්ෂණය කරන්න.', 'Stone paths and raised platforms trace a former monastery through the Ritigala forest. The lower complex shows how its stonework responds to the slope.'],
    arrival: ['රක්ෂිතය පොදුවේ සෙවීම වෙනුවට ආරාම නටබුන් පිවිසුම තෝරන්න. ගල් මාර්ගයෙන්ම පිවිසුමට ආපසු එන්න.', 'Use the archaeological entrance for the monastery and return along the marked stone path.'],
    photo: ['ගල් මාර්ගයේ පහළ තැනකින් වේදිකාව හා ඉහළ ගස් රාමු කරන්න. තෙත් ගල් මත ඉක්මන් නොවන්න.', 'From a lower point on the path, frame the platform rising into the trees and take care on wet stone.'],
    source: 'https://ccf.gov.lk/vsl/contact',
  },
  thanthirimale: {
    context: ['තන්තිරිමලේ විහාරය විවෘත ගල් තලාවක් මත විහිදෙයි. බෝධිය හා පර්වතයට කැටයම් කළ බුද්ධ රූප බැලීමට ගල් තලාවේ මට්ටම් වෙනස් වන අයුරු බලන්න.', 'Thanthirimale spreads across an exposed rock plateau. The Bodhi tree and rock-carved figures occupy different levels of the temple landscape.'],
    arrival: ['තන්තිරිමලේ විහාර පරිශ්‍රයෙන් අරඹා සලකුණු කළ මංපෙතෙන් පර්වත කැටයම් වෙත යන්න.', 'Start at the Thanthirimale temple precinct and use the marked paths towards the carvings.'],
    photo: ['වියළි, නියමිත මාර්ගයකින් ගල් තලාව ඉදිරිපසට ගෙන බෝධිය හෝ කැටයම පසුබිමට ගන්න.', 'On a dry marked path, use the expanse of rock as foreground to the Bodhi tree or carved figures.'],
  },
  sasseruwa: {
    context: ['සැස්සේරුවේ බුද්ධ රූපය පර්වතයෙන් මතු වන හිටි ප්‍රතිමාවකි. අවුකන සමඟ සැසඳීමේදී අතේ පිහිටීම හා පසුබිම් ගල සමඟ ඇති සම්බන්ධය බලන්න.', 'The standing Sasseruwa figure emerges from the cliff. Compare its hand position and connection to the rock with the image at Avukana.'],
    arrival: ['රැස් වෙහෙර විහාරය සිතියමේ තෝරා විහාර මංපෙතෙන් ප්‍රතිමාව වෙත යන්න.', 'Choose Res Vehera as the approach and follow the temple path to the statue.'],
    photo: ['මංපෙතේ පසෙකට වී ප්‍රතිමාවට අමතරව පසුබිමේ පර්වත කොටසද රාමුවට ගන්න.', 'Step to the side of the public path and leave part of the cliff in frame to show how the figure was carved.'],
    source: 'https://lakpura.com.cn/pages/sasseruwa-buddha-statue',
  },
};
