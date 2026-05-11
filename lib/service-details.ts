import type { DetailCard, ServiceFaq } from "@/components/service-detail";

export type ServiceDetailContent = {
  title: string;
  eyebrow: string;
  heroDescription: string;
  description: string;
  supportItems: readonly DetailCard[];
  processSteps: readonly string[];
  situations: readonly DetailCard[];
  documents: readonly DetailCard[];
  faqs: readonly ServiceFaq[];
  emphasis?: readonly string[];
};

export const serviceDetailPages = {
  "hukuksal-destek": {
    title: "Her Aşamada Profesyonel Hukuksal Destek",
    eyebrow: "Hukuksal Destek",
    heroDescription:
      "Bireysel ve kurumsal müvekkillerin hukuki ihtiyaçları, dosyanın niteliği ve hedeflenen süreç doğrultusunda planlanır.",
    description:
      "Hukuksal destek hizmeti; yalnızca uyuşmazlık ortaya çıktıktan sonra değil, risk doğmadan önce de doğru karar alınmasına yardımcı olacak şekilde yapılandırılır. Dosya analizi, belge inceleme, başvuru hazırlığı, dava takibi ve arabuluculuk süreçleri profesyonel bir yol haritası içinde ele alınır.",
    emphasis: ["Ön görüşme", "Belge inceleme", "Süreç planı"],
    supportItems: [
      {
        title: "Ön görüşme ve dosya analizi",
        description:
          "Uyuşmazlığın konusu, taraflar, tarih bilgileri, eldeki belgeler ve olası süre riskleri ilk aşamada birlikte değerlendirilir."
      },
      {
        title: "Hukuki yol haritası oluşturma",
        description:
          "Başvuru, ihtar, arabuluculuk, dava veya icra takibi gibi seçenekler dosyanın hukuki niteliğine göre planlanır."
      },
      {
        title: "Başvuru ve dava süreci takibi",
        description:
          "Gerekli dilekçeler, başvuru evrakları ve resmi süreçler düzenli şekilde hazırlanır; müvekkil aşamalar hakkında bilgilendirilir."
      },
      {
        title: "Arabuluculuk süreçleri",
        description:
          "Zorunlu veya ihtiyari arabuluculuk dosyalarında görüşme hazırlığı, belge düzeni ve müzakere stratejisi desteklenir."
      },
      {
        title: "Sözleşme ve belge inceleme",
        description:
          "Sözleşmeler, ihtarnameler, tutanaklar ve resmi yazışmalar hak kaybı doğurabilecek hükümler yönünden incelenir."
      },
      {
        title: "Dava sonrası süreç yönetimi",
        description:
          "Karar, icra edilebilirlik, tahsilat, istinaf veya diğer takip adımları dosyanın durumuna göre değerlendirilir."
      }
    ],
    processSteps: [
      "Müvekkilden olay özeti, tarih sıralaması ve mevcut belgeler alınır.",
      "Uyuşmazlığın hukuki niteliği, süreler ve başvuru yolları ön incelemeye tabi tutulur.",
      "Dosyaya uygun yol haritası oluşturularak ihtar, arabuluculuk, dava veya takip seçenekleri değerlendirilir.",
      "Gerekli evraklar hazırlanır, başvuru veya dava süreci resmi merciler nezdinde takip edilir.",
      "Süreç içinde gelişmeler düzenli olarak aktarılır ve yeni belgeler dosyaya göre değerlendirilir."
    ],
    situations: [
      {
        title: "Hukuki risk doğmadan önce",
        description:
          "Sözleşme imzalama, ödeme yapma, taahhüt verme veya resmi başvuru öncesinde hukuki sonuçların görülmesi gerektiğinde."
      },
      {
        title: "Karşı taraftan ihtar veya dava geldiğinde",
        description:
          "Gelen evrakın süresi, cevabı ve hukuki etkileri gecikmeden değerlendirilmelidir."
      },
      {
        title: "Arabuluculuk veya dava hazırlığında",
        description:
          "Başvuru konusu, talepler ve belge düzeni sürecin başında netleştirilmelidir."
      },
      {
        title: "Kurumsal karar süreçlerinde",
        description:
          "Şirketlerin sözleşme, alacak, çalışan, taşınmaz veya ticari ilişki kararlarında hukuki görüş ihtiyacı doğabilir."
      }
    ],
    documents: [
      {
        title: "Olay özeti ve tarih bilgileri",
        description:
          "Sürecin hangi tarihte başladığı, kimlerin dahil olduğu ve hangi işlemlerin yapıldığı kronolojik olarak paylaşılmalıdır."
      },
      {
        title: "Sözleşme, fatura ve yazışmalar",
        description:
          "E-posta, mesaj, ödeme dekontu, tutanak, sözleşme ve resmi yazılar dosyanın temel değerlendirme kaynaklarıdır."
      },
      {
        title: "Resmi evraklar",
        description:
          "Dava dilekçesi, ödeme emri, ihtarname, tebligat veya kurum cevapları süre yönünden ayrıca incelenir."
      },
      {
        title: "Önceki başvurular",
        description:
          "Daha önce yapılan başvurular, alınan cevaplar ve ödemeler hukuki yol haritasını etkileyebilir."
      }
    ],
    faqs: [
      {
        q: "İlk görüşmede kesin hukuki sonuç söylenebilir mi?",
        a: "İlk görüşmede dosyanın genel çerçevesi belirlenebilir; kesin değerlendirme ise belge incelemesi, süreler ve karşı taraf pozisyonu birlikte görüldükten sonra yapılır."
      },
      {
        q: "Dava açmadan hukuki destek almak mümkün mü?",
        a: "Evet. Dava öncesi risk analizi, sözleşme inceleme, ihtar hazırlığı ve arabuluculuk süreci çoğu dosyada önemli bir hazırlık aşamasıdır."
      },
      {
        q: "Kurumsal müvekkiller için düzenli danışmanlık veriliyor mu?",
        a: "Şirketlerin sözleşme, alacak, çalışan, dava ve belge süreçlerinde dosya bazlı veya düzenli danışmanlık desteği sağlanabilir."
      }
    ]
  },
  "sigorta-hukuku": {
    title: "Sigorta Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Trafik kazaları, araç hasarları, bedeni zararlar, değer kaybı, sigorta şirketleriyle yaşanan uyuşmazlıklar ve tazminat talepleri hakkında profesyonel hukuki destek sağlanır.",
    description:
      "Sigorta hukuku dosyalarında poliçe kapsamı, kusur oranı, hasarın niteliği, başvuru süreleri ve sigorta şirketinin cevabı birlikte değerlendirilir. Genç Hukuk; trafik kazası, maddi hasar, bedeni zarar, araç değer kaybı ve eksik ödeme uyuşmazlıklarında başvuru süreci, arabuluculuk ve dava takibi aşamalarını dosya özelinde planlar.",
    emphasis: ["Poliçe inceleme", "Sigorta başvurusu", "Tazminat süreci"],
    supportItems: [
      {
        title: "Trafik kazası sonrası hukuki süreç",
        description:
          "Kaza tespit tutanağı, kusur oranı, taraf bilgileri, hasar fotoğrafları ve sağlık kayıtları üzerinden dosyanın ilk hukuki çerçevesi oluşturulur."
      },
      {
        title: "Sigorta şirketlerine başvuru",
        description:
          "Başvuru evrakları talep türüne göre hazırlanır; eksik belge, süre ve cevap süreçleri takip edilir."
      },
      {
        title: "Maddi hasar tazminatı",
        description:
          "Onarım bedeli, ekspertiz raporu, yedek parça ve işçilik kalemleri ile sigorta ödemesi arasındaki farklar incelenir."
      },
      {
        title: "Bedeni hasar tazminatı",
        description:
          "Yaralanma, geçici iş göremezlik, sürekli sakatlık ve tedavi giderleri yönünden sağlık belgeleri ve kusur durumu değerlendirilir."
      },
      {
        title: "Araç değer kaybı",
        description:
          "Araç yaşı, kilometre, hasar geçmişi, onarım kapsamı ve kusur oranı üzerinden değer kaybı talebinin hukuki zemini incelenir."
      },
      {
        title: "Hasar tespit ve hesaplama",
        description:
          "Ekspertiz, fatura, ödeme dekontu ve sigorta cevabı birlikte değerlendirilerek eksik ödeme veya ek talep ihtimali araştırılır."
      }
    ],
    processSteps: [
      "Kaza evrakları, poliçe bilgileri, kusur oranı, hasar raporu ve varsa sağlık belgeleri dosyaya alınır.",
      "Talebin maddi hasar, bedeni hasar, değer kaybı veya başka bir sigorta uyuşmazlığı kapsamında olup olmadığı belirlenir.",
      "Sigorta şirketine başvuru için gerekli evrak listesi hazırlanır ve eksik belgeler tamamlanır.",
      "Sigorta cevabı, ret gerekçesi veya yapılan ödeme hukuki ve teknik açıdan değerlendirilir.",
      "Eksik ödeme, ret veya uyuşmazlık halinde arabuluculuk, dava veya diğer başvuru yolları dosyaya göre planlanır.",
      "Süreç boyunca ödeme, rapor, tebligat ve ek belge gelişmeleri düzenli olarak takip edilir."
    ],
    situations: [
      {
        title: "Sigorta şirketi ödeme yapmadığında",
        description:
          "Ret cevabı, eksik belge iddiası veya sessiz kalma durumunda başvuru süreci ve hukuki yollar yeniden değerlendirilir."
      },
      {
        title: "Eksik ödeme yapıldığında",
        description:
          "Ödeme kalemleri, ekspertiz raporu ve gerçek zarar arasındaki fark incelenerek ek talep imkanı araştırılır."
      },
      {
        title: "Kusur oranına itiraz gerektiğinde",
        description:
          "Kaza oluş şekli, tutanak, fotoğraf, tanık ve bilirkişi incelemesi gerektirebilecek hususlar dosyaya göre değerlendirilir."
      },
      {
        title: "Bedeni zarar veya değer kaybı doğduğunda",
        description:
          "Maddi hasarın yanında yaralanma, iş göremezlik veya araç değer kaybı gibi ek talepler de ayrıca ele alınabilir."
      }
    ],
    documents: [
      {
        title: "Kaza tespit tutanağı ve kusur bilgisi",
        description:
          "Tutanağın düzenlenme şekli, taraf beyanları ve kusur oranı başvuru sürecinin temelini oluşturur."
      },
      {
        title: "Ekspertiz raporu ve onarım evrakları",
        description:
          "Fatura, servis kaydı, hasar fotoğrafları ve ekspertiz raporu ödeme değerlendirmesinde önem taşır."
      },
      {
        title: "Poliçe ve sigorta yazışmaları",
        description:
          "Poliçe türü, teminat kapsamı, başvuru tarihi ve sigorta cevabı hukuki değerlendirme için incelenir."
      },
      {
        title: "Sağlık ve gelir belgeleri",
        description:
          "Bedeni hasar taleplerinde tedavi kayıtları, raporlar ve gelir bilgileri tazminat hesabını etkileyebilir."
      }
    ],
    faqs: [
      {
        q: "Sigorta başvurusu yapmadan dava açılabilir mi?",
        a: "Sigorta uyuşmazlıklarında başvuru şartı ve süreler dosyanın niteliğine göre değerlendirilmelidir. Başvuru yapılmadan hareket edilmesi hak kaybı veya usuli sorun doğurabilir."
      },
      {
        q: "Sigorta şirketinin ödediği tutar yeterli değilse ne yapılır?",
        a: "Ödeme dekontu, ekspertiz raporu, zarar belgeleri ve poliçe kapsamı incelenir. Eksik ödeme ihtimali varsa ek talep, arabuluculuk veya dava yolu dosyaya göre planlanabilir."
      },
      {
        q: "Kusur oranı tazminatı etkiler mi?",
        a: "Evet. Kusur oranı birçok sigorta ve tazminat talebinde ödeme miktarını etkileyebilir. Bu nedenle kusur değerlendirmesi dosyanın önemli başlıklarındandır."
      },
      {
        q: "Araç hasarı ile bedeni zarar aynı dosyada değerlendirilebilir mi?",
        a: "Aynı olaydan kaynaklansa da talep kalemleri, belgeler ve hesaplama yöntemi farklı olabilir. Dosya bütün olarak incelenip her talep ayrı değerlendirilir."
      }
    ]
  },
  "icra-hukuku": {
    title: "İcra Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Alacak takibi, borçlu işlemleri, haciz süreçleri, ödeme emri, itirazın iptali ve icra dosyalarının takibi hakkında profesyonel destek sunulur.",
    description:
      "İcra hukuku dosyalarında alacağın dayanağı, takip türü, borçlu bilgileri, itiraz ihtimali, haciz ve tahsilat aşamaları baştan değerlendirilmelidir. Genç Hukuk, alacaklı ve borçlu taraf yönünden icra takiplerinin hazırlanması, itiraz süreçleri, dava bağlantıları ve dosya takibi konularında düzenli hukuki destek sağlar.",
    emphasis: ["Alacak takibi", "İtiraz süreci", "Dosya takibi"],
    supportItems: [
      {
        title: "Alacak takibi",
        description:
          "Alacağın sözleşme, fatura, senet, mahkeme kararı veya başka bir belgeye dayanıp dayanmadığı incelenerek takip stratejisi belirlenir."
      },
      {
        title: "İlamsız icra takibi",
        description:
          "Para alacaklarında ödeme emri, borçlu bilgileri, yetki ve itiraz ihtimali dikkate alınarak süreç planlanır."
      },
      {
        title: "İlamlı icra takibi",
        description:
          "Mahkeme kararı, arabuluculuk anlaşma belgesi veya ilam niteliğindeki belgelerin icrası için gerekli işlemler takip edilir."
      },
      {
        title: "İtiraz süreçleri",
        description:
          "Borçlunun itirazı, itirazın kaldırılması, itirazın iptali ve dava bağlantılı adımlar dosya özelinde değerlendirilir."
      },
      {
        title: "Haciz işlemleri",
        description:
          "Malvarlığı araştırması, haciz talebi ve tahsilata yönelik işlemler hukuki sınırlar içinde takip edilir."
      },
      {
        title: "Borçlu ve alacaklı danışmanlığı",
        description:
          "Ödeme emri alan borçlu veya alacağını tahsil etmek isteyen alacaklı için süreler ve başvuru yolları açıklanır."
      }
    ],
    processSteps: [
      "Alacağın kaynağı, vadesi, miktarı ve dayanak belgeleri incelenir.",
      "Takip türü; ilamsız, ilamlı, kambiyo veya başka bir yol olarak dosyanın niteliğine göre belirlenir.",
      "Ödeme emri, takip talebi ve ek belgeler hazırlanarak yetkili icra dairesi süreci planlanır.",
      "Borçlunun itirazı, ödeme yapması veya sessiz kalması ihtimallerine göre sonraki adımlar takip edilir.",
      "Haciz, tahsilat, itirazın iptali veya kaldırılması gibi aşamalar dosyanın gelişimine göre yürütülür.",
      "Dosyadaki masraf, faiz, ödeme ve tebligat hareketleri düzenli şekilde kontrol edilir."
    ],
    situations: [
      {
        title: "Ödenmeyen alacak bulunduğunda",
        description:
          "Fatura, sözleşme, senet, mahkeme kararı veya yazılı kabul içeren belgeler tahsilat sürecinin temelini oluşturabilir."
      },
      {
        title: "Ödeme emri tebliğ edildiğinde",
        description:
          "Borçlu açısından itiraz veya ödeme süreleri kısa olduğundan evrak gecikmeden incelenmelidir."
      },
      {
        title: "Borçlu itiraz ettiğinde",
        description:
          "İtirazın gerekçesi, alacağın belgelendirilmesi ve açılabilecek dava türleri birlikte değerlendirilir."
      },
      {
        title: "Haciz veya tahsilat aşamasında",
        description:
          "Haciz işlemleri, malvarlığı araştırması ve tahsilat adımları icra dosyasının durumuna göre planlanır."
      }
    ],
    documents: [
      {
        title: "Alacağı gösteren belgeler",
        description:
          "Sözleşme, fatura, cari hesap, senet, çek, mahkeme kararı veya arabuluculuk anlaşma belgesi incelenir."
      },
      {
        title: "Borçlu bilgileri",
        description:
          "Kimlik, adres, ticaret sicil, vergi numarası ve iletişim bilgileri takip işlemlerinin sağlıklı ilerlemesine yardımcı olur."
      },
      {
        title: "Tebligat ve ödeme kayıtları",
        description:
          "Ödeme emri, tebliğ tarihi, kısmi ödeme veya önceki yazışmalar süreler yönünden önemlidir."
      },
      {
        title: "İtiraz veya savunma evrakı",
        description:
          "Borçlu itirazı, cevap yazıları ve mahkeme evrakları takip sonrası yol haritasını belirler."
      }
    ],
    faqs: [
      {
        q: "İcra takibi başlatmak için mutlaka mahkeme kararı gerekir mi?",
        a: "Her takip için mahkeme kararı gerekmez. Alacağın niteliğine göre ilamsız takip gibi yollar değerlendirilebilir; ancak yanlış takip türü zaman ve masraf kaybına yol açabilir."
      },
      {
        q: "Ödeme emrine itiraz süresi kaçırılırsa ne olur?",
        a: "Süreler dosya türüne göre değişebilir ve kaçırılması ciddi sonuçlar doğurabilir. Tebligat tarihi öğrenildiğinde evrakın gecikmeden incelenmesi gerekir."
      },
      {
        q: "Borçlu itiraz ederse alacak tamamen kaybedilir mi?",
        a: "İtiraz, takibin mevcut haliyle durmasına neden olabilir; ancak alacağın dayanağına göre itirazın iptali veya kaldırılması gibi yollar değerlendirilebilir."
      },
      {
        q: "Haciz işlemleri ne zaman başlar?",
        a: "Takibin kesinleşmesi ve dosya durumuna göre haciz talebi gündeme gelebilir. Her dosyada tebligat, itiraz ve ödeme aşamaları ayrıca kontrol edilir."
      }
    ]
  },
  "ceza-hukuku": {
    title: "Ceza Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Soruşturma ve kovuşturma aşamalarında hakların korunması, ifade süreçleri, delil değerlendirmesi ve duruşma takibi konularında hukuki destek sağlanır.",
    description:
      "Ceza hukuku süreçleri, kişi hak ve özgürlükleriyle doğrudan bağlantılı olduğu için ifade, delil, süre ve usul başlıkları dikkatle ele alınmalıdır. Şüpheli, sanık, müşteki veya mağdur sıfatıyla yürütülen dosyalarda hukuki değerlendirme ve süreç takibi sağlanır.",
    supportItems: [
      {
        title: "Soruşturma süreci",
        description:
          "Savcılık aşamasında ifade, delil ve başvuru hakları dosya içeriğine göre değerlendirilir."
      },
      {
        title: "İfade ve savunma hazırlığı",
        description:
          "İfade öncesinde olay örgüsü, belgeler ve hukuki nitelendirme üzerinde hazırlık yapılır."
      },
      {
        title: "Delil değerlendirmesi",
        description:
          "Tutanak, kamera kaydı, mesaj, tanık beyanı ve diğer delillerin dosyaya etkisi incelenir."
      },
      {
        title: "Duruşma takibi",
        description:
          "Kovuşturma aşamasında duruşma hazırlığı, beyanlar ve ara karar süreçleri takip edilir."
      },
      {
        title: "Mağdur ve şüpheli hakları",
        description:
          "Dosyadaki sıfata göre başvuru, şikayet, itiraz ve savunma hakları hakkında bilgilendirme yapılır."
      }
    ],
    processSteps: [
      "Dosyadaki sıfat, olay tarihi, şikayet durumu ve mevcut evraklar incelenir.",
      "İfade veya beyan öncesinde hukuki çerçeve ve dosyadaki riskler değerlendirilir.",
      "Delil sunma, delil toplama talebi, itiraz veya şikayet yolları dosyaya göre planlanır.",
      "Savcılık veya mahkeme aşamalarında tebligat, duruşma ve ara kararlar takip edilir.",
      "Süreç sonunda kararın hukuki sonuçları ve başvuru yolları ayrıca değerlendirilir."
    ],
    situations: [
      {
        title: "İfade çağrısı alındığında",
        description:
          "Kolluk veya savcılık ifadesi öncesinde dosyanın konusu ve haklar bilinmelidir."
      },
      {
        title: "Şikayetçi veya mağdur olunduğunda",
        description:
          "Şikayet süresi, deliller ve talep edilecek işlemler olayın niteliğine göre değerlendirilir."
      },
      {
        title: "Duruşma günü belirlendiğinde",
        description:
          "Duruşma öncesi beyan, delil ve savunma hazırlığı dosya kapsamına göre yapılmalıdır."
      },
      {
        title: "Karara itiraz düşünülüyorsa",
        description:
          "Kararın türü, tebliğ tarihi ve başvuru süresi gecikmeden incelenmelidir."
      }
    ],
    documents: [
      {
        title: "Tebligat ve çağrı kağıdı",
        description:
          "İfade veya duruşma tarihini gösteren evraklar süre ve hazırlık bakımından önemlidir."
      },
      {
        title: "Olayı gösteren belgeler",
        description:
          "Mesaj, görüntü, tutanak, rapor, fotoğraf veya tanık bilgileri dosya değerlendirmesine dahil edilir."
      },
      {
        title: "Sağlık veya zarar belgeleri",
        description:
          "Mağduriyet iddiası bulunan dosyalarda rapor ve zarar belgeleri önem taşıyabilir."
      },
      {
        title: "Önceki başvurular",
        description:
          "Şikayet dilekçesi, ifade tutanağı ve savcılık kararları birlikte incelenmelidir."
      }
    ],
    faqs: [
      {
        q: "İfade vermeden önce avukatla görüşmek gerekir mi?",
        a: "İfade, dosyanın sonraki aşamalarını etkileyebilir. Bu nedenle ifade öncesinde haklar ve olayın hukuki niteliği hakkında değerlendirme yapılması önemlidir."
      },
      {
        q: "Şikayet süresi her suçta aynı mıdır?",
        a: "Hayır. Şikayete bağlı suçlar ve resen soruşturulan suçlar yönünden süre ve usul farklılık gösterebilir."
      },
      {
        q: "Duruşmaya katılmamak sorun olur mu?",
        a: "Dosyadaki sıfat, mahkeme kararı ve duruşmanın niteliğine göre sonuçlar değişebilir. Tebligat ve ara kararların incelenmesi gerekir."
      }
    ]
  },
  "aile-hukuku": {
    title: "Aile Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Boşanma, velayet, nafaka, mal rejimi ve aile ilişkilerinden doğan uyuşmazlıklarda hassas, ölçülü ve dosya odaklı hukuki danışmanlık sunulur.",
    description:
      "Aile hukuku dosyaları hem hukuki hem de kişisel etkileri yüksek süreçlerdir. Boşanma, velayet, nafaka, mal rejimi ve protokol hazırlığı gibi başlıklarda tarafların hakları, çocukların menfaati ve dosya belgeleri birlikte değerlendirilir.",
    supportItems: [
      {
        title: "Boşanma süreci",
        description:
          "Anlaşmalı veya çekişmeli boşanma ihtimalleri, taraf beyanları ve hukuki talepler çerçevesinde değerlendirilir."
      },
      {
        title: "Velayet ve kişisel ilişki",
        description:
          "Çocuğun üstün yararı, bakım düzeni ve kişisel ilişki planlaması dosyaya göre ele alınır."
      },
      {
        title: "Nafaka talepleri",
        description:
          "Tedbir, iştirak veya yoksulluk nafakası yönünden gelir, ihtiyaç ve dosya şartları incelenir."
      },
      {
        title: "Mal rejimi uyuşmazlıkları",
        description:
          "Evlilik içinde edinilen mallar, katkı iddiaları ve paylaşım talepleri belgeye dayalı değerlendirilir."
      },
      {
        title: "Aile içi protokoller",
        description:
          "Anlaşmalı boşanma protokolü ve ek düzenlemeler hak kaybı doğurmaması için dikkatle hazırlanır."
      }
    ],
    processSteps: [
      "Tarafların talepleri, evlilik süreci, çocuk durumu ve mali başlıklar ilk görüşmede belirlenir.",
      "Anlaşmalı veya çekişmeli süreç ihtimali belgeler ve taraf iradesine göre değerlendirilir.",
      "Dilekçe, protokol veya delil listesi dosyanın ihtiyacına göre hazırlanır.",
      "Duruşma, ara karar, sosyal inceleme veya bilirkişi süreçleri takip edilir.",
      "Karar sonrası nafaka, velayet, icra veya kanun yolu başlıkları ayrıca değerlendirilir."
    ],
    situations: [
      {
        title: "Boşanma kararı öncesinde",
        description:
          "Haklar, mali sonuçlar, çocuklarla ilgili düzenlemeler ve delil durumu baştan görülmelidir."
      },
      {
        title: "Protokol hazırlanırken",
        description:
          "Anlaşmalı süreçte protokolün açık, uygulanabilir ve hak kaybı doğurmayacak şekilde düzenlenmesi gerekir."
      },
      {
        title: "Velayet veya nafaka uyuşmazlığında",
        description:
          "Çocuğun ihtiyaçları, tarafların ekonomik durumu ve mevcut düzen birlikte değerlendirilir."
      },
      {
        title: "Mal paylaşımı gündeme geldiğinde",
        description:
          "Taşınmaz, araç, banka kaydı ve edinim tarihleri dosyanın önemli başlıklarıdır."
      }
    ],
    documents: [
      {
        title: "Kimlik ve aile kayıt bilgileri",
        description:
          "Taraf ve çocuk bilgileri süreçte kullanılacak temel kayıtlardır."
      },
      {
        title: "Gelir ve gider belgeleri",
        description:
          "Nafaka ve mali talepler için maaş, banka, kira ve temel gider bilgileri önem taşıyabilir."
      },
      {
        title: "Malvarlığı belgeleri",
        description:
          "Tapu, araç, banka, kredi ve edinim belgeleri mal rejimi değerlendirmesine dahil edilir."
      },
      {
        title: "Delil ve yazışmalar",
        description:
          "Mesaj, tanık, tutanak, rapor ve önceki başvurular hukuka uygunluk yönünden ayrıca değerlendirilir."
      }
    ],
    faqs: [
      {
        q: "Anlaşmalı boşanma için hangi şartlar gerekir?",
        a: "Tarafların boşanma ve sonuçlarında anlaşması, protokol düzenlenmesi ve kanuni şartların bulunması gerekir. Detaylar dosya özelinde değerlendirilmelidir."
      },
      {
        q: "Velayet kararı nasıl belirlenir?",
        a: "Velayet değerlendirmesinde çocuğun üstün yararı temel alınır. Yaş, bakım düzeni, eğitim ve sosyal koşullar birlikte incelenir."
      },
      {
        q: "Nafaka miktarı sabit bir formülle mi hesaplanır?",
        a: "Nafaka miktarı tarafların ekonomik durumu, ihtiyaçlar ve dosya şartlarına göre değerlendirilir; tek bir sabit formül yoktur."
      }
    ]
  },
  "is-hukuku": {
    title: "İş Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "İşçi ve işveren ilişkilerinde alacak, fesih, işe iade, sözleşme ve arabuluculuk süreçlerine ilişkin hukuki değerlendirme yapılır.",
    description:
      "İş hukuku süreçlerinde fesih nedeni, çalışma süresi, ücret, fazla mesai, izin, prim ve arabuluculuk şartları birlikte ele alınmalıdır. Genç Hukuk, işçi ve işveren tarafında belge inceleme, arabuluculuk hazırlığı ve dava takibi konularında destek sağlar.",
    supportItems: [
      {
        title: "İşçilik alacakları",
        description:
          "Kıdem, ihbar, fazla mesai, yıllık izin, ücret ve prim talepleri belge ve tanık durumuna göre değerlendirilir."
      },
      {
        title: "Fesih ve işe iade",
        description:
          "Feshin geçerliliği, haklı neden iddiaları, süreler ve işe iade şartları dosyaya göre incelenir."
      },
      {
        title: "İşveren danışmanlığı",
        description:
          "Sözleşme, fesih bildirimi, disiplin süreci ve çalışan belgeleri kurumsal riskleri azaltacak şekilde ele alınır."
      },
      {
        title: "Arabuluculuk başvuruları",
        description:
          "Zorunlu arabuluculuk sürecinde talep kalemleri, belge düzeni ve müzakere hazırlığı yapılır."
      },
      {
        title: "Sözleşme inceleme",
        description:
          "İş sözleşmeleri, rekabet yasağı, gizlilik ve ek protokoller hukuki sonuçları yönünden incelenir."
      }
    ],
    processSteps: [
      "Çalışma süresi, görev, ücret ve fesih bilgileri kronolojik olarak alınır.",
      "SGK kayıtları, bordro, sözleşme, yazışma ve ödeme belgeleri incelenir.",
      "Arabuluculuk şartı ve başvuru süresi dosyanın türüne göre değerlendirilir.",
      "Talep veya savunma kalemleri hazırlanarak arabuluculuk ve dava süreci takip edilir.",
      "Karar veya anlaşma sonrası ödeme, icra ve takip ihtimalleri ayrıca değerlendirilir."
    ],
    situations: [
      {
        title: "İş akdi sona erdiğinde",
        description:
          "Fesih bildirimi, çıkış kodu, alacak kalemleri ve süreler gecikmeden incelenmelidir."
      },
      {
        title: "Alacaklar ödenmediğinde",
        description:
          "Ücret, fazla mesai, izin veya tazminat alacakları belge ve kayıtlarla birlikte değerlendirilir."
      },
      {
        title: "Arabuluculuk daveti geldiğinde",
        description:
          "Toplantı öncesi taleplerin ve savunmaların netleştirilmesi önemlidir."
      },
      {
        title: "İşveren süreç planlarken",
        description:
          "Fesih, disiplin, sözleşme ve insan kaynakları belgeleri hukuki risk açısından kontrol edilebilir."
      }
    ],
    documents: [
      {
        title: "İş sözleşmesi ve bordrolar",
        description:
          "Ücret, görev ve çalışma şartlarını gösteren belgeler temel inceleme kaynaklarıdır."
      },
      {
        title: "SGK ve hizmet kayıtları",
        description:
          "Çalışma süresi, giriş çıkış bilgileri ve prim kayıtları alacak hesabını etkileyebilir."
      },
      {
        title: "Fesih bildirimi ve yazışmalar",
        description:
          "İhtar, savunma, e-posta ve mesajlar fesih sürecinin hukuki niteliğini etkiler."
      },
      {
        title: "Ödeme ve izin kayıtları",
        description:
          "Banka dekontları, izin formları, puantaj ve vardiya kayıtları dosyaya dahil edilir."
      }
    ],
    faqs: [
      {
        q: "İş davası açmadan önce arabuluculuk zorunlu mu?",
        a: "Birçok iş uyuşmazlığında dava öncesi arabuluculuk şartı bulunur. Talep türüne göre bu şartın uygulanıp uygulanmadığı değerlendirilmelidir."
      },
      {
        q: "Fazla mesai nasıl ispatlanır?",
        a: "Puantaj, vardiya, yazışma, tanık ve işyeri kayıtları gibi deliller dosyaya göre değerlendirilir."
      },
      {
        q: "İşverenler için önleyici danışmanlık veriliyor mu?",
        a: "Evet. Sözleşme, fesih, disiplin ve arabuluculuk süreçlerinde belge düzeni ve risk analizi yapılabilir."
      }
    ]
  },
  "miras-hukuku": {
    title: "Miras Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Miras paylaşımı, tereke işlemleri, vasiyetname, mirasçılık belgesi ve miras uyuşmazlıklarında dosyaya uygun hukuki yol haritası oluşturulur.",
    description:
      "Miras hukuku dosyalarında mirasçıların hakları, tereke kapsamı, vasiyetname veya tasarruflar ve paylaşım ihtimalleri birlikte incelenir. Süreç, aile ilişkileri ve malvarlığı kayıtları dikkate alınarak ölçülü ve belgeye dayalı yürütülür.",
    supportItems: [
      {
        title: "Mirasçılık işlemleri",
        description:
          "Mirasçılık belgesi, mirasçıların payları ve resmi kayıtlar üzerinden ilk hukuki çerçeve belirlenir."
      },
      {
        title: "Tereke tespiti",
        description:
          "Taşınmaz, araç, banka, borç ve diğer malvarlığı unsurları dosyaya göre araştırılır."
      },
      {
        title: "Vasiyetname inceleme",
        description:
          "Vasiyetname veya miras sözleşmesi gibi belgelerin şekil ve içerik yönünden etkisi değerlendirilir."
      },
      {
        title: "Ortaklığın giderilmesi",
        description:
          "Paylı malların paylaşımı veya satış yoluyla giderilmesi süreçleri hukuki sonuçlarıyla ele alınır."
      },
      {
        title: "Miras uyuşmazlıkları",
        description:
          "Saklı pay, tenkis, denkleştirme veya paylaşım uyuşmazlıkları belge ve kayıtlar üzerinden değerlendirilir."
      }
    ],
    processSteps: [
      "Miras bırakan, mirasçılar, ölüm tarihi ve mevcut malvarlığı bilgileri alınır.",
      "Mirasçılık belgesi, tapu, banka ve borç kayıtları gibi belgeler incelenir.",
      "Paylaşım, dava, ortaklığın giderilmesi veya anlaşma seçenekleri değerlendirilir.",
      "Gerekli başvuru, dava veya yazışma süreci hazırlanır ve takip edilir.",
      "Karar veya anlaşma sonrası tescil, satış, tahsilat ve icra aşamaları planlanır."
    ],
    situations: [
      {
        title: "Miras paylaşımı yapılamadığında",
        description:
          "Mirasçılar arasında anlaşmazlık varsa hukuki paylaşım ve dava seçenekleri değerlendirilir."
      },
      {
        title: "Tereke kapsamı bilinmediğinde",
        description:
          "Malvarlığı ve borçların tespit edilmesi için resmi kayıtlar incelenebilir."
      },
      {
        title: "Vasiyetname bulunduğunda",
        description:
          "Belgenin şekli, içeriği ve mirasçı paylarına etkisi hukuki yönden değerlendirilmelidir."
      },
      {
        title: "Taşınmazlar paylaşılamadığında",
        description:
          "Ortaklığın giderilmesi veya anlaşmalı paylaşım seçenekleri dosya özelinde ele alınır."
      }
    ],
    documents: [
      {
        title: "Mirasçılık belgesi",
        description:
          "Mirasçıların paylarını gösteren belge süreçte temel alınır."
      },
      {
        title: "Tapu ve banka kayıtları",
        description:
          "Tereke kapsamının belirlenmesi için resmi kayıtlar önem taşır."
      },
      {
        title: "Vasiyetname veya sözleşmeler",
        description:
          "Miras bırakanın tasarrufları, şekil ve içerik yönünden incelenir."
      },
      {
        title: "Borç ve ödeme kayıtları",
        description:
          "Terekenin borçları, vergi ve diğer yükümlülükler paylaşım sürecini etkileyebilir."
      }
    ],
    faqs: [
      {
        q: "Mirasçılık belgesi tek başına paylaşım sağlar mı?",
        a: "Mirasçılık belgesi mirasçıları ve paylarını gösterir; ancak malvarlığının fiilen paylaşılması için ayrıca işlem veya dava gerekebilir."
      },
      {
        q: "Miras kalan taşınmaz paylaşılamıyorsa ne yapılır?",
        a: "Taraflar anlaşamazsa ortaklığın giderilmesi gibi hukuki yollar gündeme gelebilir. Taşınmazın durumu ve mirasçı sayısı değerlendirilmelidir."
      },
      {
        q: "Vasiyetnameye itiraz edilebilir mi?",
        a: "Vasiyetnamenin şekli, ehliyet, irade sakatlığı veya saklı pay gibi yönleri dosya özelinde incelenebilir."
      }
    ]
  },
  "gayrimenkul-hukuku": {
    title: "Gayrimenkul Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Tapu, kira, tahliye, ortaklığın giderilmesi ve taşınmaz kaynaklı uyuşmazlıklarda belge inceleme ve süreç takibi yapılır.",
    description:
      "Gayrimenkul hukuku süreçlerinde tapu kayıtları, kira ilişkisi, sözleşmeler, kullanım durumu ve resmi başvuru yolları birlikte değerlendirilir. Taşınmaz uyuşmazlıkları, hem mali sonuçları hem de süreleri nedeniyle dikkatli belge incelemesi gerektirir.",
    supportItems: [
      {
        title: "Tapu uyuşmazlıkları",
        description:
          "Tapu kaydı, şerhler, satış işlemleri ve mülkiyet iddiaları hukuki yönden incelenir."
      },
      {
        title: "Kira ve tahliye",
        description:
          "Kira sözleşmesi, ödeme kayıtları, tahliye taahhüdü ve dava şartları dosyaya göre değerlendirilir."
      },
      {
        title: "Ortaklığın giderilmesi",
        description:
          "Paylı veya elbirliği mülkiyetinde satış veya paylaşım süreci planlanır."
      },
      {
        title: "Taşınmaz sözleşmeleri",
        description:
          "Satış, kira, ön sözleşme ve kullanım protokolleri hak kaybı doğurmaması için incelenir."
      },
      {
        title: "Dava süreci takibi",
        description:
          "Dilekçe, delil, keşif, bilirkişi ve karar sonrası işlemler dosyanın durumuna göre takip edilir."
      }
    ],
    processSteps: [
      "Taşınmazın tapu kaydı, kullanım durumu ve uyuşmazlık konusu belirlenir.",
      "Sözleşme, ödeme, tebligat, ihtar ve resmi kayıtlar incelenir.",
      "Arabuluculuk, ihtar, dava veya icra yolu dosyaya göre değerlendirilir.",
      "Keşif, bilirkişi, duruşma ve ara karar aşamaları takip edilir.",
      "Karar sonrası tescil, tahliye, satış veya icra işlemleri planlanır."
    ],
    situations: [
      {
        title: "Kira ilişkisi uyuşmazlığa dönüştüğünde",
        description:
          "Kira bedeli, tahliye, ödeme veya sözleşme hükümleri yönünden hukuki değerlendirme yapılır."
      },
      {
        title: "Tapu kaydında sorun görüldüğünde",
        description:
          "Şerh, ipotek, haciz, satış veya mülkiyet iddiası kayıtlar üzerinden incelenir."
      },
      {
        title: "Ortak taşınmaz paylaşılamadığında",
        description:
          "Paydaşların hakları ve ortaklığın giderilmesi süreci dosyaya göre planlanır."
      },
      {
        title: "Sözleşme imzalanmadan önce",
        description:
          "Taşınmaz sözleşmelerinde ödeme, teslim, ceza ve fesih hükümleri hukuki risk taşır."
      }
    ],
    documents: [
      {
        title: "Tapu kaydı ve resmi belgeler",
        description:
          "Taşınmazın güncel kaydı, şerhler ve takyidatlar inceleme için önemlidir."
      },
      {
        title: "Kira veya satış sözleşmesi",
        description:
          "Tarafların hak ve borçlarını gösteren sözleşmeler temel değerlendirme kaynağıdır."
      },
      {
        title: "Ödeme ve tebligat kayıtları",
        description:
          "Banka dekontu, ihtarname, tahliye taahhüdü ve yazışmalar süreler yönünden incelenir."
      },
      {
        title: "Fotoğraf ve kullanım bilgileri",
        description:
          "Fiili kullanım, hasar, teslim veya tahliye iddialarında destekleyici belgeler önem taşıyabilir."
      }
    ],
    faqs: [
      {
        q: "Tahliye süreci her kira dosyasında aynı mı ilerler?",
        a: "Hayır. Tahliye nedeni, sözleşme, ödeme durumu, taahhüt ve süreler dosya özelinde değerlendirilir."
      },
      {
        q: "Tapu kaydı nasıl incelenir?",
        a: "Tapu kaydı, şerh, haciz, ipotek ve malik bilgileriyle birlikte değerlendirilir. Resmi kayıtlar dosyanın temelini oluşturur."
      },
      {
        q: "Ortaklığın giderilmesi davası satışla mı sonuçlanır?",
        a: "Dosyanın şartlarına göre satış veya aynen taksim ihtimalleri değerlendirilebilir. Taşınmazın niteliği önem taşır."
      }
    ]
  },
  "ticaret-hukuku": {
    title: "Ticaret Hukuku",
    eyebrow: "Danışmanlık Hizmetleri",
    heroDescription:
      "Şirketlerin ticari ilişkileri, sözleşmeleri, alacak süreçleri ve uyuşmazlık yönetimi konularında kurumsal danışmanlık sağlanır.",
    description:
      "Ticaret hukuku dosyalarında şirket faaliyetleri, sözleşme ilişkileri, alacaklar, teminatlar ve ticari uyuşmazlıklar bütüncül şekilde ele alınır. Amaç, ticari kararların hukuki zeminde planlanması ve uyuşmazlık halinde dosyanın düzenli takip edilmesidir.",
    supportItems: [
      {
        title: "Ticari sözleşmeler",
        description:
          "Satış, hizmet, tedarik, bayilik ve işbirliği sözleşmeleri risk ve yükümlülükler yönünden incelenir."
      },
      {
        title: "Şirket danışmanlığı",
        description:
          "Şirket içi kararlar, ortaklık ilişkileri, belge düzeni ve ticari süreçler için hukuki görüş sağlanır."
      },
      {
        title: "Alacak ilişkileri",
        description:
          "Cari hesap, fatura, teminat, çek ve senet kaynaklı alacaklar tahsilat ihtimaliyle birlikte değerlendirilir."
      },
      {
        title: "Uyuşmazlık yönetimi",
        description:
          "Müzakere, ihtar, arabuluculuk, dava ve icra bağlantıları dosyaya göre planlanır."
      },
      {
        title: "Dava ve takip süreçleri",
        description:
          "Ticari dava, arabuluculuk ve icra süreçlerinde belge hazırlığı ve dosya takibi yapılır."
      }
    ],
    processSteps: [
      "Ticari ilişki, taraflar, sözleşme hükümleri ve mevcut belgeler incelenir.",
      "Riskler, talep kalemleri, teminatlar ve süreler hukuki yönden değerlendirilir.",
      "İhtar, müzakere, arabuluculuk, dava veya icra seçenekleri planlanır.",
      "Süreç için gerekli dilekçe, belge ve ekler hazırlanır.",
      "Dava, takip, ödeme veya anlaşma aşamaları kurumsal ihtiyaçlarla uyumlu şekilde izlenir."
    ],
    situations: [
      {
        title: "Sözleşme hazırlığı veya revizyonunda",
        description:
          "Yükümlülük, ceza, ödeme, teslim ve fesih hükümleri ticari riskleri doğrudan etkiler."
      },
      {
        title: "Ticari alacak tahsil edilemediğinde",
        description:
          "Fatura, cari hesap, sözleşme ve teminat durumu üzerinden tahsilat yolu planlanır."
      },
      {
        title: "Arabuluculuk veya dava gündeme geldiğinde",
        description:
          "Taleplerin belgeyle desteklenmesi ve ticari defterlerin durumu önem taşıyabilir."
      },
      {
        title: "Şirket içi karar süreçlerinde",
        description:
          "Ortaklık, yetki, temsil ve karar mekanizmaları hukuki sonuçlarıyla değerlendirilmelidir."
      }
    ],
    documents: [
      {
        title: "Sözleşmeler ve ek protokoller",
        description:
          "Ticari ilişkinin şartlarını gösteren belgeler hukuki değerlendirmenin temelidir."
      },
      {
        title: "Fatura ve cari hesap kayıtları",
        description:
          "Alacak, ödeme ve teslim iddiaları muhasebe belgeleriyle birlikte incelenir."
      },
      {
        title: "Yazışmalar ve ihtarlar",
        description:
          "E-posta, mesaj, ihtar ve toplantı kayıtları uyuşmazlığın gelişimini gösterir."
      },
      {
        title: "Şirket belgeleri",
        description:
          "İmza sirküleri, ticaret sicil kayıtları, kararlar ve temsil yetkisi süreçte önemlidir."
      }
    ],
    faqs: [
      {
        q: "Ticari uyuşmazlıklarda arabuluculuk zorunlu mu?",
        a: "Birçok ticari dava türünde arabuluculuk dava şartı olabilir. Uyuşmazlığın türü ve talep konusu dosya özelinde incelenmelidir."
      },
      {
        q: "Sözleşme imzalandıktan sonra riskler giderilebilir mi?",
        a: "Bazı riskler ek protokol, ihtar veya müzakere ile yönetilebilir; ancak her durum sözleşme hükümlerine göre değerlendirilir."
      },
      {
        q: "Şirket alacakları için icra takibi yapılabilir mi?",
        a: "Alacağın belgesi, vadesi ve borçlu bilgileri incelenerek icra veya dava yolu değerlendirilebilir."
      }
    ]
  },
  "bedeni-hasar-tazminati": {
    title: "Bedeni Hasar Tazminatı",
    eyebrow: "Tazminat Hukuku",
    heroDescription:
      "Trafik kazası veya benzeri olaylar sonucunda yaralanma, iş gücü kaybı, sürekli sakatlık, geçici iş göremezlik ve tedavi giderleri gibi zararların tazmini için dosya bazlı hukuki değerlendirme yapılır.",
    description:
      "Bedeni hasar tazminatı dosyalarında olayın meydana geliş şekli, kusur oranı, sağlık raporları, tedavi süreci, gelir bilgileri ve sigorta başvurusu birlikte incelenir. Her yaralanma dosyası aynı şekilde değerlendirilmez; geçici iş göremezlik, sürekli sakatlık, bakıcı gideri, tedavi gideri ve manevi tazminat gibi kalemler dosyanın içeriğine göre ayrı ayrı ele alınır.",
    emphasis: ["Sağlık raporları", "Kusur değerlendirmesi", "Tazminat kalemleri"],
    supportItems: [
      {
        title: "Bedeni hasar tazminatı nedir?",
        description:
          "Kaza veya hukuka aykırı fiil sonucunda kişinin bedensel bütünlüğünde oluşan zararların hukuki olarak değerlendirilmesi ve talep edilebilecek kalemlerin belirlenmesidir."
      },
      {
        title: "Kimler başvurabilir?",
        description:
          "Yaralanan kişi, kanuni temsilcisi veya dosyanın niteliğine göre hak sahipleri başvuru imkanları yönünden değerlendirilebilir."
      },
      {
        title: "Gerekli belgeler",
        description:
          "Sağlık raporları, tedavi kayıtları, kaza tutanağı, kusur bilgisi, gelir belgeleri ve sigorta yazışmaları dosyanın temel belgeleridir."
      },
      {
        title: "Süreç nasıl ilerler?",
        description:
          "Belge toplama, sigorta başvurusu, tıbbi değerlendirme, arabuluculuk veya dava aşamaları dosyaya göre planlanır."
      },
      {
        title: "Tazminat hesabı kriterleri",
        description:
          "Yaş, gelir, kusur oranı, maluliyet oranı, tedavi süresi ve iş göremezlik durumu hesaplamada etkili olabilir."
      },
      {
        title: "Dava ve takip aşaması",
        description:
          "Sigorta başvurusu veya müzakere sonucuna göre dava, arabuluculuk veya ek başvuru seçenekleri değerlendirilir."
      }
    ],
    processSteps: [
      "Olay tutanağı, kusur oranı, sağlık raporları, tedavi kayıtları ve gelir belgeleri toplanır.",
      "Yaralanmanın geçici iş göremezlik, sürekli sakatlık, tedavi gideri veya diğer zarar kalemlerine etkisi incelenir.",
      "Sigorta şirketine başvuru için gerekli evrak listesi hazırlanır ve eksikler tamamlanır.",
      "Sigorta cevabı, ödeme veya ret gerekçesi hukuki ve hesaplama yönünden değerlendirilir.",
      "Gerekirse maluliyet, bilirkişi, arabuluculuk veya dava süreci dosyaya göre planlanır.",
      "Karar, ödeme veya uzlaşma sonrası tahsilat ve icra ihtimalleri takip edilir."
    ],
    situations: [
      {
        title: "Trafik kazasında yaralanma olduğunda",
        description:
          "Tedavi süreci ve kusur oranı tazminat değerlendirmesinin temel unsurlarındandır."
      },
      {
        title: "Geçici iş göremezlik yaşandığında",
        description:
          "Çalışma hayatından geçici uzak kalma, gelir kaybı ve tedavi süresi bakımından incelenir."
      },
      {
        title: "Sürekli sakatlık iddiası bulunduğunda",
        description:
          "Maluliyet oranı ve sağlık kurulu raporları dosya sonucunu etkileyebilecek önemli belgelerdir."
      },
      {
        title: "Sigorta eksik ödeme yaptığında",
        description:
          "Ödeme hesabı, raporlar ve gerçek zarar kalemleri karşılaştırılarak ek talep ihtimali değerlendirilir."
      }
    ],
    documents: [
      {
        title: "Kaza tespit tutanağı ve kusur oranı",
        description:
          "Olayın oluş şekli ve taraf kusurları tazminat miktarını doğrudan etkileyebilir."
      },
      {
        title: "Tedavi kayıtları ve raporlar",
        description:
          "Epikriz, reçete, fizik tedavi, ameliyat ve kontrol kayıtları sağlık sürecini gösterir."
      },
      {
        title: "Maluliyet ve iş göremezlik belgeleri",
        description:
          "Geçici veya sürekli iş göremezlik iddialarında raporların içeriği dikkatle incelenir."
      },
      {
        title: "Gelir ve meslek bilgileri",
        description:
          "Gelir durumu ve çalışma koşulları tazminat hesabında önem taşıyabilir."
      },
      {
        title: "Sigorta başvurusu ve cevaplar",
        description:
          "Başvuru tarihi, eksik belge yazısı, ödeme dekontu veya ret cevabı süreler yönünden değerlendirilir."
      }
    ],
    faqs: [
      {
        q: "Bedeni hasar tazminatı için kesin tutar hemen hesaplanabilir mi?",
        a: "Kesin tutar; kusur oranı, sağlık raporları, gelir bilgileri, maluliyet oranı ve uzman incelemesiyle belirlenir. İlk görüşmede genel bir ön değerlendirme yapılabilir."
      },
      {
        q: "Tedavi devam ederken başvuru yapılabilir mi?",
        a: "Tedavi süreci devam ederken bazı hazırlıklar yapılabilir; ancak kesin değerlendirme için sağlık durumunun ve raporların dosyaya etkisi ayrıca incelenir."
      },
      {
        q: "Sigorta şirketi ödeme yaparsa dava açmaya gerek kalır mı?",
        a: "Yapılan ödemenin gerçek zarar kalemlerini karşılayıp karşılamadığı incelenmelidir. Eksik ödeme ihtimali varsa ek başvuru veya dava yolu değerlendirilebilir."
      },
      {
        q: "Kusurlu olan kişi bedeni hasar tazminatı alabilir mi?",
        a: "Kusur oranı talep edilebilecek tutarı ve başvuru imkanını etkileyebilir. Dosyanın olay örgüsü ve kusur dağılımı incelenmeden kesin değerlendirme yapılmamalıdır."
      }
    ]
  },
  "maddi-hasar-tazminati": {
    title: "Maddi Hasar Tazminatı",
    eyebrow: "Tazminat Hukuku",
    heroDescription:
      "Araç kazaları, malvarlığı zararları, onarım bedelleri, sigorta başvuruları ve zarar tespit süreçlerinde profesyonel hukuki destek sunulur.",
    description:
      "Maddi hasar tazminatı dosyalarında zarar gören aracın veya malvarlığının hasar kapsamı, onarım bedeli, ekspertiz raporu, kusur oranı, sigorta ödemesi ve eksik ödeme ihtimali birlikte değerlendirilir. Amaç, dosyadaki zarar kalemlerinin belgelerle ortaya konulması ve başvuru yolunun doğru belirlenmesidir.",
    emphasis: ["Hasar belgeleri", "Eksik ödeme incelemesi", "Başvuru takibi"],
    supportItems: [
      {
        title: "Maddi hasar tazminatı nedir?",
        description:
          "Araç, eşya veya malvarlığı üzerinde meydana gelen zararın hukuki ve teknik belgelerle değerlendirilmesidir."
      },
      {
        title: "Araç hasarlarında süreç",
        description:
          "Hasar fotoğrafları, ekspertiz raporu, servis kaydı, parça değişimi ve işçilik kalemleri birlikte incelenir."
      },
      {
        title: "Sigorta şirketine başvuru",
        description:
          "Başvuru evrakları, poliçe bilgileri ve zarar belgeleri sigorta sürecine uygun şekilde hazırlanır."
      },
      {
        title: "Eksik ödeme ve itiraz",
        description:
          "Sigorta ödemesi, gerçek onarım bedeli ve ekspertiz değerlendirmesi karşılaştırılarak ek talep ihtimali araştırılır."
      },
      {
        title: "Dava ve takip aşaması",
        description:
          "Başvurudan sonuç alınamaması halinde arabuluculuk, dava veya icra bağlantılı seçenekler dosyaya göre planlanır."
      },
      {
        title: "Değer kaybı ile birlikte değerlendirme",
        description:
          "Maddi hasarın yanında araç değer kaybı veya ikame araç gibi kalemlerin bulunup bulunmadığı ayrıca incelenebilir."
      }
    ],
    processSteps: [
      "Kaza tutanağı, hasar fotoğrafları, ekspertiz raporu, servis faturası ve ödeme kayıtları alınır.",
      "Hasarın kapsamı, kusur oranı ve sigorta poliçesinin teminat durumu birlikte değerlendirilir.",
      "Onarım bedeli, parça değişimi, işçilik ve sigorta ödemesi arasındaki uyum kontrol edilir.",
      "Sigorta şirketine başvuru veya eksik ödeme itirazı için evraklar hazırlanır.",
      "Uyuşmazlık devam ederse arabuluculuk, dava veya takip seçenekleri dosyaya göre belirlenir.",
      "Süreç boyunca yeni ödeme, rapor ve cevaplar dosya hesabına dahil edilir."
    ],
    situations: [
      {
        title: "Araçta onarım gerektiren hasar oluştuğunda",
        description:
          "Hasarın kapsamı ve gerçek onarım bedeli ekspertiz ve servis belgeleriyle incelenmelidir."
      },
      {
        title: "Sigorta ödeme yapmadığında",
        description:
          "Ret gerekçesi, poliçe kapsamı ve başvuru evrakları birlikte değerlendirilir."
      },
      {
        title: "Ödeme onarım bedelini karşılamadığında",
        description:
          "Eksik ödeme iddiası teknik ve hukuki belgelerle desteklenmelidir."
      },
      {
        title: "Hasar değer kaybına da yol açtığında",
        description:
          "Onarım sonrası aracın piyasa değerinde azalma olup olmadığı ayrı bir değerlendirme konusu olabilir."
      }
    ],
    documents: [
      {
        title: "Kaza tutanağı ve fotoğraflar",
        description:
          "Olayın oluş şekli, hasarın yeri ve taraf bilgileri bu belgelerle ortaya konulur."
      },
      {
        title: "Ekspertiz raporu",
        description:
          "Hasarlı parçalar, onarım yöntemi ve bedel kalemleri rapor üzerinden incelenir."
      },
      {
        title: "Servis faturası ve ödeme belgeleri",
        description:
          "Gerçek onarım maliyetinin belirlenmesinde fatura ve dekontlar önem taşır."
      },
      {
        title: "Sigorta yazışmaları",
        description:
          "Başvuru, eksik belge, ödeme veya ret yazıları dosyanın süreç takibi için gereklidir."
      }
    ],
    faqs: [
      {
        q: "Maddi hasar ile değer kaybı aynı şey midir?",
        a: "Hayır. Maddi hasar onarım veya malvarlığı zararını, değer kaybı ise onarım sonrası aracın piyasa değerindeki azalmayı ifade eder."
      },
      {
        q: "Sigorta eksperinin raporu kesin midir?",
        a: "Ekspertiz raporu önemli bir belgedir ancak dosyadaki diğer belgeler, gerçek onarım bedeli ve itiraz imkanları ayrıca değerlendirilir."
      },
      {
        q: "Eksik ödeme halinde ne yapılabilir?",
        a: "Ödeme kalemleri, fatura, ekspertiz ve poliçe kapsamı incelenir. Ek başvuru, arabuluculuk veya dava yolu dosyaya göre planlanabilir."
      },
      {
        q: "Onarım faturası yoksa başvuru yapılabilir mi?",
        a: "Fatura önemli bir belgedir; ancak dosyanın durumuna göre ekspertiz, fotoğraf ve diğer kayıtlar da değerlendirmeye alınabilir."
      }
    ]
  },
  "deger-kaybi-hesaplama": {
    title: "Araç Değer Kaybı Hesaplama",
    eyebrow: "Ön Değerlendirme Formu",
    heroDescription:
      "Araç değer kaybı talebiniz için temel bilgileri paylaşarak dosyanızın ön değerlendirmeye alınmasını sağlayabilirsiniz.",
    description:
      "Araç değer kaybı; kaza sonrası onarım görmüş aracın ikinci el piyasa değerinde meydana gelen azalmanın dosya özelinde incelenmesidir. Araç yaşı, kilometre, hasar geçmişi, onarım kapsamı, değişen veya boyanan parçalar, kusur oranı ve sigorta süreci birlikte değerlendirilir. Form üzerinden alınan bilgiler ön bilgilendirme niteliğindedir.",
    emphasis: ["Ön hesaplama", "Kusur oranı", "Sigorta başvurusu"],
    supportItems: [
      {
        title: "Araç hasar evraklarının incelenmesi",
        description:
          "Ekspertiz raporu, servis kayıtları, fotoğraflar ve hasar tutarı dosyanın teknik temelini oluşturur."
      },
      {
        title: "Kaza tarihi, kusur ve hasar tutarı",
        description:
          "Kaza tarihi, başvuru süresi ve kusur oranı değer kaybı talebinin değerlendirilmesinde önemli rol oynar."
      },
      {
        title: "Ekspertiz ve onarım belgeleri",
        description:
          "Değişen, onarılan veya boyanan parçalar ile işçilik kalemleri araç değerindeki azalma bakımından incelenir."
      },
      {
        title: "Sigorta başvurusu hazırlığı",
        description:
          "Başvuru dilekçesi ve ek belgeler, sigorta şirketinin talep ettiği evrak düzenine uygun hazırlanır."
      },
      {
        title: "Eksik ödeme değerlendirmesi",
        description:
          "Sigorta tarafından yapılan ödemenin dosya kapsamındaki değer kaybı iddiasını karşılayıp karşılamadığı incelenir."
      },
      {
        title: "Dosyaya özel başvuru yolu",
        description:
          "Ret, eksik ödeme veya cevap verilmemesi halinde arabuluculuk, dava veya diğer yollar dosya özelinde değerlendirilir."
      }
    ],
    processSteps: [
      "Form bilgileri, ruhsat, kaza tutanağı, ekspertiz raporu ve hasar fotoğrafları ile birlikte ön incelemeye alınır.",
      "Araç marka modeli, yılı, kilometresi, hasar geçmişi ve onarım kapsamı değerlendirilir.",
      "Kusur oranı, sigorta poliçesi ve ödeme durumu hukuki başvuru şartları yönünden incelenir.",
      "Ön değerlendirme sonucunda değer kaybı talebi için gerekli ek belgeler belirlenir.",
      "Sigorta başvurusu hazırlanır; cevap, ret veya ödeme halinde sonraki yol haritası planlanır.",
      "Eksik ödeme ihtimali varsa teknik inceleme ve hukuki başvuru seçenekleri ayrıca ele alınır."
    ],
    situations: [
      {
        title: "Araç kazadan sonra onarım gördüğünde",
        description:
          "Onarım görmüş araçlarda ikinci el piyasa değeri etkilenebilir; bu durum dosya özelinde incelenir."
      },
      {
        title: "Karşı taraf kusurlu olduğunda",
        description:
          "Kusur oranı, değer kaybı talebinin kapsamını ve muhatabını etkileyebilir."
      },
      {
        title: "Sigorta değer kaybı ödemediğinde",
        description:
          "Ret gerekçesi, hasar kaydı ve başvuru belgeleri hukuki yönden değerlendirilir."
      },
      {
        title: "Ödenen tutar düşük göründüğünde",
        description:
          "Ödeme hesabı, hasar kapsamı ve araç bilgileri karşılaştırılarak ek talep ihtimali araştırılır."
      }
    ],
    documents: [
      {
        title: "Ruhsat ve araç bilgileri",
        description:
          "Marka, model, yıl, kilometre ve hasar geçmişi değer kaybı incelemesinde kullanılır."
      },
      {
        title: "Kaza tutanağı ve kusur oranı",
        description:
          "Kazanın oluş şekli ve kusur dağılımı başvuru imkanını etkiler."
      },
      {
        title: "Ekspertiz raporu ve servis faturası",
        description:
          "Hasarın kapsamı, değişen parçalar ve onarım tutarı bu belgelerle ortaya konulur."
      },
      {
        title: "Sigorta ödeme ve cevapları",
        description:
          "Ödeme dekontu, ret yazısı veya eksik belge talebi sürecin sonraki aşamasını belirler."
      }
    ],
    faqs: [
      {
        q: "Araç değer kaybı hesaplama sonucu kesin midir?",
        a: "Hayır. Ön değerlendirme yol göstericidir. Kesin değerlendirme dosya belgeleri, teknik inceleme, kusur durumu ve uzman değerlendirmesi sonucunda yapılır."
      },
      {
        q: "Her kazadan sonra değer kaybı talep edilebilir mi?",
        a: "Her dosya kendi şartlarına göre incelenir. Araç bilgileri, hasar niteliği, kusur oranı ve önceki hasar kayıtları talebi etkileyebilir."
      },
      {
        q: "Sigorta şirketi ödeme yaptıysa ek talep mümkün mü?",
        a: "Yapılan ödemenin dosya kapsamına uygun olup olmadığı incelenebilir. Eksik ödeme ihtimali varsa ek başvuru veya dava seçenekleri değerlendirilebilir."
      },
      {
        q: "Fotoğraf veya dosya yüklemek neden önemli?",
        a: "Hasarın yeri ve kapsamı, onarım belgeleriyle birlikte değerlendirildiğinde ön inceleme daha sağlıklı yapılabilir."
      }
    ]
  },
  "hasar-tespit-ve-hesaplama": {
    title: "Hasar Tespit ve Hesaplama",
    eyebrow: "Tazminat ve Hasar İncelemesi",
    heroDescription:
      "Araç kazaları ve malvarlığı zararlarında hasarın kapsamı, kusur durumu, sigorta ödemesi ve talep edilebilecek zarar kalemleri dosya özelinde değerlendirilir.",
    description:
      "Hasar tespit ve hesaplama sürecinde yalnızca onarım bedeli değil; kusur oranı, sigorta cevabı, ekspertiz raporu, değer kaybı ihtimali, eksik ödeme riski ve başvuru süreleri birlikte incelenir. Amaç, dosyadaki zarar kalemlerinin belgeye dayalı biçimde görülmesi ve hukuki yol haritasının netleştirilmesidir.",
    emphasis: ["Hasar analizi", "Ödeme kontrolü", "Talep planı"],
    supportItems: [
      {
        title: "Kaza tutanağı ve kusur değerlendirmesi",
        description:
          "Tutanak, olay yeri bilgileri, fotoğraflar ve taraf beyanları üzerinden kusur oranının dosyaya etkisi incelenir."
      },
      {
        title: "Ekspertiz raporu incelemesi",
        description:
          "Hasarlı parçalar, onarım yöntemi, değişim-onarım ayrımı ve bedel kalemleri değerlendirilir."
      },
      {
        title: "Hasar tutarı ve ödeme kalemleri",
        description:
          "Sigorta ödemesi, fatura, işçilik, parça ve ek masraflar karşılaştırılarak eksik ödeme ihtimali araştırılır."
      },
      {
        title: "Sigorta cevabının değerlendirilmesi",
        description:
          "Ret, kısmi ödeme veya eksik belge cevapları hukuki gerekçeleriyle birlikte incelenir."
      },
      {
        title: "Maddi hasar ve değer kaybı ayrımı",
        description:
          "Onarım bedeli, değer kaybı ve diğer zarar kalemleri ayrı başlıklar halinde ele alınır."
      },
      {
        title: "Başvuru yolunun belirlenmesi",
        description:
          "Dosyanın durumuna göre sigorta başvurusu, itiraz, arabuluculuk, dava veya icra ihtimali planlanır."
      }
    ],
    processSteps: [
      "Hasar belgeleri, fotoğraflar, tutanak, ekspertiz kayıtları ve sigorta yazışmaları alınır.",
      "Kusur oranı, poliçe kapsamı, ödeme kalemleri ve onarım belgeleri birlikte incelenir.",
      "Dosyanın maddi hasar, değer kaybı, ikame araç veya ek tazminat yönünden durumu değerlendirilir.",
      "Eksik ödeme, ret veya hatalı değerlendirme ihtimali varsa destekleyici belgeler belirlenir.",
      "Sigorta başvurusu, itiraz, arabuluculuk veya dava ihtimali dosyaya göre planlanır.",
      "Müvekkil süreç boyunca evrak, süre ve başvuru aşamaları hakkında bilgilendirilir."
    ],
    situations: [
      {
        title: "Hasar tutarı net değilse",
        description:
          "Ekspertiz, servis ve fatura belgeleri arasında fark varsa dosyanın teknik ve hukuki yönden incelenmesi gerekir."
      },
      {
        title: "Sigorta ret veya kısmi ödeme yaptıysa",
        description:
          "Ret gerekçesi, poliçe kapsamı ve gerçek zarar kalemleri birlikte değerlendirilir."
      },
      {
        title: "Kusur oranı tartışmalıysa",
        description:
          "Tutanak, fotoğraf ve olay örgüsü üzerinden kusur değerlendirmesinin dosyaya etkisi araştırılır."
      },
      {
        title: "Maddi hasar ve değer kaybı birlikte varsa",
        description:
          "Talep kalemlerinin birbirinden ayrılması ve her biri için uygun belge düzeninin kurulması önemlidir."
      }
    ],
    documents: [
      {
        title: "Hasar fotoğrafları ve tutanak",
        description:
          "Hasarın yeri, kapsamı ve olayın oluş şekli bu belgelerle somutlaştırılır."
      },
      {
        title: "Ekspertiz ve servis kayıtları",
        description:
          "Onarım yöntemi, değişen parçalar, işçilik ve parça bedelleri bu kayıtlarla incelenir."
      },
      {
        title: "Sigorta ödeme belgeleri",
        description:
          "Dekont, ödeme açıklaması, ret veya kısmi ödeme yazısı hukuki değerlendirmeye dahil edilir."
      },
      {
        title: "Poliçe ve başvuru evrakları",
        description:
          "Teminat kapsamı, başvuru tarihi ve eksik belge yazıları sürecin seyrini etkileyebilir."
      }
    ],
    faqs: [
      {
        q: "Hasar tespitinde yalnızca ekspertiz raporu yeterli mi?",
        a: "Ekspertiz raporu önemli bir belgedir; ancak servis faturası, fotoğraflar, sigorta cevabı ve kusur oranı birlikte değerlendirilmelidir."
      },
      {
        q: "Eksik ödeme nasıl anlaşılır?",
        a: "Sigorta ödemesi, gerçek onarım bedeli, hasar kapsamı ve poliçe şartları karşılaştırılır. Gerekirse teknik inceleme ve hukuki değerlendirme yapılır."
      },
      {
        q: "Hasar tespit süreci değer kaybını da kapsar mı?",
        a: "Değer kaybı ayrı bir talep kalemi olabilir. Aynı olaydan doğsa da hasar bedeli ve değer kaybı farklı kriterlerle incelenir."
      },
      {
        q: "Başvuru için tüm belgeler hazır değilse ne yapılır?",
        a: "Mevcut belgelerle ön inceleme yapılabilir; eksik evrak listesi belirlenerek başvuru sürecine hazırlık sağlanır."
      }
    ]
  }
} as const satisfies Record<string, ServiceDetailContent>;
