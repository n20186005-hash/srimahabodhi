import type { Place } from './nearby';

type Pair = readonly [si: string, en: string];
type LocalTip = { address?: string; priority: Pair };

export const ccfPrices = 'https://ccf.gov.lk/is/index.php';
export const ccfBooking = 'https://www.eservices.ccf.gov.lk/eticketing/landing';
export const templeHours = 'https://www.google.com/maps/search/Ruwanwelisaya%20Dagoba%20Anuradhapura';
export const museumNotice = 'https://archaeology.gov.lk/index.php/updates/news/anuradhapura-archaeological-museum-temporarily-closed';

const localTips: Record<string, LocalTip> = {
  ruwanwelisaya: { address: 'Abhayawewa Road', priority: ['කාලය අඩු නම් පිටත මළුවේ සිට ඇත් පවුරත් සෑයත් බලන්න. සෑය වටා සම්පූර්ණයෙන් යෑම ඊළඟ වතාවට තබන්න.', 'On a short visit, see the elephant wall and dome from the outer court. Save the full circuit for another visit.'] },
  lovamahapaya: { priority: ['බෝධියේ සිට සෑයට යන අතර කෙටි නැවතුමක් තබන්න. කණු ගණනට වඩා ඒවා එක පෙළට පිහිටා ඇති අයුරු බලන්න.', 'Make this a short stop on the way from the Bodhi tree to the stupa. Look at how the rows align across the site.'] },
  thuparamaya: { priority: ['සුදු සෑය නරඹා අවසන් නොකර, ගල් කණු වට දෙකක් එකවර පෙනෙන තැනක් සොයන්න.', 'Spend your short stop finding an angle that shows two rings of columns around the white stupa.'] },
  jetavanaramaya: { priority: ['කාලය අඩු නම් ඈත සිට සෑය සම්පූර්ණයෙන් බලා පාදමේ ගඩොල් බැඳීම ළඟින් බලන්න. කෞතුකාගාරයට වෙනම කාලයක් තබන්න.', 'See the full stupa from a distance and a section of brickwork up close. Give the museum a separate time slot.'] },
  mirisawetiya: { priority: ['වැවට යාමට පෙර සෑයේ මළුවට ඇතුළු වී පැත්තකින් සුදු ගෝලය බලන්න. තිසා වැව සඳහා වෙනම නැවතුමක් තබන්න.', 'Pause at the side of the stupa court for the white dome, then make a separate stop at Tissa Wewa.'] },
  isurumuniya: { priority: ['පියගැට නැඟීමට කාලය නැත්නම් පහළ පොකුණ සහ ඒ අසල ඇත් කැටයම් කෙරෙහි අවධානය දෙන්න.', 'If time is short, focus on the lower pond and its elephant carvings and leave the stair climb for later.'] },
  'dakkhina-stupa': { priority: ['එක් පැත්තකින් පහත් ගඩොල් වට කිහිපය බලන්න. එය මිරිසවැටියේ ප්‍රතිසංස්කරණය කළ සෑය සමඟ සසඳන්න.', 'Choose one side to study the low brick courses, then compare their profile with the restored dome at Mirisawetiya.'] },
  vessagiriya: { priority: ['පර්වත පාමුල කෙටි කොටසකින් ලෙන් කටක් සහ වැසි දිය කටාරමක් සොයන්න. සියලු ලෙන් සොයා යාම අවශ්‍ය නැත.', 'Follow a short stretch at the foot of the boulders and pick out a cave mouth and a drip ledge. There is no need to seek out every shelter.'] },
  'anuradhapura-archaeological-museum': { priority: ['නඩත්තු කාලයේ එළිමහන් නැවතුමක් ලෙස රුවන්වැලි සෑය හෝ ලෝවාමහාපාය තෝරන්න.', 'During the maintenance closure, use the time for an outdoor stop at Ruwanwelisaya or Lovamahapaya.'] },
  abhayagiri: { address: 'Watawandana Road', priority: ['සෑයේ දුර දසුන හා පාදමේ ළඟ දසුන ප්‍රමුඛ කරගන්න. පොකුණු සහ කෞතුකාගාරය වෙනම නැවතුම් ලෙස තබන්න.', 'Prioritise a distant view of the stupa and a closer look at its base. Treat the ponds and museum as separate stops.'] },
  'abhayagiri-museum': { priority: ['කාලය අඩු නම් ආරාම සිතියම හා ෆාහියන් හිමියන් පිළිබඳ ප්‍රදර්ශනයෙන් අරඹන්න.', 'Start with the site plan and the display about Fa-Xian if you have time for only part of the museum.'] },
  'kuttam-pokuna': { priority: ['ඉහළ මංපෙතේ සිට පොකුණු දෙකේ ප්‍රමාණ සහ පඩිපෙළ සසඳන්න.', 'Use the upper path to compare the different sizes and stairways of the two pools in one stop.'] },
  'samadhi-buddha': { priority: ['ප්‍රතිමාවේ මුහුණ හා ධ්‍යාන මුද්‍රාවේ දෑත් ඉදිරිපසින් බලන්න. වන්දනාකරුවන් ඉදිරියේ රැඳී නොසිටින්න.', 'Take a brief frontal look at the face and the hands in meditation, then step aside for worshippers.'] },
  ratnaprasada: { priority: ['මුරගල පමණක් නොව ඊට යාබද පඩි හා දොර පාදමද එකවර බලන්න.', 'Use your time at the entrance to read the guardstone, stairs and threshold as a group.'] },
  'mahasena-moonstone': { priority: ['පහණට නැඟීමෙන් වළකින්න. පිටත සත්ව පෙළෙන් මැද නෙළුම් රටාවට ඇස ගෙන යන්න.', 'Stay off the carving and follow its bands from the animals on the outside to the lotus at the centre.'] },
  lankaramaya: { priority: ['මළුවේ කෙළවරකින් සෑය සහ කණු වටය බලන්න. ථූපාරාමය සමඟ සසඳන්න.', 'From the edge of the courtyard, view the dome and columns together and compare their layout with Thuparamaya.'] },
  'eth-pokuna': { priority: ['බැම්මේ එක් කෙළවරකින් පොකුණේ දිග බලන්න. දාරය වටා සම්පූර්ණයෙන් යෑම අවශ්‍ය නැත.', 'See the length of the tank from one corner and skip a full circuit of the edge.'] },
  asokaramaya: { priority: ['කෙටි නැවතුමකදී පන්කුලිය ප්‍රතිමාව බලන්න. පසුව එය වටා ඇති ගල් පාදම් නිරීක්ෂණය කරන්න.', 'In a short stop, see the seated Pankuliya figure first and then look for the foundations around it.'] },
  'kiribath-vehera': { priority: ['වැසි පසු මංපෙත තෙත් නම් ගඩොල් සෑය මාර්ගයෙන් බලන්න. අවට නටබුන් අතරට නොයන්න.', 'If the ground is wet, view the brick mound from the path and leave the outlying ruins for drier conditions.'] },
  'ranmasu-uyana': { priority: ['මුලින් පර්වතයට කැපූ පොකුණු සහ නාලිකා බලන්න. ඉතිරි කාලය තිසා වැව් බැම්මට තබන්න.', 'Start at the rock-cut pools and channels. Use any remaining time for the Tissa Wewa bund.'] },
  'tissa-wewa': { priority: ['තිසා වැව් බැම්මේ කෙටි කොටසක ඉදිරියට ගොස් එම මාර්ගයෙන්ම ආපසු එන්න.', 'Walk a short out-and-back stretch of the bund so you can return to the same pickup point.'] },
  basawakkulama: { priority: ['සෑය දෙසට විවෘත දසුනක් ලැබෙන තැනක බැම්මෙන් ජලය හරහා බලන්න.', 'Look for an open view of the Sacred City across the water from the bund.'] },
  'nuwara-wewa': { priority: ['නගරය පැත්තේ ඉවුරෙන් ආරම්භ කර ආපසු හැරෙන ස්ථානයක් කලින් තෝරන්න.', 'Start on the city-side shore and pick a turnaround point before beginning the walk.'] },
  mihintale: { priority: ['කාලය හෝ ශක්තිය අඩු නම් ප්‍රධාන පඩිපෙළෙන් ඉහළ මළුවට පමණක් යන්න. අමතර ගල් නැගීම් අත්හරින්න.', 'If time or energy is limited, use the main stairs to the upper terrace and skip the optional rock climbs.'] },
  'kaludiya-pokuna': { priority: ['පොකුණේ ඉවුරෙන් ජලය හා ලෙන් ඇති බෑවුම බලන්න. පර්වතයට නැඟීම අවශ්‍ය නැත.', 'View the water and the rock shelters above it from the bank. There is no need to climb the rocks.'] },
  'rajagiri-lena': { priority: ['වැසි පසු පහළ වියළි මංපෙතට සීමා වී පර්වත වැස්ම බලන්න.', 'After rain, use the lower dry path for a view of the overhanging rock and leave the upper steps for another visit.'] },
  'nachchaduwa-wewa': { priority: ['රථය ආරක්ෂිතව නවතා පොදු පැත්තෙන් බැම්ම සහ වගා බිම අතර උස වෙනස බලන්න.', 'Stop safely on the public side and look at the difference in height between the water and the farmland below.'] },
  'avukana-buddha': { address: 'Awkana Temple Road', priority: ['පළමුව ඈතින් සම්පූර්ණ ප්‍රතිමාව බලන්න. ළඟට ගොස් දකුණු අත හා සිවුරේ නැමි නිරීක්ෂණය කරන්න.', 'See the whole statue from the back of the court, then move closer to study the raised right hand and robe folds.'] },
  'kala-wewa': { priority: ['අවුකනෙන් පසු බැම්මේ ආරක්ෂිත තැනකින් ජලය බලන්න. සේවා මාර්ග හා වාන් දොරටු මඟ හරින්න.', 'After Avukana, stop for a water view from an open public section near the bund and leave the service roads and gates clear.'] },
  vijithapura: { priority: ['කාලය අඩු නම් විහාර මළුව හා සෑය වෙත අවධානය දෙන්න. වැව සඳහා වෙනම නැවතුමක් තබන්න.', 'Spend your short stop in the temple courtyard by the stupa and keep the reservoir as a separate visit.'] },
  ritigala: { priority: ['ගල් මාර්ගයේ පහළ ආරාම කොටසට මුල් තැන දෙන්න. ආපසු යෑමට පෙර හැරෙන වේලාව තීරණය කරන්න.', 'Prioritise the lower monastery along the stone path and set a turnaround time before walking deeper into the forest.'] },
  thanthirimale: { priority: ['තෙත් ගල් හෝ තද උණුසුම තිබේ නම් විහාර මළුව සහ පහළ ගල් දසුන්වලට සීමා වන්න.', 'On wet rock or in strong heat, keep the visit to the temple court and the lower viewpoints.'] },
  sasseruwa: { priority: ['කෙටි නැවතුමකදී ඉදිරිපසින් රූපය බලන්න. අවුකන සමඟ සසඳන්න අත සහ පසුබිම් ගල මතක තබා ගන්න.', 'For a short stop, view the statue head-on and note the hand and its connection to the cliff for comparison with Avukana.'] },
};

const typeLabels: Record<Place['type'], Pair> = {
  temple: ['බෞද්ධ වන්දනා ස්ථානය', 'Buddhist pilgrimage site'],
  ruins: ['පුරාවිද්‍යා ස්ථානය', 'Archaeological site'],
  museum: ['පුරාවිද්‍යා කෞතුකාගාරය', 'Archaeological museum'],
  water: ['වාරි ජලාශය', 'Irrigation reservoir'],
};

const defaultWindow: Record<Place['type'], Pair> = {
  temple: ['උදෑසන වන්දනාවට පැමිණෙන්න', 'Plan a morning visit'],
  ruins: ['දිවා කාලයේ නරඹන්න', 'Visit in daylight'],
  museum: ['කෞතුකාගාරයේ දින කාලසටහන බලන්න', 'Check the museum’s schedule'],
  water: ['දිවා කාලයේ ඉවුරට යන්න', 'Visit the shore in daylight'],
};

export function visitDetails(place: Place) {
  const tip = localTips[place.slug];
  if (!tip) throw new Error(`Missing practical details for ${place.slug}`);
  const circuit = ['abhayagiri', 'jetavanaramaya', 'abhayagiri-museum', 'kuttam-pokuna', 'samadhi-buddha', 'ratnaprasada', 'mahasena-moonstone', 'eth-pokuna'].includes(place.slug);
  const closure = place.slug === 'anuradhapura-archaeological-museum';
  const paidRitigala = place.slug === 'ritigala';
  const publicPath = place.slug === 'lovamahapaya';
  const hours: Pair = closure ? ['නඩත්තුව සඳහා තාවකාලිකව වසා ඇත', 'Temporarily closed for maintenance']
    : place.slug === 'ruwanwelisaya' ? ['දිනපතා 06:00–22:00 · Google සිතියමේ සඳහන් වේලාව', 'Daily 06:00–22:00 · Hours listed on Google Maps']
    : publicPath ? ['දිවා කාලයේ පොදු මාර්ගයෙන් පිටත සිට බලන්න', 'View from the public path in daylight']
    : defaultWindow[place.type];

  return { ...tip, type: typeLabels[place.type], circuit, closure, paidRitigala, publicPath, hours };
}

export const localNames: Record<string, string> = {
  Anuradhapura: 'අනුරාධපුර',
  Mihintale: 'මිහින්තලේ',
  Nachchaduwa: 'නාච්චාදූව',
  Avukana: 'අවුකන',
  Kekirawa: 'කැකිරාව',
  Vijithapura: 'විජිතපුර',
  'Ritigala, Anuradhapura District': 'රිටිගල, අනුරාධපුර දිස්ත්‍රික්කය',
  Thanthirimale: 'තන්තිරිමලේ',
  'Res Vehera': 'රැස් වෙහෙර',
};

export const lookCloser: Record<string, Pair> = {
  ruwanwelisaya: ['ඇත් පවුර ළඟදී මළුව, උස් පාදම සහ ගෝලය යන මට්ටම් තුන වෙන්ව බලන්න. වන්දනාකරුවන් සෑය වටා ගමන් කරන විට මළුවේ භාවිතය පැහැදිලි වේ.', 'Read the court, raised platform and dome as three levels. As pilgrims circle the stupa, the broad platform’s role in the visit becomes clear.'],
  lovamahapaya: ['වැට දිගේ ඇවිද කණු අතර පරතරය බලන්න. එක් එක් කණුවට වඩා ඒවායේ සමස්ත පේළි රටාවෙන් ගොඩනැගිල්ලේ විශාලත්වය කියවන්න.', 'Walk along the fence and notice the spacing of the columns. Their repeated grid reveals the size of the former building.'],
  thuparamaya: ['කණුවක පාදය හා මුදුන වෙන වෙනම බලන්න. සෑයට වඩා පිටතින් පිහිටි කණු පෙළෙන් පැරණි ආවරණයේ පළල ගැන අදහසක් ලැබේ.', 'Study the foot and top of one surviving column. Then look across the ring to judge the breadth of the old shrine enclosure.'],
  jetavanaramaya: ['ගඩොල් සෑයේ පහළ කොටසට ආසන්න වූ විට තනි ගඩොලක පරිමාණය හා සම්පූර්ණ ගෝලයේ පරිමාණය සසඳන්න.', 'At the base, compare the size of a single brick with the mass of the dome. The contrast makes more sense after seeing the distant profile.'],
  mirisawetiya: ['සෑයට ළඟා වන පියගැට සහ එය වටා විවෘත මළුව සැලකිල්ලට ගන්න. වැව් ඉවුරෙන් වෙනස් වූ වන්දනා පරිසරයක් මෙහිදී හමුවෙයි.', 'Notice the steps and the open court around the dome. The defined worship space offers a different experience from the open reservoir shore nearby.'],
  isurumuniya: ['ඇත් කැටයම් ජලයට සාපේක්ෂව පිහිටා ඇති තැන බලන්න. පසුව ප්‍රදර්ශන ශාලාවේ තනි මූර්තියක් නරඹා එම අත්දැකීම් දෙක සසඳන්න.', 'Notice where the elephant reliefs sit in relation to the water. Compare that outdoor setting with the way individual sculptures are presented indoors.'],
  'dakkhina-stupa': ['ගඩොල් මට්ටම්වල වක්‍රය දිගේ දෑස ගෙන යන්න. ප්‍රතිසංස්කරණය කළ සෑයකට වඩා මෙහි ඉතිරිව ඇති ඉදිකිරීම් ස්ථර පහසුවෙන් පෙනේ.', 'Follow the curve of the low brick courses. Their exposed layers let you read the structure differently from a plastered stupa.'],
  vessagiriya: ['කටාරමක් ලෙන් විවරයට ඉහළින් දිවෙන තැන බලන්න. කැපූ එම රේඛාව සහ පර්වතයේ ස්වාභාවික දාරය වෙන්කර හඳුනා ගන්න.', 'Pick out the line cut above a shelter and compare it with the unworked rock edge nearby. This is how to recognise a drip ledge.'],
  'anuradhapura-archaeological-museum': ['නැවත විවෘත වූ පසු ලේබලයේ කැණීම් ස්ථානය කියවා පුරාවස්තුව නගර සිතියමේ එම පෙදෙසට සම්බන්ධ කරන්න.', 'After the museum reopens, read one findspot label and place its object in the corresponding part of the ancient city.'],
  abhayagiri: ['ගස් අතරින් ගෝලය හඳුනාගත් පසු මළුවට ගොස් පාදමේ පළල සසඳන්න. උතුරු ආරාමයේ ඉතිරි භූමියට මෙම සෑය දිශා ලක්ෂ්‍යයක් කරගන්න.', 'Once you have seen the dome through the trees, compare the width of the base in the courtyard. The stupa gives you a point of orientation for the surrounding monastery.'],
  'abhayagiri-museum': ['ආරාම සැලැස්මෙන් පොකුණු හෝ ගොඩනැගිල්ලක් තෝරා, එයින් හමු වූ දෑ ගැන ලේබල කියවන්න. පිටත නටබුන් බලන විට මෙම සම්බන්ධය මතක තබා ගන්න.', 'Pick a structure or pond on the site plan and read the labels for associated finds. Carry that connection into the outdoor visit.'],
  'kuttam-pokuna': ['පොකුණු දෙකෙහි පඩි ගැඹුරට යන ආකාරය සසඳන්න. ජලය ඇතුළු වූ පැත්ත හඳුනා ගැනීමට ගල් විවර බලන්න.', 'Compare how the steps descend into each pool, then look for the stone openings that show where water entered.'],
  'samadhi-buddha': ['ඉදිරිපසින් බැලූ විට උරහිස්වල සමමිතිය හා උකුල මත තබා ඇති දෑත් එකට නිරීක්ෂණය කරන්න.', 'From the front, take in the balanced shoulders and the folded hands together before moving out of the approach.'],
  ratnaprasada: ['පහළ පියගැටයෙන් ඉහළට දෑස ගෙන යන විට මුරගල දොරටුවේ පසෙක පිහිටා ඇති අයුරු බලන්න.', 'Read the doorway from the lowest step upward and notice how the guardstone marks one side of the entrance.'],
  'mahasena-moonstone': ['පහණේ හැඩය පඩිපෙළට ගැළපෙන අයුරු බලන්න. පඩිවලට සමීප වන විට කැටයම් වළලු කුඩා වන ආකාරය නිරීක්ෂණය කරන්න.', 'Notice how the semicircle fits against the stairs. Follow the bands as they narrow towards the doorway.'],
  lankaramaya: ['මළුවේ පැත්ත මාරු කර කණු දෙකක් අතරින් සෑය නැවත බලන්න. කණු රවුම පිහිටා ඇති ආකාරය වෙනස් දසුන් දෙකකින් කියවිය හැකිය.', 'Change sides in the court and look through a gap between two columns. The two viewpoints help you read the arrangement around the dome.'],
  'eth-pokuna': ['පොකුණේ දිගු සහ කෙටි පැති එකවර දැකිය හැකි තැනක් තෝරන්න. ගල් බැම්ම ජල රඳවනයක් සැකසූ අයුරු පෙන්වයි.', 'Choose a view that includes a long retaining wall and one end. The angle makes the rectangular storage basin easy to read.'],
  asokaramaya: ['පිළිමයේ ආවරණයෙන් ඔබ්බට බලා පාදම් ගල් කොතැන පිහිටා ඇත්දැයි සොයන්න. අද ආවරණය සහ පැරණි ආරාම භූමිය දෙකම එවිට පෙනේ.', 'Look beyond the statue shelter for the stone foundations. This puts the displayed figure into the wider monastic setting.'],
  'kiribath-vehera': ['පහත් ගඩොල් ගෝලය ඈත සිට හඳුනාගෙන පාමුල ඉතිරි පැරණි ගල් කොටස් වෙත දෑස යොමු කරන්න.', 'Identify the low dome from the path and then pick out the surviving stone fragments around the foot of the mound.'],
  'ranmasu-uyana': ['පොකුණු පඩියකින් ඇරඹී ගලට කපා ඇති නාලිකාව පොකුණ වෙත යන අයුරු බලන්න. පියගැට හා ජල මාර්ගය එකම සැලැස්මක කොටස්ය.', 'Start at a pool step and trace a carved channel towards the basin. The steps and water supply are parts of the same designed landscape.'],
  'tissa-wewa': ['බැම්මේ උසින් ජල තලය බලන්න. රණමසු උයනේ පර්වත පොකුණු හා මෙම විශාල රඳවාගැනීමේ භූමිය සසඳන්න.', 'View the water from bund level and contrast the broad storage landscape with the small rock-cut pools at Ranmasu Uyana.'],
  basawakkulama: ['වැව් තලය හරහා පූජා නගරය පෙනෙන දිශාව සොයන්න. ජලය හා සෑය අතර හිස් අවකාශය නගරයේ භූ සැලැස්ම කියවීමට ඉඩ දෙයි.', 'Look for the Sacred City across the reservoir. The clear space across the water makes the relationship between the tank and the city skyline visible.'],
  'nuwara-wewa': ['ජල පැත්ත හා බිම් පැත්ත දෙස මාරුවෙන් බලන්න. දිගු ජලාශ දසුන සහ නගරයට මුහුණ දෙන ඉවුර අතර වෙනස නිරීක්ෂණය කරන්න.', 'Look alternately across the open water and back towards land. The city-side shore and broad reservoir give two views from one short walk.'],
  mihintale: ['පඩිපෙළ කොටස් අතර මළු නිරීක්ෂණය කරන්න. කඳු බෑවුමේ ගමන එක දිගට නැඟීමකට වඩා නැවතුම් සහිත මාර්ගයක් බව එයින් පෙනේ.', 'Notice where broad terraces break up the stone stairs. The landings explain why the ascent works as a series of stages.'],
  'kaludiya-pokuna': ['ඉවුරේ සිට ජල තලය, පහළ පර්වත හා ඉහළ ලෙන් යන මට්ටම් තුන එකවර බලන්න.', 'Read the water, lower boulders and shelters above them as three levels from a single spot on the bank.'],
  'rajagiri-lena': ['ලා පැහැති විවරයක් සොයා එයට ඉහළින් පර්වතය කොපමණ ඉදිරියට නෙරා තිබේදැයි බලන්න.', 'Find a visible cave opening and look at how far the boulder projects above it. That is the shelter’s main architectural feature.'],
  'nachchaduwa-wewa': ['විවෘත ජල තලයෙන් වගා භූමිය දෙසට දෑස ගෙන යන්න. බැම්ම දෙපස උස වෙනස වාරි යෝජනා ක්‍රමය කියවීමට උපකාරී වේ.', 'Look from the reservoir side towards the cultivated land below. The bund shows how the two levels relate.'],
  'avukana-buddha': ['දුරින් සිට අත හා මුහුණ අතර පරිමාණය බලන්න. ළඟ දසුනෙන් සිවුරේ සිරස් නැමි සහ පසුබිම් ගල නිරීක්ෂණය කරන්න.', 'Read the proportion of hand and head from a distance, then look more closely at the robe folds and their relation to the rock.'],
  'kala-wewa': ['ජලය සහ දිගු බැම්ම රාමුවකට ගෙන සාමාන්‍ය වැව් දසුනකට වඩා එහි වාරි ඉදිකිරීමේ පරිමාණය බලන්න.', 'Take in the long line of the bund as well as the water. Its length gives the clearest sense of the irrigation earthwork.'],
  vijithapura: ['මළුවේ දොරටුවෙන් සෑය පෙනෙන ආකාරය බලන්න. අද විහාර භාවිතය හඳුනාගැනීමට පූජා මාර්ගය විවෘතව තබන්න.', 'Look at how the stupa appears on entering the court. Stay to the side so worshippers can keep using the approach.'],
  ritigala: ['ගල් අතුරන ලද මාර්ගයේ එක් කොටසක් සහ ඊට යාබද වේදිකාව සංසන්දනය කරන්න. බෑවුමේ ගමන් හා නතර වීම සඳහා වෙනස් මට්ටම් දෙකක් පෙනේ.', 'Compare a paved section of path with an adjacent platform. The difference in level shows how the hillside was organised for movement and stopping.'],
  thanthirimale: ['ගල් තලාවේ එක් මට්ටමකින් බෝධිය දෙසත් වෙනත් මට්ටමකින් කැටයම දෙසත් බලන්න. පර්වතය විහාර සැලැස්මේ කොටසකි.', 'Look towards the Bodhi tree from one level and a carved figure from another. The plateau itself is part of the temple’s design.'],
  sasseruwa: ['ප්‍රතිමාවේ දෑත හා සිරුරේ දාරය පර්වතයට සම්බන්ධ වන තැන් වෙත අවධානය දෙන්න.', 'Look at the outline of the hand and torso where they meet the cliff. These edges show how the figure relates to the original rock.'],
};
