import type { Place } from './nearby';

const pilgrimageSites = new Set(['ruwanwelisaya', 'lovamahapaya', 'thuparamaya', 'mirisawetiya', 'lankaramaya', 'abhayagiri', 'jetavanaramaya']);
const abhayagiriMonuments = new Set(['kuttam-pokuna', 'samadhi-buddha', 'ratnaprasada', 'mahasena-moonstone', 'eth-pokuna']);
const ccfAnuradhapura = 'https://ccf.gov.lk/heritage-sites/anuradhapura/';
const irrigation = 'https://www.irrigation.gov.lk/web/index.php?id=59&itemid=168&lang=en&option=com_content&view=article';
const archaeology = 'https://archaeology.gov.lk/';
const pilgrimageSource = 'https://ir.lib.ruh.ac.lk/xmlui/bitstream/handle/iruor/92/AP-6496-77.pdf?isAllowed=y&sequence=1';

export function stewardship(place: Place) {
  switch (place.slug) {
    case 'abhayagiri-museum':
      return {
        si: 'අභයගිරි කෞතුකාගාරය පවත්වාගෙන යන්නේ මධ්‍යම සංස්කෘතික අරමුදලයි.',
        en: 'The Central Cultural Fund operates the Abhayagiriya Museum.',
        source: 'https://ccf.gov.lk/museums/abhayagiriya-museum/',
      };
    case 'anuradhapura-archaeological-museum':
      return {
        si: 'අනුරාධපුර පුරාවිද්‍යා කෞතුකාගාරය ශ්‍රී ලංකා පුරාවිද්‍යා දෙපාර්තමේන්තුව පවත්වාගෙන යයි.',
        en: 'Sri Lanka’s Department of Archaeology operates the Anuradhapura Archaeological Museum.',
        source: 'https://archaeology.gov.lk/index.php/about/sections/museums',
      };
    case 'kala-wewa':
      return {
        si: 'කලා වැවේ බැම්ම සහ වාන් දොරටු කළමනාකරණය කරන්නේ ශ්‍රී ලංකා මහවැලි අධිකාරියේ ප්‍රධාන වේලි හා ජලාශ මෙහෙයුම් අංශයයි.',
        en: 'The Mahaweli Authority’s Major Dams and Reservoir Operations Division manages the dam and gates at Kala Wewa.',
        source: 'https://beta.parliament.lk/uploads/documents/paperspresented/1669260916031884.pdf#page=52',
      };
    case 'ritigala':
      return {
        si: 'රිටිගල ආරාම නටබුන් සඳහා අඩවි සම්බන්ධතා මධ්‍යම සංස්කෘතික අරමුදල සපයයි. පුරාවිද්‍යා භූමියේ ප්‍රවේශය ගැන එම කාර්යාලයෙන් විමසන්න.',
        en: 'The Central Cultural Fund provides the site contact for the Ritigala archaeological ruins. Use that office for questions about access to the monastery.',
        source: 'https://ccf.gov.lk/vsl/contact',
      };
  }
  if (place.type === 'water') return {
    si: 'මෙම වැව ශ්‍රී ලංකා වාරිමාර්ග දෙපාර්තමේන්තුවේ අනුරාධපුර කලාපයේ වාරි යෝජනා ක්‍රමයකි. දෙපාර්තමේන්තුව වාරි මෙහෙයුම් හා නඩත්තුව භාර ගනී.',
    en: 'This reservoir belongs to the Anuradhapura Irrigation Region. Sri Lanka’s Irrigation Department handles irrigation operations and maintenance.',
    source: irrigation,
  };
  if (pilgrimageSites.has(place.slug)) return {
    si: 'මෙය අටමස්ථානයට අයත් පූජා ස්ථානයකි. අටමස්ථානාධිපති යටතේ එහි ආගමික පරිපාලනය සිදුවේ.',
    en: 'This is one of the eight sites of the Atamasthana. Its religious administration comes under the Atamasthanadhipati, the chief incumbent of the sacred sites.',
    source: pilgrimageSource,
  };
  if (abhayagiriMonuments.has(place.slug)) return {
    si: 'මෙම ස්මාරකය අභයගිරි ආරාම සංකීර්ණයට අයත් වේ. මධ්‍යම සංස්කෘතික අරමුදලේ අනුරාධපුර ව්‍යාපෘතිය අභයගිරි පුරාවිද්‍යා සංරක්ෂණ කටයුතුවල නිරත වේ.',
    en: 'This monument belongs to the Abhayagiri monastic complex. The Central Cultural Fund’s Anuradhapura project carries out conservation work in the Abhayagiri area.',
    source: ccfAnuradhapura,
  };
  if (place.type === 'temple') return {
    si: 'වන්දනා හා මළුවට පිවිසීම පිළිබඳ උපදෙස් විහාර පරිපාලනයෙන් ලබාගන්න. පුරාවිද්‍යා සංරක්ෂණ කටයුතු සඳහා ශ්‍රී ලංකා පුරාවිද්‍යා දෙපාර්තමේන්තුව අදාළ රාජ්‍ය ආයතනයයි.',
    en: 'The local temple administration is the point of contact for worship and access to the court. Sri Lanka’s Department of Archaeology is the public authority for archaeological conservation.',
    source: archaeology,
  };
  return {
    si: 'මෙහි පුරාවිද්‍යා ස්මාරක පිළිබඳ රාජ්‍ය වගකීම ශ්‍රී ලංකා පුරාවිද්‍යා දෙපාර්තමේන්තුවට අයත් ය. භූමියේ ප්‍රවේශ දැන්වීම් අනුගමනය කරන්න.',
    en: 'Sri Lanka’s Department of Archaeology is the statutory authority for the archaeological remains. Follow the site signs for public access.',
    source: archaeology,
  };
}
