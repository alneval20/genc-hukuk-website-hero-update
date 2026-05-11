import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Car,
  FileCheck2,
  Gavel,
  Handshake,
  HeartPulse,
  Home,
  Landmark,
  Scale,
  ScrollText,
  ShieldCheck,
  Users
} from "lucide-react";

export const brand = {
  name: "Genç Hukuk",
  subtitle: "Danışmanlık & Arabuluculuk",
  address: "Barbaros Hayrettin Paşa Mah. 1995 Sok. No:13 Akros İstanbul Kat:26 Daire:443 Esenyurt / İSTANBUL",
  mapQuery:
    "Barbaros Hayrettin Paşa Mah. 1995 Sok. No:13 Akros İstanbul Kat:26 Daire:443 Esenyurt İstanbul"
};

export const contacts = [
  {
    name: "Av. Doğukan GENÇ",
    phone: "0 (546) 547 49 49",
    phoneHref: "tel:+905465474949",
    email: "avdogukangenc@gmail.com",
    emailHref: "mailto:avdogukangenc@gmail.com",
    focus: ["Sigorta hukuku", "İcra hukuku", "Tazminat süreçleri", "Hukuki danışmanlık"]
  },
  {
    name: "Av. Arb. Bulut GENÇ",
    phone: "0 (546) 581 68 68",
    phoneHref: "tel:+905465816868",
    email: "avbulutgencc@gmail.com",
    emailHref: "mailto:avbulutgencc@gmail.com",
    focus: ["Arabuluculuk", "Dava takibi", "Danışmanlık hizmetleri", "Farklı hukuk alanlarında süreç yönetimi"]
  }
];

export const navItems = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Danışmanlık Hizmetleri", href: "/danismanlik-hizmetleri", hasDropdown: true },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Blog", href: "/blog" },
  { label: "İletişim", href: "/iletisim" }
];

export const serviceDropdown = [
  {
    title: "Hukuksal Destek",
    href: "/hukuksal-destek",
    icon: FileCheck2,
    description: "Ön görüşme, dosya analizi ve süreç yol haritası."
  },
  {
    title: "Sigorta Hukuku",
    href: "/danismanlik-hizmetleri/sigorta-hukuku",
    icon: ShieldCheck,
    description: "Sigorta başvuruları, hasar ve tazminat süreçleri."
  },
  {
    title: "İcra Hukuku",
    href: "/danismanlik-hizmetleri/icra-hukuku",
    icon: ScrollText,
    description: "Alacak takibi, itiraz ve icra dosyası yönetimi."
  },
  {
    title: "Ceza Hukuku",
    href: "/danismanlik-hizmetleri/ceza-hukuku",
    icon: Gavel,
    description: "Soruşturma ve kovuşturma süreçlerinde hukuki destek."
  },
  {
    title: "Aile Hukuku",
    href: "/danismanlik-hizmetleri/aile-hukuku",
    icon: Users,
    description: "Boşanma, velayet, nafaka ve aile uyuşmazlıkları."
  },
  {
    title: "İş Hukuku",
    href: "/danismanlik-hizmetleri/is-hukuku",
    icon: BriefcaseBusiness,
    description: "İşçi ve işveren süreçlerinde belge ve dava takibi."
  },
  {
    title: "Miras Hukuku",
    href: "/danismanlik-hizmetleri/miras-hukuku",
    icon: Landmark,
    description: "Tereke, paylaşım ve miras uyuşmazlıkları."
  },
  {
    title: "Gayrimenkul Hukuku",
    href: "/danismanlik-hizmetleri/gayrimenkul-hukuku",
    icon: Building2,
    description: "Tapu, kira, tahliye ve taşınmaz uyuşmazlıkları."
  },
  {
    title: "Ticaret Hukuku",
    href: "/danismanlik-hizmetleri/ticaret-hukuku",
    icon: Scale,
    description: "Şirket, sözleşme ve ticari uyuşmazlık danışmanlığı."
  },
  {
    title: "Bedeni Hasar Tazminatı",
    href: "/bedeni-hasar-tazminati",
    icon: HeartPulse,
    description: "Yaralanma, iş göremezlik ve tedavi giderleri."
  },
  {
    title: "Maddi Hasar Tazminatı",
    href: "/maddi-hasar-tazminati",
    icon: Car,
    description: "Araç ve malvarlığı hasarlarında tazminat süreci."
  },
  {
    title: "Araç Değer Kaybı Hesaplama",
    href: "/deger-kaybi-hesaplama",
    icon: Car,
    description: "Kaza sonrası değer kaybı için ön değerlendirme."
  },
  {
    title: "Hasar Tespit ve Hesaplama",
    href: "/hasar-tespit-ve-hesaplama",
    icon: FileCheck2,
    description: "Hasar evrakları, kusur ve ödeme incelemesi."
  }
];

export const services = [
  {
    title: "Sigorta Hukuku",
    href: "/danismanlik-hizmetleri/sigorta-hukuku",
    icon: ShieldCheck,
    description:
      "Trafik kazaları, sigorta başvuruları, hasar ve tazminat taleplerinde dosya analizi ve süreç takibi."
  },
  {
    title: "İcra Hukuku",
    href: "/danismanlik-hizmetleri/icra-hukuku",
    icon: ScrollText,
    description:
      "Alacak takibi, ödeme emri, itiraz, haciz ve icra dosyalarının düzenli takibi için profesyonel destek."
  },
  {
    title: "Ceza Hukuku",
    href: "/danismanlik-hizmetleri/ceza-hukuku",
    icon: Gavel,
    description:
      "Soruşturma ve kovuşturma süreçlerinde hakların korunmasına yönelik hukuki değerlendirme ve temsil."
  },
  {
    title: "Aile Hukuku",
    href: "/danismanlik-hizmetleri/aile-hukuku",
    icon: Users,
    description:
      "Boşanma, velayet, nafaka, mal rejimi ve aile hukukuna ilişkin hassas süreçlerde ölçülü danışmanlık."
  },
  {
    title: "İş Hukuku",
    href: "/danismanlik-hizmetleri/is-hukuku",
    icon: BriefcaseBusiness,
    description:
      "İşçi ve işveren uyuşmazlıkları, alacaklar, fesih süreçleri ve sözleşmeler için hukuki destek."
  },
  {
    title: "Miras Hukuku",
    href: "/danismanlik-hizmetleri/miras-hukuku",
    icon: Landmark,
    description:
      "Miras paylaşımı, vasiyetname, tereke ve mirasçılık işlemlerinde dosyaya özel yol haritası."
  },
  {
    title: "Gayrimenkul Hukuku",
    href: "/danismanlik-hizmetleri/gayrimenkul-hukuku",
    icon: Building2,
    description:
      "Tapu, kira, tahliye, ortaklığın giderilmesi ve taşınmaz uyuşmazlıklarında hukuki inceleme."
  },
  {
    title: "Ticaret Hukuku",
    href: "/danismanlik-hizmetleri/ticaret-hukuku",
    icon: Scale,
    description:
      "Şirketler, ticari sözleşmeler, alacak ilişkileri ve kurumsal süreçler için danışmanlık."
  },
  {
    title: "Arabuluculuk",
    href: "/hakkimizda",
    icon: Handshake,
    description:
      "Tarafların çözüm iradesini destekleyen, düzenli ve hukuki zemini güçlü arabuluculuk süreçleri."
  },
  {
    title: "Hukuki Danışmanlık",
    href: "/hukuksal-destek",
    icon: FileCheck2,
    description:
      "Sözleşme, belge, başvuru ve dava öncesi değerlendirmeler için kapsamlı hukuki yol haritası."
  }
];

export const valueProps = [
  {
    title: "Dosya Odaklı Değerlendirme",
    description: "Her başvuru, belge ve olay örgüsü üzerinden ayrı değerlendirilir; süreç buna göre planlanır.",
    icon: FileCheck2
  },
  {
    title: "Şeffaf Süreç Takibi",
    description: "Müvekkiller, başvuru, dava, icra ve arabuluculuk aşamalarında düzenli bilgilendirilir.",
    icon: BadgeCheck
  },
  {
    title: "Alanlara Göre Destek",
    description: "Sigorta ve icra dosyalarında yoğun deneyim, diğer alanlarda uzman çalışma ağıyla desteklenir.",
    icon: Scale
  }
];

export const compensationSteps = [
  "Ön görüşme ve olayın hukuki çerçevesinin belirlenmesi",
  "Belgelerin incelenmesi ve eksiklerin tespit edilmesi",
  "Sigorta başvurusu, arabuluculuk veya dava yolunun planlanması",
  "Sürecin düzenli takibi ve müvekkilin bilgilendirilmesi"
];

export const faqs = [
  {
    q: "İlk görüşmede hangi bilgiler değerlendirilir?",
    a: "Uyuşmazlığın konusu, mevcut belgeler, taraflar, tarih bilgileri ve başvuru süreleri incelenir. Bu aşama dosyanın hukuki yol haritasını belirlemek için önemlidir."
  },
  {
    q: "Tazminat dosyalarında kesin tutar hemen belirlenebilir mi?",
    a: "Kesin değerlendirme dosya içeriği, kusur durumu, sağlık raporları, hasar belgeleri ve uzman incelemesi sonucunda yapılır. İlk görüşmede ön bilgilendirme sağlanabilir."
  },
  {
    q: "Sigorta şirketiyle başvuru süreci takip ediliyor mu?",
    a: "Evet. Başvuru evraklarının hazırlanması, eksik belge kontrolü, cevapların değerlendirilmesi ve gerekli hallerde hukuki başvuru yolları planlanır."
  },
  {
    q: "Kurumsal danışmanlık hizmeti veriliyor mu?",
    a: "Bireysel müvekkillerin yanında şirketlere sözleşme, alacak, dava ve uyuşmazlık yönetimi konularında danışmanlık sağlanır."
  }
];

export const lawyers = [
  {
    name: "Av. Doğukan GENÇ",
    title: "Sigorta Hukuku, İcra Hukuku ve Tazminat Süreçleri",
    description:
      "Trafik kazaları, araç hasarları, bedeni zararlar, değer kaybı, icra takipleri ve dosya bazlı hukuki danışmanlık alanlarında süreç yönetimi sağlar.",
    areas: ["Sigorta hukuku", "İcra hukuku", "Tazminat süreçleri", "Hukuki danışmanlık"]
  },
  {
    name: "Av. Arb. Bulut GENÇ",
    title: "Arabuluculuk, Dava Takibi ve Danışmanlık",
    description:
      "Arabuluculuk süreçleri, dava takibi, danışmanlık hizmetleri ve farklı hukuk alanlarında gerekli uzman desteklerin koordinasyonu ile ilgilenir.",
    areas: ["Arabuluculuk", "Dava takibi", "Danışmanlık hizmetleri", "Süreç yönetimi"]
  }
];

export const legalSupportSections = [
  "Ön görüşme ve dosya analizi",
  "Hukuki yol haritası oluşturma",
  "Başvuru ve dava süreci takibi",
  "Arabuluculuk süreçleri",
  "Sözleşme ve belge inceleme",
  "Dava sonrası süreç yönetimi"
];

export const blogPosts = [
  {
    slug: "trafik-kazasi-sonrasi-tazminat-sureci",
    title: "Trafik Kazası Sonrası Tazminat Süreci Nasıl İşler?",
    description:
      "Kaza sonrası belge toplama, sigorta başvurusu, kusur değerlendirmesi ve tazminat sürecine ilişkin temel aşamalar.",
    readTime: "5 dk",
    category: "Sigorta Hukuku",
    content: [
      "Trafik kazası sonrasında tazminat sürecinin sağlıklı ilerleyebilmesi için olayın belgelenmesi, tutanakların korunması ve sağlık ya da hasar kayıtlarının eksiksiz şekilde toparlanması gerekir.",
      "Başvurunun niteliği; maddi hasar, bedeni zarar, değer kaybı veya destekten yoksun kalma gibi talep türlerine göre değişebilir. Bu nedenle dosyanın ilk aşamada hukuki ve teknik yönden değerlendirilmesi önem taşır.",
      "Sigorta şirketine yapılacak başvuruda poliçe bilgileri, hasar evrakları, kusur oranı, raporlar ve ödeme belgeleri incelenir. Eksik ödeme veya ret halinde başvuru yolları dosyanın durumuna göre planlanır."
    ]
  },
  {
    slug: "arac-deger-kaybi-nasil-hesaplanir",
    title: "Araç Değer Kaybı Nasıl Hesaplanır?",
    description:
      "Araç yaşı, kilometre, hasar niteliği ve kusur oranının değer kaybı değerlendirmesine etkisi.",
    readTime: "4 dk",
    category: "Tazminat",
    content: [
      "Araç değer kaybı, kaza sonrası onarım görmüş aracın ikinci el piyasa değerindeki azalmayı ifade eder. Hesaplama yalnızca hasar tutarına değil, aracın yaşı, kilometresi, hasarın niteliği ve kusur oranına göre değerlendirilir.",
      "Başvuru öncesinde kaza tespit tutanağı, ekspertiz raporu, onarım faturaları ve ruhsat bilgileri birlikte incelenmelidir. Eksik ya da hatalı evrak sürecin uzamasına neden olabilir.",
      "Kesin değerlendirme teknik inceleme ve dosya kapsamına göre yapılır; ön hesaplama yalnızca yol gösterici niteliktedir."
    ]
  },
  {
    slug: "bedeni-hasar-tazminati-icin-gerekli-belgeler",
    title: "Bedeni Hasar Tazminatı İçin Gerekli Belgeler Nelerdir?",
    description:
      "Yaralanma, geçici iş göremezlik ve sürekli sakatlık iddialarında dosyada bulunması gereken temel belgeler.",
    readTime: "6 dk",
    category: "Bedeni Hasar",
    content: [
      "Bedeni hasar tazminatı taleplerinde sağlık raporları, tedavi kayıtları, kaza tespit tutanağı, kimlik ve gelir bilgileri gibi belgeler dosyanın temelini oluşturur.",
      "Sürekli sakatlık, geçici iş göremezlik ve tedavi giderleri yönünden farklı değerlendirme kriterleri uygulanabilir. Bu nedenle sağlık süreci ile hukuki sürecin birlikte takip edilmesi gerekir.",
      "Belgelerin eksiksiz hazırlanması, sigorta başvurusu veya dava aşamasında dosyanın daha sağlıklı değerlendirilmesine katkı sağlar."
    ]
  },
  {
    slug: "sigorta-sirketi-eksik-odeme-yaparsa",
    title: "Sigorta Şirketi Eksik Ödeme Yaparsa Ne Yapılmalı?",
    description:
      "Eksik ödeme halinde itiraz, ek talep, arabuluculuk ve dava seçeneklerinin dosya özelinde değerlendirilmesi.",
    readTime: "5 dk",
    category: "Sigorta Hukuku",
    content: [
      "Sigorta şirketinin yaptığı ödeme, dosyadaki gerçek zarar kalemlerini karşılamayabilir. Bu durumda ödeme dekontu, ekspertiz raporu ve sigorta cevabı birlikte incelenmelidir.",
      "Eksik ödeme iddiasında yalnızca genel beyanlarla değil, teknik ve hukuki dayanaklarla hareket edilmesi önemlidir. Gerektiğinde ek rapor ve uzman incelemesi alınabilir.",
      "Başvurulacak yol; uyuşmazlığın türüne, talep miktarına ve sürelere göre belirlenir."
    ]
  },
  {
    slug: "icra-takibi-baslatmadan-once-bilinmesi-gerekenler",
    title: "İcra Takibi Başlatmadan Önce Bilinmesi Gerekenler",
    description:
      "Alacağın dayanağı, borçlu bilgileri, takip türü ve itiraz ihtimali yönünden ön değerlendirme.",
    readTime: "4 dk",
    category: "İcra Hukuku",
    content: [
      "İcra takibi başlatmadan önce alacağın dayanağı, vade tarihi, borçlu bilgileri ve mevcut belgeler dikkatle incelenmelidir.",
      "İlamsız takip, ilamlı takip veya kambiyo senetlerine özgü takip gibi farklı yollar, alacağın niteliğine göre seçilir. Yanlış takip türü zaman kaybına ve masrafa yol açabilir.",
      "Borçlunun itiraz ihtimali ve takip sonrası izlenecek yol da baştan değerlendirilmelidir."
    ]
  }
];

export const genericPracticePages = {
  "ceza-hukuku": {
    title: "Ceza Hukuku",
    description:
      "Soruşturma ve kovuşturma aşamalarında hakların korunması, ifade süreçleri, delil değerlendirmesi ve duruşma takibi konularında hukuki destek sağlanır.",
    sections: ["Soruşturma süreci", "İfade ve savunma hazırlığı", "Delil değerlendirmesi", "Duruşma takibi", "Mağdur ve şüpheli hakları"]
  },
  "aile-hukuku": {
    title: "Aile Hukuku",
    description:
      "Boşanma, velayet, nafaka, mal rejimi ve aile ilişkilerinden doğan uyuşmazlıklarda hassas, ölçülü ve dosya odaklı hukuki danışmanlık sunulur.",
    sections: ["Boşanma süreci", "Velayet ve kişisel ilişki", "Nafaka talepleri", "Mal rejimi uyuşmazlıkları", "Aile içi protokoller"]
  },
  "is-hukuku": {
    title: "İş Hukuku",
    description:
      "İşçi ve işveren ilişkilerinde alacak, fesih, işe iade, sözleşme ve arabuluculuk süreçlerine ilişkin hukuki değerlendirme yapılır.",
    sections: ["İşçilik alacakları", "Fesih ve işe iade", "İşveren danışmanlığı", "Arabuluculuk başvuruları", "Sözleşme inceleme"]
  },
  "miras-hukuku": {
    title: "Miras Hukuku",
    description:
      "Miras paylaşımı, tereke işlemleri, vasiyetname, mirasçılık belgesi ve miras uyuşmazlıklarında dosyaya uygun hukuki yol haritası oluşturulur.",
    sections: ["Mirasçılık işlemleri", "Tereke tespiti", "Vasiyetname inceleme", "Ortaklığın giderilmesi", "Miras uyuşmazlıkları"]
  },
  "gayrimenkul-hukuku": {
    title: "Gayrimenkul Hukuku",
    description:
      "Tapu, kira, tahliye, ortaklığın giderilmesi ve taşınmaz kaynaklı uyuşmazlıklarda belge inceleme ve süreç takibi yapılır.",
    sections: ["Tapu uyuşmazlıkları", "Kira ve tahliye", "Ortaklığın giderilmesi", "Taşınmaz sözleşmeleri", "Dava süreci takibi"]
  },
  "ticaret-hukuku": {
    title: "Ticaret Hukuku",
    description:
      "Şirketlerin ticari ilişkileri, sözleşmeleri, alacak süreçleri ve uyuşmazlık yönetimi konularında kurumsal danışmanlık sağlanır.",
    sections: ["Ticari sözleşmeler", "Şirket danışmanlığı", "Alacak ilişkileri", "Uyuşmazlık yönetimi", "Dava ve takip süreçleri"]
  }
} as const;

export const processIcons = [Car, HeartPulse, Home, Scale];
