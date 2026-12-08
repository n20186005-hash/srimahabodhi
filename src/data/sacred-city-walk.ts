import { places } from './nearby';

export const sacredWalkPath = '/routes/sacred-city-half-day/';

const stops = [
  {
    slug: 'jaya-sri-maha-bodhi',
    minutes: '35–45',
    accessSi: 'මහමෙව්නා උයනේ ජය ශ්‍රී මහා බෝධි පරිශ්‍රයේ වන්දනා පිවිසුමෙන් අරඹන්න. පාවහන් තබන තැන හා ඇතුළුවන පෝලිම එහි දැන්වීම් අනුව තෝරන්න.',
    accessEn: 'Start at the signed pilgrim entrance to the Jaya Sri Maha Bodhi precinct in the Mahamewna Gardens. Follow the entrance signs for the queue and shoe storage.',
    visitSi: 'බෝ මළුවේ වන්දනාකරුවන්ට ඉඩ තබා බෝධිය වටා ඇති වැට හා පූජා මළු බලන්න. පිටවූ පසු රුවන්වැලි සෑය දෙසට යන පොදු මාර්ගය ගන්න.',
    visitEn: 'Give worshippers room in the Bodhi courtyard and look at the enclosure and offering terraces. On leaving, take the public path towards Ruwanwelisaya.',
  },
  {
    slug: 'lovamahapaya',
    minutes: '10–15',
    accessSi: 'බෝධිය හා රුවන්වැලි සෑය අතර පොදු මාර්ගයේ සිට ගල් කණු පේළි බලන්න. වැටෙන් පිටත රැඳෙන්න.',
    accessEn: 'Use the public path between the Bodhi precinct and Ruwanwelisaya. View the pillars from outside the boundary.',
    visitSi: 'පැත්තකට ගොස් කණු පේළි දිගට පෙනෙන කෝණයක් තෝරන්න. ගමන් මාර්ගය අවහිර නොකර කෙටි නැවතුමක් ගෙන ඉදිරියට යන්න.',
    visitEn: 'Step to one side to look along the rows of stone columns. Make this a brief stop and keep the path clear for other visitors.',
  },
  {
    slug: 'ruwanwelisaya',
    minutes: '35–45',
    accessSi: 'බෝධිය දෙසින් එන පොදු මාර්ගයෙන් රුවන්වැලි සෑයේ දැන්වීම් සහිත වන්දනා පිවිසුමට යන්න. පිටත මළුවේදී පාවහන් පිළිබඳ උපදෙස් බලන්න.',
    accessEn: 'Follow the public path from the Bodhi side to the signed pilgrim entrance. Check the footwear signs before entering the stupa courtyard.',
    visitSi: 'මුලින් ඇත් පවුර බලන්න. පසුව වන්දනාකරුවන්ගේ ගමන් දිශාව අනුව සෑය වටා යන්න. ථූපාරාමයට යෑමට පිටත පොදු මාර්ගයට ආපසු එන්න.',
    visitEn: 'Look along the elephant wall, then follow the flow of worshippers around the dome. Return to the public path for the walk to Thuparamaya.',
  },
  {
    slug: 'thuparamaya',
    minutes: '20–30',
    accessSi: 'රුවන්වැලි සෑයෙන් උතුරට යන පොදු මාර්ගයෙන් ථූපාරාමයේ සලකුණු කළ මළුවේ පිවිසුමට යන්න.',
    accessEn: 'Take the public approach north from Ruwanwelisaya and use the signed entrance to the Thuparamaya courtyard.',
    visitSi: 'මළුවේ දාරයෙන් සෑය වටා ඇති ගල් කණු වළලු දෙස බලන්න. මෙතැනින් ගමන අවසන් කර කලින් සකස් කරගත් ත්‍රිරෝද රථයක් ගන්න හෝ පොදු මාර්ගයෙන් ආපසු යන්න.',
    visitEn: 'From the edge of the courtyard, look across the rings of stone columns around the dome. Finish here and use a prearranged tuk-tuk or walk back along the public approach.',
  },
];

const bodhi = {
  si: 'ජය ශ්‍රී මහා බෝධිය', en: 'Jaya Sri Maha Bodhi',
  href: '/#location', map: 'https://maps.app.goo.gl/Xm4DV3tAoWF94of36',
};

export const sacredWalkStops = stops.map((stop) => {
  const place = stop.slug === 'jaya-sri-maha-bodhi' ? bodhi : places.find((candidate) => candidate.slug === stop.slug);
  if (!place) throw new Error(`Missing sacred city walking stop: ${stop.slug}`);
  return { ...stop, si: place.si, en: place.en, href: place.href, map: place.map };
});

export const sacredWalkMap = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
  api: '1',
  origin: 'Jaya Sri Maha Bodhi, Anuradhapura, Sri Lanka',
  destination: 'Thuparamaya, Anuradhapura, Sri Lanka',
  waypoints: 'Lovamahapaya, Anuradhapura, Sri Lanka|Ruwanweli Maha Seya, Anuradhapura, Sri Lanka',
  travelmode: 'walking',
}).toString();
