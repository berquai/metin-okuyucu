# Seslioku

![Seslioku](og-image.png)

Seslioku, uzun akademik metinleri cümle cümle sesli okuyan, tarayıcıda çalışan bir okuma ve redaksiyon aracıdır. Tez yazımı sürecinde metinlerin dinlenerek gözden geçirilmesi amacıyla geliştirilmiştir.

**Adres:** [seslioku.berkaycelik.net](https://seslioku.berkaycelik.net/)

Kurulum gerektirmez. Sayfayı açtıktan sonra metni yapıştırmanız ya da bir dosyayı sayfaya sürükleyip bırakmanız ve **▶ Oku** düğmesine basmanız yeterlidir.

## Özellikler

- **Dosya açma ve sürükleyip bırakma:** PDF, Word (.docx), EPUB, ODT, RTF, TXT, Markdown, HTML ve altyazı (SRT/VTT) dosyaları desteklenir. Birden fazla dosya bırakıldığında sırayla birleştirilir.
- **Cümle cümle okuma:** Okunan cümlenin altı çizilir, okunan kelime renkle vurgulanır.
- **Türkçe akademik metne uygun cümle bölme:** “s. 45”, “a.g.e.”, “vd.”, “Prof. Dr.”, “M. Kemal”, “I. Dünya Savaşı” gibi ifadelerde cümle yanlış yerden bölünmez.
- **Okunuş düzeltmeleri:** Roma rakamları sıra sayısı olarak okunur (“XX. yüzyıl” → yirminci yüzyıl). Kısaltmalar sözlükteki karşılıklarıyla okunur (“bkz.” → bakınız, “TBMM” → Te Be Me Me).
- **Düzenlenebilir kısaltma sözlüğü:** Yeni kısaltmalar `kısaltma = okunuşu` biçiminde eklenebilir.
- **Doğal ve çok dilli sesler:** Edge'de Ahmet ve Emel'in yanı sıra Brian, Andrew, Florian, Emma ve Ava gibi çok dilli sesler kullanılabilir. Çok dilli sesler Türkçe metni de okur; metindeki İngilizce bölümleri doğru telaffuzla seslendirir.
- **İşaretleme:** Okuma sırasında düzeltilmesi gereken cümleler işaretlenir ve liste hâlinde kopyalanabilir.
- **Uzun cümle uyarısı:** Belirlenen kelime sayısını (varsayılan 40) aşan cümleler işaretlenir.
- **Geri alma:** Yeni metin yüklendiğinde ya da metin silindiğinde önceki metin tek tıklamayla geri getirilir.
- **Görünüm:** İki yüksek karşıtlık teması dahil 41 hazır tema, sisteme uygun tema ve özel tema; bilgisayarda kurulu yazı tipleri ile internetten yüklenen okuma yazı tipleri; boyut, satır aralığı, harf ve kelime aralığı, kalınlık, satır genişliği ve hizalama ayarları.
- **Telefonda uygulama olarak kullanım:** Ana ekrana eklenebilir, çevrimdışı çalışır, diğer uygulamalardan “Paylaş → Seslioku” ile metin ya da dosya alabilir.
- **Ekran kilitliyken okuma:** Kilit ekranında oynatma denetimleri gösterilir; okuma arka planda sürdürülür.
- **Telefonda doğal sesler (isteğe bağlı):** Kullanıcının kendi ücretsiz Azure Konuşma anahtarıyla Edge'deki Ahmet, Emel ve çok dilli sesler tüm cihazlarda kullanılabilir.
- **Okuma geçmişi ve yedekleme:** Son açılan metinlere kalınan yerden dönülebilir; tüm veriler tek bir dosyaya yedeklenip geri yüklenebilir.
- **Ekrana uyum:** Arayüz pencere boyutuna göre ölçeklenir; küçük pencerelerde de tüm düğmeler kaydırmaya gerek kalmadan görünür.
- **Otomatik kayıt:** Metin, okuma konumu ve ayarlar tarayıcıda otomatik olarak saklanır.
- **Yardım ve Hakkında:** Tüm özelliklerin ve kısayolların açıklaması uygulama içinde yer alır (F1).

## Klavye kısayolları

Tek tuşlu kısayollar metin alanının dışındayken çalışır. Metin alanındayken `Esc` tuşu metni kaydeder ve okuma görünümüne geçer.

| Tuş | İşlev |
|---|---|
| `Boşluk` | Oku / duraklat / devam et |
| `A` | Metni baştan oku |
| `←` / `→` | Önceki / sonraki cümle |
| `R` | Cümleyi baştan oku |
| `M` | Cümleyi işaretle |
| `C` | Okunan cümleyi kopyala |
| `V` | Panodaki metni yapıştır |
| `E` | Tümünü sil (geri alınabilir) |
| `Ctrl+O` | Dosya aç |
| `Esc` | Açık pencereyi kapat; okumayı durdur; düzenleme ile okuma görünümü arasında geç |
| `F1` | Yardım |
| Çift tıklama | O cümleden okumaya başla |

## Önerilen tarayıcı

En iyi ses kalitesi için **Microsoft Edge** önerilir. Edge, ücretsiz ve doğal sinir ağı sesleri sunar. Ses listesi şu sırayla düzenlenir: Ahmet, Emel, çok dilli sesler (Brian, Andrew, Florian, Emma, Ava…), diğer Türkçe sesler ve diğer diller.

## Gizlilik

- **Metin:** Yalnızca tarayıcının yerel belleğinde saklanır. Hiçbir sunucuya kaydedilmez; cihazlar ve tarayıcılar arasında aktarılmaz.
- **Dosyalar:** Açılan dosyalar tamamen tarayıcı içinde, kullanıcının cihazında işlenir; hiçbir yere yüklenmez.
- **Seslendirme:** Ses listesinde her sesin yanında türünü belirten bir işaret bulunur.
  - **☁ Bulut sesi** (Edge'in “Online (Natural)” sesleri, Chrome'un Google sesleri): Okunan cümleler, ses üretimi için tarayıcı üreticisinin (Microsoft ya da Google) sunucusuna gönderilir.
  - **💻 Cihaz sesi:** Seslendirme cihazın kendisinde yapılır; metin cihazdan çıkmaz.

  Yayımlanmamış metinleri tamamen yerel olarak dinlemek için 💻 işaretli bir ses seçilmesi önerilir.
- **Azure kipi (isteğe bağlı):** Okunan cümleler seslendirme için Microsoft Azure'a gönderilir. Anahtar yalnızca cihazda saklanır ve yedek dosyasına yazılmaz.
- **Dış bağlantılar:** Sayfa yalnızca şu durumlarda internete bağlanır: ilk PDF açılışında PDF okuyucusunu (Mozilla PDF.js, cdnjs.cloudflare.com) indirmek, “İnternetten” grubundan bir yazı tipi seçildiğinde Google Fonts'tan yazı tipini indirmek ve Azure kipinde ses üretmek.

Tarayıcı verileri temizlendiğinde kayıtlı metin de silinir. Asıl metnin her zaman ayrı bir dosyada saklanması önerilir.

## Teknik notlar

- Uygulamanın tamamı tek bir HTML dosyasından oluşur; yanında simgeler, `manifest.webmanifest` ve çevrimdışı çalışma için `sw.js` bulunur. Sunucu ya da derleme adımı gerektirmez.
- Seslendirmede tarayıcının Web Speech API'si, cümle bölmede `Intl.Segmenter` kullanılır.
- DOCX, ODT ve EPUB dosyaları tarayıcının yerleşik `DecompressionStream` özelliğiyle açılır; dış kütüphane gerekmez.
- PDF dosyaları Mozilla PDF.js ile okunur. Satır sonu tirelemeleri birleştirilir, üst simge dipnot numaraları ve tek başına duran sayfa numaraları atlanır, paragraflar ve sayfa geçişleri korunur. Taranmış (görüntü) PDF dosyalarında seçilebilir metin bulunmadığından bu dosyalar okunamaz.
- `index.html` dosyası bilgisayara indirilerek çevrimdışı da kullanılabilir; PDF açmak ve internetten yazı tipi yüklemek için bağlantı gerekir.
- Önceki sürümlere ait ayarlar, kısaltma sözlüğü, işaretler ve kayıtlı metin aynı adreste otomatik olarak aktarılır. Farklı bir adrese geçişte Okuma geçmişi › Yedeği indir / Yedekten geri yükle kullanılır.
- Yeni sürüm yayımlanırken `sw.js` içindeki `CACHE` adı ve `index.html` içindeki `APP_VERSION` değeri artırılmalıdır.

## Geliştirici

Berkay Çelik · info@berkaycelik.net

## Lisans

Bu yazılım [MIT Lisansı](LICENSE) ile sunulmaktadır. Telif hakkı bildirimi ve lisans metni korunmak koşuluyla kullanılabilir, değiştirilebilir ve dağıtılabilir.

Üçüncü taraf bileşenler: [PDF.js](https://mozilla.github.io/pdf.js/) © Mozilla, Apache 2.0 Lisansı. İsteğe bağlı yazı tipleri Google Fonts üzerinden SIL Open Font License ile sunulur.
