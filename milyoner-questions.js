// Kim Milyoner Olmak İster? — 13 kademeli doğrulanmış Türkçe soru havuzu
// Her kademe 0 (2.000 ₺) -> 12 (5.000.000 ₺) zorluk sırasına göredir.
const MILYONER_TIERS = [
 // 1. Soru — 2.000 ₺ (Çok Kolay)
 [
  {q:'Türkiye’nin başkenti hangi şehirdir?',a:['Ankara','İstanbul','İzmir','Bursa'],c:0,cat:'Coğrafya',exp:'Ankara, 13 Ekim 1923 tarihinde Türkiye’nin başkenti ilan edilmiştir.'},
  {q:'Bir haftada toplam kaç gün vardır?',a:['7','5','6','8'],c:0,cat:'Genel Kültür',exp:'Bir hafta Pazartesi’den Pazar’a 7 günden oluşur.'},
  {q:'Güneş sistemi içinde Dünya’ya en yakın yıldız hangisidir?',a:['Güneş','Sirius','Kutup Yıldızı','Venüs'],c:0,cat:'Bilim',exp:'Güneş, Dünya’ya en yakın yıldızdır; Venüs ise bir gezegendir.'},
  {q:'Türk alfabesinde toplam kaç harf bulunur?',a:['29','26','28','32'],c:0,cat:'Türkçe',exp:'Türk alfabesi 8 ünlü ve 21 ünsüz olmak üzere 29 harften oluşur.'},
  {q:'Standart bir futbol maçında her takımda sahada kaç oyuncu bulunur?',a:['11','9','10','12'],c:0,cat:'Spor',exp:'Futbolda her takım kaleci dahil 11 oyuncuyla sahaya çıkar.'},
  {q:'Suyun kimyasal formülü aşağıdakilerden hangisidir?',a:['H2O','CO2','O2','NaCl'],c:0,cat:'Bilim',exp:'Su molekülü iki hidrojen ve bir oksijen atomundan (H₂O) oluşur.'},
  {q:'Bir yıl kaç mevsimden oluşur?',a:['4','2','3','6'],c:0,cat:'Genel Kültür',exp:'İlkbahar, yaz, sonbahar ve kış olmak üzere 4 mevsim vardır.'},
  {q:'Trafik ışıklarında "dur" anlamına gelen renk hangisidir?',a:['Kırmızı','Yeşil','Sarı','Mavi'],c:0,cat:'Genel Kültür',exp:'Kırmızı ışık araçların ve yayaların durması gerektiğini belirtir.'},
  {q:'Türkiye Cumhuriyeti hangi yılda ilan edilmiştir?',a:['1923','1919','1920','1938'],c:0,cat:'Tarih',exp:'Cumhuriyet, 29 Ekim 1923 tarihinde ilan edilmiştir.'}
 ],
 // 2. Soru — 5.000 ₺ (1. Baraj — Kolay)
 [
  {q:'İstiklal Marşı’nın şairi kimdir?',a:['Mehmet Akif Ersoy','Namık Kemal','Yahya Kemal Beyatlı','Orhan Veli Kanık'],c:0,cat:'Edebiyat',exp:'İstiklal Marşı, Mehmet Akif Ersoy tarafından yazılmış ve 12 Mart 1921’de kabul edilmiştir.'},
  {q:'Türkiye’nin yüz ölçümü bakımından en büyük gölü hangisidir?',a:['Van Gölü','Tuz Gölü','Beyşehir Gölü','Eğirdir Gölü'],c:0,cat:'Coğrafya',exp:'Van Gölü yaklaşık 3.713 km² yüz ölçümüyle Türkiye’nin en büyük gölüdür.'},
  {q:'Hangi gezegen kızıl rengiyle "Kızıl Gezegen" olarak bilinir?',a:['Mars','Jüpiter','Satürn','Merkür'],c:0,cat:'Bilim',exp:'Mars, yüzeyindeki yoğun demir oksit nedeniyle kızıl görünür.'},
  {q:'"Üç boyutlu bir küpün" toplam kaç yüzü vardır?',a:['6','4','8','12'],c:0,cat:'Matematik',exp:'Bir küpün 6 kare yüzü, 12 ayrıtı ve 8 köşesi vardır.'},
  {q:'Ünlü "Mona Lisa" tablosunu hangi sanatçı yapmıştır?',a:['Leonardo da Vinci','Michelangelo','Pablo Picasso','Vincent van Gogh'],c:0,cat:'Sanat',exp:'Mona Lisa, Rönesans ustası Leonardo da Vinci tarafından yapılmıştır.'},
  {q:'Basketbolda üç sayı çizgisinin gerisinden atılan isabetli şut kaç puan değerindedir?',a:['3','1','2','4'],c:0,cat:'Spor',exp:'Üç sayı çizgisinin dışından atılan başarılı basketler 3 puan kazandırır.'},
  {q:'Aşağıdakilerden hangisi Türkiye’nin Karadeniz Bölgesi’nde yer alan bir ildir?',a:['Trabzon','Antalya','Mardin','Muğla'],c:0,cat:'Coğrafya',exp:'Trabzon, Doğu Karadeniz kıyısında yer alan bir ildir.'},
  {q:'Satranç tahtasında toplam kaç kare bulunur?',a:['64','36','48','81'],c:0,cat:'Genel Kültür',exp:'Satranç tahtası 8×8 boyutunda olup toplam 64 kareden oluşur.'},
  {q:'Hangisi bir memeli hayvan değildir?',a:['Penguen','Yunus','Yarasa','Balina'],c:0,cat:'Bilim',exp:'Penguen uçamayan bir kuştur; yunus, yarasa ve balina ise memelidir.'}
 ],
 // 3. Soru — 7.500 ₺ (Kolay-Orta)
 [
  {q:'İstanbul hangi yılda Fatih Sultan Mehmet tarafından fethedilmiştir?',a:['1453','1071','1299','1517'],c:0,cat:'Tarih',exp:'İstanbul, 29 Mayıs 1453 tarihinde Osmanlı Padişahı II. Mehmed tarafından fethedilmiştir.'},
  {q:'Türkiye’nin en yüksek dağı hangisidir?',a:['Ağrı Dağı','Erciyes Dağı','Kaçkar Dağı','Uludağ'],c:0,cat:'Coğrafya',exp:'Ağrı Dağı, 5.137 metre rakımıyla Türkiye’nin en yüksek noktasıdır.'},
  {q:'Periyodik tabloda "Au" sembolü hangi elementi temsil eder?',a:['Altın','Gümüş','Alüminyum','Bakır'],c:0,cat:'Bilim',exp:'Altının Latince adı "Aurum" olduğu için sembolü Au’dur.'},
  {q:'"Suç ve Ceza" romanının yazarı kimdir?',a:['Fyodor Dostoyevski','Lev Tolstoy','Anton Çehov','Nikolay Gogol'],c:0,cat:'Edebiyat',exp:'Suç ve Ceza, Rus edebiyatçı Fyodor Dostoyevski’nin 1866’da yayımlanan başyapıtıdır.'},
  {q:'Olimpiyat bayrağında yer alan iç içe geçmiş halka sayısı kaçtır?',a:['5','4','6','7'],c:0,cat:'Spor',exp:'Mavi, sarı, siyah, yeşil ve kırmızı renkli 5 halka kıtaları simgeler.'},
  {q:'Dünya’nın kendi ekseni etrafında bir tam dönüşünü tamamlaması yaklaşık ne kadar sürer?',a:['24 saat','12 saat','30 gün','365 gün'],c:0,cat:'Bilim',exp:'Dünya kendi ekseni etrafındaki dönüşünü yaklaşık 23 saat 56 dakikada (1 gün) tamamlar.'},
  {q:'"İnce Memed" roman serisinin yazarı kimdir?',a:['Yaşar Kemal','Orhan Kemal','Sabahattin Ali','Kemal Tahir'],c:0,cat:'Edebiyat',exp:'Çukurova’yı anlatan İnce Memed dörtlemesi Yaşar Kemal tarafından kaleme alınmıştır.'},
  {q:'Eyfel Kulesi hangi ülkede yer almaktadır?',a:['Fransa','İtalya','İngiltere','İspanya'],c:0,cat:'Coğrafya',exp:'Eyfel Kulesi, Fransa’nın başkenti Paris’te 1889 yılında inşa edilmiştir.'},
  {q:'İnsan vücudundaki en büyük organ hangisidir?',a:['Deri','Karaciğer','Akciğer','Beyin'],c:0,cat:'Bilim',exp:'Deri, hem yüzey alanı hem ağırlık bakımından insan vücudunun en büyük organıdır.'}
 ],
 // 4. Soru — 10.000 ₺ (Orta)
 [
  {q:'İstiklal Marşı’nın günümüzde kullanılan bestesini kim yapmıştır?',a:['Osman Zeki Üngör','Ali Rıfat Çağatay','Cemal Reşit Rey','Adnan Saygun'],c:0,cat:'Sanat',exp:'1930 yılından bu yana çalınan resmi beste Osman Zeki Üngör’e aittir.'},
  {q:'Hangi ilimiz hem Asya hem Avrupa kıtasında toprağı bulunan illerden biridir?',a:['Çanakkale','Bursa','İzmir','Balıkesir'],c:0,cat:'Coğrafya',exp:'İstanbul’un yanı sıra Çanakkale’nin de hem Avrupa (Gelibolu) hem Asya (Biga) yakasında toprağı vardır.'},
  {q:'"Kürk Mantolu Madonna" adlı roman hangi yazarımıza aittir?',a:['Sabahattin Ali','Reşat Nuri Güntekin','Halide Edib Adıvar','Peyami Safa'],c:0,cat:'Edebiyat',exp:'Sabahattin Ali’nin 1943’te yayımlanan Kürk Mantolu Madonna romanı Türk edebiyatının klasiklerinden biridir.'},
  {q:'Ses dalgaları aşağıdakilerden hangisinde yayılmaz?',a:['Boşlukta','Katılarda','Sıvılarda','Gazlarda'],c:0,cat:'Bilim',exp:'Ses mekanik bir dalgadır; yayılabilmesi için maddesel ortama ihtiyaç duyar, uzay boşluğunda yayılmaz.'},
  {q:'UEFA Kupası’nı kazanan ilk ve tek Türk futbol kulübü hangisidir?',a:['Galatasaray','Fenerbahçe','Beşiktaş','Trabzonspor'],c:0,cat:'Spor',exp:'Galatasaray, 17 Mayıs 2000 tarihinde Kopenhag’da Arsenal’i yenerek UEFA Kupası’nı kazanmıştır.'},
  {q:'İnsan kalbinde toplam kaç odacık (kulakçık ve karıncık) bulunur?',a:['4','2','3','6'],c:0,cat:'Bilim',exp:'İnsan kalbi iki kulakçık ve iki karıncık olmak üzere 4 odacıktan oluşur.'},
  {q:'Mimar Sinan’ın "ustalık eserim" olarak nitelendirdiği cami hangisidir?',a:['Selimiye Camii','Süleymaniye Camii','Şehzade Camii','Mihrimah Sultan Camii'],c:0,cat:'Tarih',exp:'Mimar Sinan Edirne’deki Selimiye Camii’ni ustalık eseri, Süleymaniye’yi kalfalık, Şehzade’yi çıraklık eseri saymıştır.'},
  {q:'Japonya’nın para birimi aşağıdakilerden hangisidir?',a:['Yen','Won','Yuan','Baht'],c:0,cat:'Genel Kültür',exp:'Japonya’nın resmi para birimi Japon Yeni (JPY)’dir.'},
  {q:'Aşağıdaki sayılardan hangisi bir asal sayıdır?',a:['29','21','27','33'],c:0,cat:'Matematik',exp:'29 yalnızca 1’e ve kendisine bölünebildiği için asal sayıdır; 21, 27 ve 33 üçe bölünür.'}
 ],
 // 5. Soru — 20.000 ₺ (Orta)
 [
  {q:'Türkiye’de tamamen kendi sınırları içinde doğup denize dökülen en uzun akarsu hangisidir?',a:['Kızılırmak','Fırat','Sakarya','Yeşilırmak'],c:0,cat:'Coğrafya',exp:'Kızılırmak, 1.355 km uzunluğuyla tamamen Türkiye sınırları içinde akıp Karadeniz’e dökülen en uzun nehirdir.'},
  {q:'Güneş Sistemi’nin en büyük gezegeni hangisidir?',a:['Jüpiter','Satürn','Neptün','Uranüs'],c:0,cat:'Bilim',exp:'Jüpiter, hem kütle hem çap bakımından Güneş Sistemi’nin en büyük gezegenidir.'},
  {q:'Nobel Edebiyat Ödülü’nü kazanan ilk Türk yazar kimdir?',a:['Orhan Pamuk','Yaşar Kemal','Aziz Nesin','Elif Şafak'],c:0,cat:'Edebiyat',exp:'Orhan Pamuk, 2006 yılında Nobel Edebiyat Ödülü’nü kazanan ilk Türk yazar olmuştur.'},
  {q:'Avustralya’nın başkenti hangi şehirdir?',a:['Kanberra','Sidney','Melbourne','Brisbane'],c:0,cat:'Coğrafya',exp:'Sidney ve Melbourne en büyük şehirler olsa da Avustralya’nın başkenti Kanberra’dır.'},
  {q:'"Yıldızlı Gece" (The Starry Night) tablosu hangi ressama aittir?',a:['Vincent van Gogh','Claude Monet','Salvador Dalí','Rembrandt'],c:0,cat:'Sanat',exp:'Vincent van Gogh, Yıldızlı Gece tablosunu 1889 yılında Saint-Rémy-de-Provence’ta yapmıştır.'},
  {q:'Anadolu’nun kapılarını Türklere açan Malazgirt Meydan Muharebesi hangi yılda gerçekleşmiştir?',a:['1071','1040','1176','1243'],c:0,cat:'Tarih',exp:'Büyük Selçuklu Sultanı Alp Arslan, 26 Ağustos 1071’de Malazgirt Zaferi’ni kazanmıştır.'},
  {q:'Bilgisayarlarda "CPU" kısaltması neyi ifade eder?',a:['Merkezi İşlem Birimi','Grafik Kartı','Sabit Disk','Güç Kaynağı'],c:0,cat:'Teknoloji',exp:'CPU (Central Processing Unit), bilgisayarın komutlarını işleyen Merkezi İşlem Birimi’dir.'},
  {q:'"Hababam Sınıfı" romanının yazarı kimdir?',a:['Rıfat Ilgaz','Aziz Nesin','Haldun Taner','Muzaffer İzgü'],c:0,cat:'Edebiyat',exp:'Rıfat Ilgaz’ın 1957’de kitaplaşan Hababam Sınıfı eseri sinemaya da uyarlanmıştır.'},
  {q:'Periyodik tabloda "Fe" sembolü hangi elementi gösterir?',a:['Demir','Flor','Fosfor','Kurşun'],c:0,cat:'Bilim',exp:'Demirin Latince adı "Ferrum" olduğu için kimyasal sembolü Fe’dir.'}
 ],
 // 6. Soru — 30.000 ₺ (Orta+)
 [
  {q:'2015 yılında Nobel Kimya Ödülü’nü DNA onarımı çalışmalarıyla kazanan Türk bilim insanı kimdir?',a:['Aziz Sancar','Oktay Sinanoğlu','Cahit Arf','Gazi Yaşargil'],c:0,cat:'Bilim',exp:'Prof. Dr. Aziz Sancar, DNA onarımı mekanizmasını haritalandırdığı çalışmalarıyla 2015 Nobel Kimya Ödülü’nü kazanmıştır.'},
  {q:'Göbeklitepe arkeolojik alanı hangi ilimizin sınırları içindedir?',a:['Şanlıurfa','Adıyaman','Gaziantep','Mardin'],c:0,cat:'Tarih',exp:'Yaklaşık 12 bin yıllık geçmişiyle Göbeklitepe, Şanlıurfa’nın Haliliye ilçesinde yer alır.'},
  {q:'Aşağıdaki ülkelerden hangisinin Türkiye ile kara sınırı YOKTUR?',a:['Türkmenistan','Gürcistan','Bulgaristan','İran'],c:0,cat:'Coğrafya',exp:'Türkiye’nin 8 kara komşusu vardır: Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye.'},
  {q:'"Dokuzuncu Senfoni"yi işitme yetisini büyük ölçüde kaybettikten sonra besteleyen müzisyen kimdir?',a:['Ludwig van Beethoven','Wolfgang Amadeus Mozart','Johann Sebastian Bach','Antonio Vivaldi'],c:0,cat:'Sanat',exp:'Beethoven, 9. Senfoni’yi tamamen sağır olduğu dönemde tamamlamış ve 1824’te ilk kez seslendirilmiştir.'},
  {q:'Bir maraton koşusunun resmi mesafesi ne kadardır?',a:['42,195 km','40,000 km','38,500 km','45,195 km'],c:0,cat:'Spor',exp:'Standart maraton mesafesi 1908 Londra Olimpiyatları’ndan beri 42 kilometre 195 metredir.'},
  {q:'Kanada’nın başkenti aşağıdakilerden hangisidir?',a:['Ottawa','Toronto','Vancouver','Montreal'],c:0,cat:'Coğrafya',exp:'Kanada’nın en kalabalık şehri Toronto olsa da federal başkenti Ottawa’dır.'},
  {q:'Atmosferde hacim olarak en yüksek oranda bulunan gaz hangisidir?',a:['Azot','Oksijen','Karbondioksit','Argon'],c:0,cat:'Bilim',exp:'Dünya atmosferinin yaklaşık %78’i azot, %21’i oksijen gazından oluşur.'},
  {q:'"Çalıkuşu" romanının başkahramanı olan idealist öğretmenin adı nedir?',a:['Feride','Bihter','Zehra','Aliye'],c:0,cat:'Edebiyat',exp:'Reşat Nuri Güntekin’in Çalıkuşu romanının başkahramanı Feride’dir.'},
  {q:'HTML kısaltmasının açılımı aşağıdakilerden hangisidir?',a:['HyperText Markup Language','High Transfer Machine Logic','Hyperlink Text Main Layer','Home Tool Markup Language'],c:0,cat:'Teknoloji',exp:'HTML, web sayfalarının yapısını oluşturan HyperText Markup Language (Hiper Metin İşaretleme Dili) demektir.'}
 ],
 // 7. Soru — 50.000 ₺ (2. Baraj — Orta-Zor)
 [
  {q:'10 Türk Lirası banknotunun arka yüzünde hangi Türk matematikçinin portresi yer alır?',a:['Cahit Arf','Ali Kuşçu','Kerim Erim','Salih Zeki'],c:0,cat:'Genel Kültür',exp:'10 TL banknotunun arka yüzünde "Arf Değişmezi" ile tanınan Ord. Prof. Dr. Cahit Arf bulunur.'},
  {q:'Tarihte bilinen ilk yazılı barış antlaşması olarak kabul edilen Kadeş Antlaşması hangi iki devlet arasında imzalanmıştır?',a:['Hititler ve Mısırlılar','Sümerler ve Babiller','Asurlular ve Urartular','Persler ve Yunanlar'],c:0,cat:'Tarih',exp:'MÖ 1259 civarında Hitit Kralı III. Hattuşili ile Mısır Firavunu II. Ramses arasında imzalanmıştır.'},
  {q:'Işığın boşluktaki hızı saniyede yaklaşık kaç kilometredir?',a:['300.000 km','150.000 km','30.000 km','1.000.000 km'],c:0,cat:'Bilim',exp:'Işık boşlukta saniyede yaklaşık 299.792 kilometre hızla yol alır.'},
  {q:'"Tutunamayanlar" adlı ünlü postmodern romanın yazarı kimdir?',a:['Oğuz Atay','Yusuf Atılgan','Ahmet Hamdi Tanpınar','Peyami Safa'],c:0,cat:'Edebiyat',exp:'Oğuz Atay’ın 1971–1972’de yayımlanan Tutunamayanlar romanı Türk edebiyatında bir dönüm noktasıdır.'},
  {q:'Aşağıdaki gezegenlerden hangisi Güneş’e en yakın olanıdır?',a:['Merkür','Venüs','Mars','Dünya'],c:0,cat:'Bilim',exp:'Merkür Güneş’e en yakın gezegendir; buna karşın yoğun atmosferi nedeniyle en sıcak gezegen Venüs’tür.'},
  {q:'Hangi Türk halterci "Cep Herkülü" lakabıyla tanınır ve 3 kez Olimpiyat şampiyonu olmuştur?',a:['Naim Süleymanoğlu','Halil Mutlu','Taner Sağır','Nurcan Taylan'],c:0,cat:'Spor',exp:'Naim Süleymanoğlu 1988, 1992 ve 1996 Olimpiyatları’nda altın madalya kazanıp 46 dünya rekoru kırmıştır.'},
  {q:'"Kaplumbağa Terbiyecisi" adlı ünlü tablo kime aittir?',a:['Osman Hamdi Bey','Şeker Ahmet Paşa','İbrahim Çallı','Abidin Dino'],c:0,cat:'Sanat',exp:'Osman Hamdi Bey, Kaplumbağa Terbiyecisi’ni 1906 yılında yapmıştır; eser Pera Müzesi’nde sergilenmektedir.'},
  {q:'Güney Amerika kıtasında İspanyolca yerine Portekizcenin resmi dil olduğu ülke hangisidir?',a:['Brezilya','Arjantin','Kolombiya','Peru'],c:0,cat:'Coğrafya',exp:'Brezilya, Güney Amerika’da resmi dili Portekizce olan tek ülkedir.'},
  {q:'İnsan kromozom sayısı sağlıklı bir bireyin vücut hücrelerinde normalde kaçtır?',a:['46','44','48','23'],c:0,cat:'Bilim',exp:'İnsan vücut hücrelerinde 23 çift yani toplam 46 kromozom bulunur.'}
 ],
 // 8. Soru — 100.000 ₺ (Zor — Süresiz başlar, Çift Cevap açılır!)
 [
  {q:'Türkiye’nin ilk milli parkı 1958 yılında ilan edilen hangi milli parktır?',a:['Yozgat Çamlığı Milli Parkı','Uludağ Milli Parkı','Yedigöller Milli Parkı','Kuşcenneti Milli Parkı'],c:0,cat:'Coğrafya',exp:'Yozgat Çamlığı, 5 Şubat 1958 tarihinde Türkiye’nin ilk milli parkı ilan edilmiştir.'},
  {q:'FIFA Dünya Kupası’nı tarihte en çok kazanan milli takım hangisidir?',a:['Brezilya','Almanya','İtalya','Arjantin'],c:0,cat:'Spor',exp:'Brezilya 5 kez (1958, 1962, 1970, 1994, 2002) Dünya Kupası’nı kazanarak zirvede yer alır.'},
  {q:'"Saatleri Ayarlama Enstitüsü" romanının yazarı kimdir?',a:['Ahmet Hamdi Tanpınar','Yakup Kadri Karaosmanoğlu','Tarık Buğra','Kemal Tahir'],c:0,cat:'Edebiyat',exp:'Ahmet Hamdi Tanpınar’ın 1961’de kitaplaşan eseri, modernleşme sürecini ironik bir dille işler.'},
  {q:'Periyodik tabloda oda sıcaklığında sıvı hâlde bulunan tek metal hangisidir?',a:['Cıva','Galyum','Brom','Sezyum'],c:0,cat:'Bilim',exp:'Cıva (Hg) -38,8 °C’de eridiği için oda sıcaklığında sıvı olan tek metaldir; brom ise bir ametaldir.'},
  {q:'Osmanlı Devleti’nde ilk matbaayı (Müteferrika Matbaası) 1727 yılında kuran kişi kimdir?',a:['İbrahim Müteferrika','Katip Çelebi','Evliya Çelebi','Hezarfen Ahmed Çelebi'],c:0,cat:'Tarih',exp:'İbrahim Müteferrika, Sait Efendi ile birlikte 1727’de İstanbul’da ilk Türk matbaasını kurmuştur.'},
  {q:'DNA’nın çift sarmal yapısını 1953’te yayımlayan Watson ve Crick’in çalışmasında kritik X-ışını kırınımı görüntüsünü (Fotoğraf 51) çeken bilim insanı kimdir?',a:['Rosalind Franklin','Marie Curie','Ada Lovelace','Barbara McClintock'],c:0,cat:'Bilim',exp:'Rosalind Franklin’in X-ışını kırınımı verileri DNA’nın çift sarmal yapısının çözülmesinde belirleyici olmuştur.'},
  {q:'Antik Dünyanın Yedi Harikası’ndan günümüze kadar büyük ölçüde ayakta kalmayı başaran tek yapı hangisidir?',a:['Keops Piramidi','Babil’in Asma Bahçeleri','Artemis Tapınağı','İskenderiye Feneri'],c:0,cat:'Tarih',exp:'Mısır’daki Giza Büyük Piramidi (Keops Piramidi), Yedi Harika içinde ayakta kalan tek yapıdır.'},
  {q:'Birleşmiş Milletler’in merkezi hangi şehirde bulunmaktadır?',a:['New York','Cenevre','Viyana','Brüksel'],c:0,cat:'Genel Kültür',exp:'Birleşmiş Milletler Genel Merkezi ABD’nin New York şehrindedir.'},
  {q:'"Piyano" kelimesinin kökeni olan İtalyanca "pianoforte" ne anlama gelir?',a:['Yumuşak-güçlü','Siyah-beyaz','Hızlı-yavaş','Uzun-kısa'],c:0,cat:'Sanat',exp:'İtalyanca "piano" (yumuşak/hafif) ve "forte" (güçlü/yüksek) sözcüklerinin birleşimidir.'}
 ],
 // 9. Soru — 200.000 ₺ (Zor)
 [
  {q:'Dünya’nın en derin noktası olarak bilinen Mariana Çukuru hangi okyanusta yer alır?',a:['Büyük Okyanus (Pasifik)','Atlas Okyanusu','Hint Okyanusu','Arktik Okyanusu'],c:0,cat:'Coğrafya',exp:'Mariana Çukuru, Batı Pasifik’te yaklaşık 10.984 metre derinliğe ulaşır.'},
  {q:'"Divânu Lügati’t-Türk" adlı ilk Türkçe sözlüğü kaleme alan bilgin kimdir?',a:['Kaşgarlı Mahmud','Yusuf Has Hacib','Ali Şîr Nevâî','Edib Ahmed Yüknekî'],c:0,cat:'Edebiyat',exp:'Kaşgarlı Mahmud bu eseri 1072–1074 yılları arasında Bağdat’ta yazmıştır.'},
  {q:'Avrupa Birliği’nin kurucu antlaşmalarından biri olan ve Euro para biriminin temellerini atan 1992 tarihli antlaşma hangisidir?',a:['Maastricht Antlaşması','Lizbon Antlaşması','Schengen Antlaşması','Versay Antlaşması'],c:0,cat:'Tarih',exp:'1992’de imzalanan Maastricht Antlaşması ile Avrupa Birliği resmen kurulmuş ve ortak para biriminin yolu açılmıştır.'},
  {q:'İnsan vücudundaki en küçük kemik hangisidir?',a:['Üzengi kemiği','Çekiç kemiği','Örs kemiği','Köprücük kemiği'],c:0,cat:'Bilim',exp:'Orta kulakta bulunan üzengi (stapes) kemiği yaklaşık 3 mm boyuyla vücudun en küçük kemiğidir.'},
  {q:'Hangi ülke hem Afrika hem de Asya kıtasında toprağa sahiptir?',a:['Mısır','Fas','Tunus','Libya'],c:0,cat:'Coğrafya',exp:'Mısır’ın ana toprağı Afrika’da, Sina Yarımadası ise Asya kıtasında yer alır.'},
  {q:'Türkiye’de 1925’te kurulan ve ilk kadın pilotumuz Sabiha Gökçen’in de yetiştiği havacılık kurumu hangisidir?',a:['Türk Hava Kurumu','Devlet Hava Meydanları','Türk Yıldızları','Hava Harp Akademisi'],c:0,cat:'Tarih',exp:'16 Şubat 1925’te Türk Tayyare Cemiyeti adıyla kurulan Türk Hava Kurumu bünyesindeki Türkkuşu’nda Sabiha Gökçen yetişmiştir.'},
  {q:'Güneş Sistemi’nde kendi ekseni etrafında diğer gezegenlerin çoğuna ters yönde (doğudan batıya) dönen gezegen hangisidir?',a:['Venüs','Mars','Jüpiter','Neptün'],c:0,cat:'Bilim',exp:'Venüs kendi ekseni etrafında saat yönünde (retrograd) döner; bu yüzden Venüs’te Güneş batıdan doğar.'},
  {q:'"Yüzüklerin Efendisi" eserinin yazarı J. R. R. Tolkien hangi üniversitede profesörlük yapmıştır?',a:['Oxford Üniversitesi','Cambridge Üniversitesi','Harvard Üniversitesi','Edinburgh Üniversitesi'],c:0,cat:'Edebiyat',exp:'Tolkien, uzun yıllar Oxford Üniversitesi’nde Anglo-Sakson ve İngiliz dili profesörü olarak görev yapmıştır.'},
  {q:'Türkiye’nin ilk yerli gözlem uydusu olan ve 2011’de fırlatılan uydu hangisidir?',a:['RASAT','GÖKTÜRK-1','İMECE','TÜRKSAT 6A'],c:0,cat:'Teknoloji',exp:'TÜBİTAK UZAY tarafından geliştirilen RASAT, 17 Ağustos 2011’de uzaya fırlatılan ilk yerli tasarım yer gözlem uydusudur.'}
 ],
 // 10. Soru — 300.000 ₺ (Çok Zor)
 [
  {q:'"Cebir" (Algebra) kelimesi hangi İslam âliminin "El-Kitâbü’l-Muhtasar fî Hisâbi’l-Cebr ve’l-Mukâbele" adlı eserinden gelmektedir?',a:['Hârizmî','İbn Sînâ','Birûnî','Ömer Hayyam'],c:0,cat:'Tarih',exp:'9. yüzyıl bilgini Muhammed bin Musa el-Hârizmî’nin eserindeki "el-cebr" sözcüğü cebire, kendi adı ise "algoritma"ya kaynaklık etmiştir.'},
  {q:'Dünya’da hem Ekvator’un hem de Başlangıç Meridyeni’nin (0° enlem, 0° boylam) kesiştiği nokta nerede bulunur?',a:['Gine Körfezi’nde (Atlas Okyanusu)','Brezilya’nın kuzeyinde','Kenya topraklarında','Hint Okyanusu’nda'],c:0,cat:'Coğrafya',exp:'0° enlem ve 0° boylam noktası Batı Afrika açıklarında, Atlas Okyanusu’ndaki Gine Körfezi’ndedir.'},
  {q:'Ünlü "Guernica" tablosu hangi savaşın dehşetini anlatmak için yapılmıştır?',a:['İspanya İç Savaşı','I. Dünya Savaşı','II. Dünya Savaşı','Fransız İhtilali'],c:0,cat:'Sanat',exp:'Pablo Picasso, 1937’de İspanya İç Savaşı sırasında Guernica kasabasının bombalanması üzerine bu tabloyu yapmıştır.'},
  {q:'Kendi geliştirdiği teleskopla Jüpiter’in dört büyük uydusunu 1610 yılında keşfeden gökbilimci kimdir?',a:['Galileo Galilei','Johannes Kepler','Nicolaus Copernicus','Tycho Brahe'],c:0,cat:'Bilim',exp:'Io, Europa, Ganymede ve Callisto uyduları keşfedenin adıyla "Galileo uyduları" olarak bilinir.'},
  {q:'Anadolu’da kurulan ilk Türk beyliklerinden biri olan ve Divriği Ulu Camii’ni inşa ettiren beylik hangisidir?',a:['Mengücekliler','Danişmentliler','Saltuklular','Artuklular'],c:0,cat:'Tarih',exp:'UNESCO Dünya Mirası listesindeki Divriği Ulu Camii ve Darüşşifası, 1228’de Mengücekliler döneminde yaptırılmıştır.'},
  {q:'Periyodik tabloda atom numarası 79 olan element hangisidir?',a:['Altın','Platin','Gümüş','Cıva'],c:0,cat:'Bilim',exp:'Altının (Au) atom numarası 79’dur; platin 78, cıva ise 80’dir.'},
  {q:'Aşağıdaki edebî eserlerden hangisi Türk edebiyatında ilk psikolojik roman olarak kabul edilir?',a:['Eylül','Mai ve Siyah','Araba Sevdası','İntibah'],c:0,cat:'Edebiyat',exp:'Mehmet Rauf’un 1901’de yayımlanan "Eylül" romanı Türk edebiyatının ilk psikolojik romanıdır.'},
  {q:'Modern olimpiyat oyunlarının kurucusu olarak kabul edilen Fransız eğitimci ve tarihçi kimdir?',a:['Pierre de Coubertin','Jules Rimet','Henri Delaunay','Juan Antonio Samaranch'],c:0,cat:'Spor',exp:'Baron Pierre de Coubertin’in öncülüğünde ilk modern olimpiyatlar 1896’da Atina’da düzenlenmiştir.'}
 ],
 // 11. Soru — 500.000 ₺ (Uzman)
 [
  {q:'Nobel Ödülü’nü hem Fizik hem de Kimya gibi iki farklı bilim dalında kazanan tarihteki tek kişi kimdir?',a:['Marie Curie','Linus Pauling','John Bardeen','Frederick Sanger'],c:0,cat:'Bilim',exp:'Marie Curie 1903’te Fizik, 1911’de Kimya Nobel’ini kazanarak iki farklı bilim dalında Nobel alan tek insan olmuştur.'},
  {q:'Pîrî Reis’in 1513 yılında çizdiği ünlü dünya haritası hangi sarayda yapılan çalışmalar sırasında 1929 yılında yeniden bulunmuştur?',a:['Topkapı Sarayı','Dolmabahçe Sarayı','Yıldız Sarayı','Beylerbeyi Sarayı'],c:0,cat:'Tarih',exp:'Harita, 1929 yılında Topkapı Sarayı’nın müzeye dönüştürülmesi sırasında Halil Edhem Eldem tarafından bulunmuştur.'},
  {q:'Dünya’da deniz seviyesinden en aşağıda yer alan kara çukuru olan Lut Gölü (Ölü Deniz) hangi iki ülke sınırında bulunur?',a:['Ürdün ve İsrail','Mısır ve Sudan','İran ve Azerbaycan','Suriye ve Lübnan'],c:0,cat:'Coğrafya',exp:'Lut Gölü yüzeyi deniz seviyesinin yaklaşık 430 metre altındadır ve Ürdün, İsrail ile Filistin (Batı Şeria) kıyısındadır.'},
  {q:'200 TL banknotunun arka yüzünde portresi bulunan büyük Türk düşünür ve şairi kimdir?',a:['Yunus Emre','Mevlânâ Celâleddîn-i Rûmî','Hacı Bektaş-ı Velî','Karacaoğlan'],c:0,cat:'Genel Kültür',exp:'200 TL banknotunun arka yüzünde Yunus Emre’nin portresi ve "Sevelim, sevilelim" dizesi yer alır.'},
  {q:'"Kuantum kuramının babası" sayılan ve enerji paketçiklerine "kuanta" adını veren Alman fizikçi kimdir?',a:['Max Planck','Niels Bohr','Werner Heisenberg','Erwin Schrödinger'],c:0,cat:'Bilim',exp:'Max Planck, 1900’de kara cisim ışıması üzerine çalışmasıyla kuantum mekaniğinin temelini atmıştır.'},
  {q:'Aşağıdaki ülkelerden hangisinin başkenti, ülkenin en kalabalık şehridir?',a:['Japonya','İsviçre','Brezilya','Hindistan'],c:0,cat:'Coğrafya',exp:'Tokyo Japonya’nın en kalabalık şehridir; İsviçre’de Zürih (başkent Bern), Brezilya’da São Paulo (başkent Brasília), Hindistan’da Mumbai öne çıkar.'},
  {q:'Modern bilgisayar biliminin kurucularından Alan Turing, II. Dünya Savaşı’nda hangi şifreleme makinesinin kırılmasında öncü rol oynamıştır?',a:['Enigma','Colossus','Lorenz','Bletchley'],c:0,cat:'Teknoloji',exp:'Alan Turing ve Bletchley Park ekibi, Alman Enigma makinesinin şifrelerini çözmek için Bombe cihazını geliştirmiştir.'},
  {q:'Hangi element adını Yunan mitolojisindeki ay tanrıçası Selene’den almıştır?',a:['Selenyum','Helyum','Titanyum','Toryum'],c:0,cat:'Bilim',exp:'Selenyum (Se), 1817’de Jöns Jacob Berzelius tarafından keşfedilmiş ve adını Ay tanrıçası Selene’den almıştır.'}
 ],
 // 12. Soru — 1.000.000 ₺ (Milyon Sorusu!)
 [
  {q:'Dünya’da kendi toprakları tamamen başka tek bir ülkenin sınırları içinde yer alan (anklav) üç bağımsız devletten biri olan Lesotho hangi ülkeyle çevrilidir?',a:['Güney Afrika Cumhuriyeti','Namibya','Botsvana','Zimbabve'],c:0,cat:'Coğrafya',exp:'Vatikan ve San Marino (İtalya içinde) ile birlikte Lesotho (Güney Afrika içinde) dünyadaki üç tam anklav ülkedir.'},
  {q:'Osmanlı Devleti’nde ilk resmi Türkçe gazete olan "Takvîm-i Vekâyi" hangi padişah döneminde yayımlanmaya başlamıştır?',a:['II. Mahmud','III. Selim','Abdülmecid','II. Abdülhamid'],c:0,cat:'Tarih',exp:'Takvîm-i Vekâyi, Sultan II. Mahmud döneminde 1 Kasım 1831 tarihinde yayımlanmaya başlamıştır.'},
  {q:'Aşağıdaki gezegen uydularından hangisi Güneş Sistemi’ndeki en büyük uydudur ve hatta Merkür gezegeninden bile daha büyüktür?',a:['Ganymede','Titan','Europa','Triton'],c:0,cat:'Bilim',exp:'Jüpiter’in uydusu Ganymede yaklaşık 5.268 km çapıyla hem en büyük uydudur hem de Merkür’den (4.880 km) büyüktür.'},
  {q:'Altın Oran (φ) matematiksel olarak yaklaşık hangi değere eşittir?',a:['1,618','1,414','2,718','3,142'],c:0,cat:'Matematik',exp:'Altın oran (1 + √5) / 2 formülüyle hesaplanır ve yaklaşık 1,618033... değerindedir.'},
  {q:'UNESCO Dünya Mirası Listesi’ne Türkiye’den ilk kez 1985 yılında giren üç alandan biri aşağıdakilerden hangisi DEĞİLDİR?',a:['Efes','İstanbul’un Tarihi Alanları','Göreme Milli Parkı ve Kapadokya','Divriği Ulu Camii ve Darüşşifası'],c:0,cat:'Tarih',exp:'1985’te İstanbul, Kapadokya ve Divriği listeye girmiştir; Efes ise 2015 yılında UNESCO Dünya Mirası olmuştur.'},
  {q:'Tarihte "ilk bilgisayar programcısı" olarak anılan ve Charles Babbage’ın Analitik Makinesi için algoritma yazan matematikçi kimdir?',a:['Ada Lovelace','Grace Hopper','Katherine Johnson','Margaret Hamilton'],c:0,cat:'Teknoloji',exp:'Ada Lovelace, 1843’te Analitik Makine için Bernoulli sayılarını hesaplayan ilk algoritmayı yayımlamıştır.'},
  {q:'Türk sinema tarihinde Berlin Uluslararası Film Festivali’nde "Altın Ayı" ödülünü kazanan ilk film hangisidir?',a:['Susuz Yaz','Yol','Bal','Uzak'],c:0,cat:'Sanat',exp:'Metin Erksan’ın yönettiği "Susuz Yaz", 1964 yılında Altın Ayı kazanarak uluslararası büyük ödül alan ilk Türk filmi olmuştur.'},
  {q:'İnsan kanındaki oksijeni taşıyan hemoglobin molekülünün merkezinde hangi metal atomu bulunur?',a:['Demir','Bakır','Magnezyum','Çinko'],c:0,cat:'Bilim',exp:'Hemoglobin yapısındaki "hem" grubunun merkezinde oksijene bağlanan demir (Fe) iyonu yer alır.'}
 ],
 // 13. Soru — 5.000.000 ₺ (BÜYÜK ÖDÜL!)
 [
  {q:'Türkiye Cumhuriyeti’nin ilk anayasası olan 1921 Teşkîlât-ı Esâsiye Kanunu kaç maddeden oluşuyordu (ek madde hariç)?',a:['23','48','105','177'],c:0,cat:'Tarih',exp:'20 Ocak 1921 tarihli Teşkîlât-ı Esâsiye Kanunu, 23 asıl ve 1 münferit maddeden oluşan kısa ve çerçeve bir anayasaydı.'},
  {q:'Periyodik tabloda sembolü İngilizce veya Latince adından değil, Almanca "Wolfram" adından türetilmiş olan ve ampul filamanlarında kullanılan element hangisidir?',a:['Tungsten (W)','Potasyum (K)','Sodyum (Na)','Antimon (Sb)'],c:0,cat:'Bilim',exp:'Tungsten elementinin "W" sembolü, mineral adı olan Almanca "Wolfram" kelimesinden gelir.'},
  {q:'Dünya’da en fazla komşu ülkeyle kara sınırına sahip iki ülke (14’er komşu) Çin ve hangisidir?',a:['Rusya','Brezilya','Hindistan','Demokratik Kongo Cumhuriyeti'],c:0,cat:'Coğrafya',exp:'Hem Çin hem de Rusya toplam 14 farklı ülkeyle kara sınırını paylaşarak dünya rekorunu elinde tutar.'},
  {q:'1905 yılında Albert Einstein’ın "Mucize Yıl" (Annus Mirabilis) makalelerinden biri olup kendisine 1921 Nobel Fizik Ödülü’nü getiren konu hangisidir?',a:['Fotoelektrik etki','Genel görelilik','Özel görelilik','Kara delik ışıması'],c:0,cat:'Bilim',exp:'Einstein görelilik kuramıyla ünlü olsa da 1921 Nobel Fizik Ödülü’nü özellikle "fotoelektrik etki yasasının keşfi" nedeniyle almıştır.'},
  {q:'Dünya’nın kendi etrafındaki dönüşünü ve yer çekiminin etkisini 1851’de Paris Panthéon’da dev bir sarkaçla kanıtlayan Fransız fizikçi kimdir?',a:['Léon Foucault','Blaise Pascal','André-Marie Ampère','Henri Becquerel'],c:0,cat:'Bilim',exp:'Léon Foucault, 67 metrelik sarkaç düzeneğiyle Dünya’nın kendi ekseni etrafında döndüğünü doğrudan gözlemlemiştir.'},
  {q:'Türkçe kökenli olup "yoğurt" ve "kahve" gibi uluslararası sözlüklere giren "horde" (ordu/kalabalık) kelimesinin kökeni hangi Eski Türkçe sözcüktür?',a:['Orda / Ordu','Töre','Otağ','Tuğ'],c:0,cat:'Türkçe',exp:'İngilizce ve Fransızcadaki "horde" kelimesi, Eski Türkçe "hakanın karargâhı / askeri birlik" anlamındaki "orda / ordu" sözcüğünden geçmiştir.'},
  {q:'Ay yüzeyine ayak basan son insan olan Eugene Cernan, bu tarihi görevi hangi Apollo uçuşuyla ve hangi yılda gerçekleştirmiştir?',a:['Apollo 17 (1972)','Apollo 16 (1972)','Apollo 15 (1971)','Apollo 18 (1973)'],c:0,cat:'Tarih',exp:'Aralık 1972’de gerçekleşen Apollo 17 görevinde Eugene Cernan Ay yüzeyinden ayrılan son insan olmuştur.'},
  {q:'Mimar Sinan’ın hayatı boyunca inşa ettiği tüm eserlerin listesini içeren ve yakın arkadaşı Sâî Mustafa Çelebi tarafından kaleme alınan eser hangisidir?',a:['Tezkiretü’l-Bünyan','Seyahatnâme','Cihannümâ','Kitâb-ı Bahriye'],c:0,cat:'Tarih',exp:'Sâî Mustafa Çelebi, Mimar Sinan’ın kendi ağzından anlattığı yaşamını ve eserlerini "Tezkiretü’l-Bünyan"da toplamıştır.'}
 ]
]

// Her satır aynı düzeyde dört ayrı soru içerir.
for(const line of `1|Genel Kültür|Hangisi # için kullanılır?|yazı yazmak=Kalem;saç taramak=Tarak;kapıyı açmak=Anahtar;çorba içmek=Kaşık
1|Spor|Hangi sporda # kullanılır?|raket ve tenis topu=Tenis;potaya atılan top=Basketbol;kaleci eldiveni ve krampon=Futbol;kar üzerinde kayak takımı=Kayak
1|Türkçe|“#” sözcüğünün zıt anlamlısı hangisidir?|Sıcak=Soğuk;Uzun=Kısa;Hızlı=Yavaş;Açık=Kapalı
1|Genel Kültür|Haftanın hangi günü # gelir?|pazartesiden hemen sonra=Salı;cumadan hemen sonra=Cumartesi;pazardan hemen sonra=Pazartesi;çarşambadan hemen sonra=Perşembe
2|Bilim|Hangi duyu organımızla #?|renkleri ayırt ederiz=Göz;kokuları alırız=Burun;sesleri duyarız=Kulak;tatları algılarız=Dil
2|Matematik|Hangisi # kenarlı bir çokgendir?|üç=Üçgen;dört=Dörtgen;beş=Beşgen;altı=Altıgen
2|Coğrafya|# hangi ülkededir?|Eyfel Kulesi=Fransa;Kolezyum=İtalya;Gize Piramitleri=Mısır;Özgürlük Heykeli’nin New York’taki aslı=ABD
2|Türkçe|“#” kelimesinin eş anlamlısı hangisidir?|Okul=Mektep;Öğretmen=Muallim;Öğrenci=Talebe;Hekim=Doktor
3|Coğrafya|# hangi ilimizdedir?|Anıtkabir=Ankara;Galata Kulesi=İstanbul;Sümela Manastırı=Trabzon;Pamukkale travertenleri=Denizli
3|Bilim|# hangi gezegendir?|Güneş’e en yakın gezegen=Merkür;Kızıl Gezegen olarak bilinen gök cismi=Mars;Güneş Sistemi’nin en büyük gezegeni=Jüpiter;Üzerinde yaşadığımız gezegen=Dünya
3|Teknoloji|Bilgisayarda # için hangisi kullanılır?|basılı belgeyi dijital ortama aktarmak=Tarayıcı;belgeyi kâğıda basmak=Yazıcı;hareketli görüntü kaydetmek=Web kamerası;sesi dışarı vermek=Hoparlör
3|Spor|Satrançta hangi taş #?|L biçiminde hareket eder=At;yalnızca çapraz ilerler=Fil;yatay ve dikey doğrultuda sınırsız ilerler ama çapraz gidemez=Kale;son sırada başka bir taşa dönüşür=Piyon
4|Coğrafya|# ülkesinin başkenti hangisidir?|İspanya=Madrid;Portekiz=Lizbon;Yunanistan=Atina;Almanya=Berlin
4|Sanat|Hangi müzik aleti #?|yayla çalınır=Keman;üflenerek çalınır=Flüt;tokmakla çalınır=Davul;siyah ve beyaz tuşlarıyla tanınır=Piyano
4|Bilim|# hangi büyüklüğün ölçü birimidir?|Metre=Uzunluk;Kilogram=Kütle;Saniye=Zaman;Kelvin=Sıcaklık
4|Tarih|# hangi yılda gerçekleşti?|TBMM’nin açılışı=1920;Cumhuriyet’in ilanı=1923;Mustafa Kemal’in Samsun’a çıkışı=1919;Türk alfabesine ilişkin yeni harf kanununun kabulü=1928
5|Edebiyat|“#” adlı roman kime aittir?|Çalıkuşu=Reşat Nuri Güntekin;Kürk Mantolu Madonna=Sabahattin Ali;Yaban=Yakup Kadri Karaosmanoğlu;İnce Memed=Yaşar Kemal
5|Bilim|Simgesi # olan element hangisidir?|Fe=Demir;Au=Altın;Ag=Gümüş;Cu=Bakır
5|Coğrafya|# hangi akarsuyun kıyısında kurulmuştur?|Londra=Thames;Paris=Sen;Budapeşte=Tuna;Kahire=Nil
5|Spor|Hangi spor dalında # terimi kullanılır?|“smaç servisi”=Voleybol;“üçlük”=Basketbol;“şah mat”=Satranç;“hat-trick” ve “ofsayt”=Futbol
6|Sanat|“#” tablosunu kim yapmıştır?|Yıldızlı Gece=Vincent van Gogh;Guernica=Pablo Picasso;Belleğin Azmi=Salvador Dalí;İnci Küpeli Kız=Johannes Vermeer
6|Coğrafya|# hangi ülkenin başkentidir?|Ottawa=Kanada;Canberra=Avustralya;Wellington=Yeni Zelanda;Brasília=Brezilya
6|Bilim|Hangi hücre yapısı #?|protein sentezinin gerçekleştiği yerdir=Ribozom;fotosentezi gerçekleştirir=Kloroplast;oksijenli solunumda ATP üretiminin büyük kısmını üstlenir=Mitokondri;hücre içi sindirim enzimlerini taşır=Lizozom
6|Edebiyat|Hangi romanın başkişisi # karakteridir?|Raskolnikov=Suç ve Ceza;Jean Valjean=Sefiller;Holden Caulfield=Çavdar Tarlasında Çocuklar;Winston Smith=1984
7|Tarih|# hangi Osmanlı padişahının saltanatında gerçekleşmiştir?|Belgrad’ın 1521’de fethi=Kanuni Sultan Süleyman;Çaldıran Savaşı=Yavuz Sultan Selim;İstanbul’un 1453’te fethi=Fatih Sultan Mehmet;Yeniçeri Ocağı’nın kaldırılması=II. Mahmud
7|Bilim|# hangi fiziksel büyüklüğün SI birimidir?|Pascal=Basınç;Watt=Güç;Joule=Enerji;Newton=Kuvvet
7|Coğrafya|# antik kenti hangi il sınırları içindedir?|Efes=İzmir;Aspendos=Antalya;Ani=Kars;Hattuşa=Çorum
7|Türkçe|“#” cümlesinde hangi söz sanatı öne çıkar?|Rüzgâr bana selam verdi.=Kişileştirme;Bir ah çeksem dağlar yıkılır.=Abartma;Yanakları elma gibi kırmızıydı.=Benzetme;Ağlarım hatıra geldikçe gülüştüklerimiz.=Tezat
8|Edebiyat|“#” adlı eserin yazarı kimdir?|Saatleri Ayarlama Enstitüsü=Ahmet Hamdi Tanpınar;Tutunamayanlar=Oğuz Atay;Aylak Adam=Yusuf Atılgan;Bereketli Topraklar Üzerinde=Orhan Kemal
8|Bilim|# hangi gezegenin doğal uydusudur?|Titan=Satürn;Triton=Neptün;Ganymede=Jüpiter;Oberon=Uranüs
8|Sanat|“#” operasının bestecisi kimdir?|Carmen=Georges Bizet;Sihirli Flüt=Wolfgang Amadeus Mozart;Aida=Giuseppe Verdi;Tosca=Giacomo Puccini
8|Coğrafya|# hangi ülkenin başkentidir?|Tallinn=Estonya;Riga=Letonya;Vilnius=Litvanya;Ljubljana=Slovenya
9|Tarih|# Antlaşması hangi yıl imzalanmıştır?|Karlofça=1699;Pasarofça=1718;Küçük Kaynarca=1774;Yaş=1792
9|Bilim|Hangi elementin atom numarası #?|6=Karbon;7=Azot;12=Magnezyum;14=Silisyum
9|Edebiyat|“#” adlı eseri kim kaleme almıştır?|Kutadgu Bilig=Yusuf Has Hacib;Atabetü’l-Hakayık=Edip Ahmet Yükneki;Dîvânu Lugâti’t-Türk=Kaşgarlı Mahmud;Muhakemetü’l-Lugateyn=Ali Şîr Nevâî
9|Coğrafya|# boğazı hangi iki su kütlesini bağlar?|Bering=Çukçi Denizi ve Bering Denizi;Babülmendep=Kızıldeniz ve Aden Körfezi;Hürmüz=Basra Körfezi ve Umman Körfezi;Cebelitarık=Atlas Okyanusu ve Akdeniz
10|Bilim|# birimiyle ölçülen büyüklük hangisidir?|Farad=Elektriksel sığa;Henry=Endüktans;Weber=Manyetik akı;Tesla=Manyetik akı yoğunluğu
10|Edebiyat|“#” romanının yazarı kimdir?|Körlük=José Saramago;Gülün Adı=Umberto Eco;Dava=Franz Kafka;Büyülü Dağ=Thomas Mann
10|Sanat|“#” adlı tablo kimin eseridir?|Nedimeler=Diego Velázquez;Atina Okulu=Raffaello;Gece Devriyesi=Rembrandt;Venüs’ün Doğuşu=Sandro Botticelli
10|Coğrafya|# hangi ülkenin başkentidir?|Bişkek=Kırgızistan;Duşanbe=Tacikistan;Aşkabat=Türkmenistan;Taşkent=Özbekistan
11|Bilim|Hangi kimyasal elementin simgesi #?|W=Volfram;Sb=Antimon;Sn=Kalay;Hg=Cıva
11|Edebiyat|“#” şiir kitabı hangi şaire aittir?|Üvercinka=Cemal Süreya;Dünyanın En Güzel Arabistanı=Turgut Uyar;Yerçekimli Karanfil=Edip Cansever;Galile Denizi=İlhan Berk
11|Tarih|Hangi olay # yılında gerçekleşmiştir?|1066=Hastings Muharebesi;1215=Magna Carta’nın mühürlenmesi;1415=Azincourt Muharebesi;1648=Vestfalya Barışı
11|Coğrafya|# hangi Afrika ülkesinin başkentidir?|Lusaka=Zambiya;Lilongwe=Malavi;Gaborone=Botsvana;Windhoek=Namibya
12|Bilim|SI temel birimleriyle # şeklinde yazılan birim hangisidir?|kg·m²·s⁻³·A⁻¹=Volt;kg·m²·s⁻³·A⁻²=Ohm;kg·s⁻²·A⁻¹=Tesla;kg·m²·s⁻²·A⁻¹=Weber
12|Edebiyat|“#” adlı roman hangi yazara aittir?|Ses ve Öfke=William Faulkner;Körleşme=Elias Canetti;Niteliksiz Adam=Robert Musil;Zeno’nun Bilinci=Italo Svevo
12|Sanat|“#” bestesinin sahibi kimdir?|Finlandia=Jean Sibelius;Vltava=Bedřich Smetana;Bir Sergiden Tablolar=Modest Mussorgski;Şehrazat senfonik süiti=Nikolay Rimski-Korsakov
12|Coğrafya|# hangi ada ülkesinin başkentidir?|Port Vila=Vanuatu;Apia=Samoa;Nukuʻalofa=Tonga;Honiara=Solomon Adaları
13|Bilim|# SI birimi hangi büyüklüğü ölçer?|Katal=Katalitik aktivite;Sievert=Eşdeğer doz;Gray=Soğurulan doz;Becquerel=Radyoaktif aktivite
13|Edebiyat|“#” adlı eser hangi divan şairinindir?|Hüsn ü Aşk=Şeyh Galib;Hayriyye=Nâbî;Sihâm-ı Kazâ=Nef’î;Harnâme=Şeyhî
13|Matematik|Bir dış açısı # olan düzgün bir çokgenin kaç köşegeni vardır?|15 derece=252;18 derece=170;24 derece=90;12 derece=405
13|Bilim|# elementinin atom numarası kaçtır?|Hafniyum=72;Tantal=73;Renyum=75;Osmiyum=76`.split('\n')){
 const [tier,cat,question,row]=line.split('|')
 const pairs=row.split(';').map(item=>item.split('='))
 const a=pairs.map(pair=>pair[1])
 pairs.forEach(([key,val],c)=>{
  const exp=tier==='13'&&cat==='Matematik'?'Kenar sayısı n = 360 / '+key.split(' ')[0]+'. Köşegen sayısı n(n−3)/2 = '+val+'.':key+' → '+val
  MILYONER_TIERS[tier-1].push({q:question.replace('#',key),a,c,cat,exp})
 })
}
