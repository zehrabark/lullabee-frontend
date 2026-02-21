*HAZIRLAYANLAR*
Zehra BARK 24010207012
Şeyma BOZKURT 23010211006
Helin ÖZTÜRK 23010208042

*PROJE ADI VE KONUSU*
Proje Adı: LULLLABEE

Proje Konusu:Lullabee, anne, baba ve ebeveyn adaylarının çocuk gelişimi, bebek bakımı ve aile içi konular hakkında güvenilir bilgiye kolayca ulaşabilmesi için geliştirilmiş bir web platformudur.Bu platform, ebeveynlerin akıllarına takılan soruları anonim veya isimli olarak sorabilmelerini sağlar ve daha önce sorulmuş soruları inceleyerek bilgi edinmelerine yardımcı olur.

*KULLANILAN COMPONENT'LER* 
Bilgilendirme:LULLABEE Projesinde React component yapısı kullanılarak sayfa ve içerikler parçalara ayrılmıştır.Her component, belirli bir sayfa veya işlevi temsil edecek şekilde ihtiyaca göre oluşturulmuştur.

LULLABEE'nin Ana Component’leri;
-Navbar.js:uygulamanın en üst kısmında yer alan ve kullanıcıların site içinde gezinmesini sağlayan ana navigasyon bileşenidir. Sayfa geçişleri, React state yapısı kullanılarak activePage değişkeni üzerinden kontrol edilir. Bu sayede kullanıcı herhangi bir sayfaya tıkladığında, uygulama yenilenmeden ilgili içerik ekranda gösterilir. Navbar içerisinde uygulamanın logosu ve ismi, farklı sayfalara yönlendiren menü bağlantıları ile kullanıcıların kolayca soru sorabilmesi için tasarlanan “Soru Sor” butonu bulunmaktadır. Aynı zamanda mobil uyumluluk göz önünde bulundurularak, küçük ekranlarda açılıp kapanabilen bir menü yapısı kullanılmıştır.

-Foter.js: Tüm sayfalarda sabit olarak yer alan alt bilgi alanıdır. Sayfa linkleri ve telif bilgileri burada bulunmaktadır.

-About.js: Projenin amacı, misyonu ve vizyonu hakkında bilgi verir.

-Faq.js: Sık sorulan soruları kategorilere ayırarak accordion yapısı ile kullanıcıya sunar.

-AskForm.js: kullanıcıların anne, bebek, çocuk ve baba kategorilerinde sorularını iletebildiği form alanını içerir. Bu component içinde form alanlarının kontrolü (zorunlu alanlar, boş bırakılmaması gereken kısımlar), sorunun gönderilmesi, başarı ve hata mesajlarının gösterilmesi yapılır. Ayrıca daha önce sorulmuş sorular liste halinde kullanıcıya sunulur ve kullanıcıya ait soruların silinmesi gibi temel işlemler de bu component üzerinden yönetilir.

LULLABEE Kategori Component’leri;
-Baby.js/Child.js/ Father.js / Mother.js: İçerikler, kullanıcıların ihtiyaçlarına daha hızlı ve doğru şekilde ulaşabilmesi amacıyla anne, baba, bebek ve çocuk olmak üzere farklı kullanıcı gruplarına göre ayrılmıştır. Her bir component, kendi hedef kitlesine özel olarak hazırlanmış bilgilendirme kartları ve bu kartlara bağlı modal yapılar içermektedir. Bu yapı sayesinde kullanıcılar, kendileriyle ilgili konulara daha kolay odaklanabilmekte ve aradıkları bilgilere sade bir arayüz üzerinden ulaşabilmektedir. Yapılan bu ayrım, hem bilgi karmaşasını azaltmakta hem de kullanıcı deneyimini daha anlaşılır ve erişilebilir hale getirmektedir.

*PROJENİN KISA ÇALIŞMA MANTIĞI*
Bu proje, React kullanılarak geliştirilen tek sayfalı (SPA – Single Page Application) bir web uygulamasıdır. Uygulamada sayfa yenilemesi olmadan, kullanıcı etkileşimlerine göre içerik değişimi sağlanmaktadır. 

Uygulamanın genel akışı, App component’i içinde tutulan activePage state’i üzerinden yönetilmektedir. Kullanıcı navbar üzerinden bir menüye tıkladığında, ilgili sayfa bilgisi activePage değişkenine aktarılır ve bu değere göre uygun component ekranda gösterilir. Böylece klasik sayfa geçişleri yerine dinamik içerik yönetimi sağlanır.

Kullanıcılar ana sayfada proje hakkında genel bir mesaj ile karşılanır. Navbar üzerinden Hakkında, Bebek, Çocuk, Anne, Baba, Sık Sorulanlar ve Soru Sor bölümlerine geçiş yapabilir. Her bölüm kendi component’i içerisinde, belirli bir kullanıcı kitlesine yönelik içerikler sunar.

“Soru Sor” bölümünde kullanıcılar bir form aracılığıyla soru gönderebilir. Form alanında zorunlu alan kontrolleri yapılır ve eksik bilgi girildiğinde kullanıcı uyarılır. Gönderilen sorular JSON Server üzerinden saklanır ve aynı component içinde “Son Sorulan Sorular” alanında listelenir. Kullanıcıya ait sorular için silme işlemi de yine bu yapı üzerinden gerçekleştirilir. Bu sayede projede temel CRUD (listeleme, ekleme, silme) mantığı uygulanmış olur.

Bilgilendirme sayfalarında (Bebek, Çocuk, Anne, Baba) içerikler kart (Card) yapısı ile sunulur. Kartlar üzerinden açılan modal pencereler sayesinde kullanıcılar ek bilgilere yönlendirilir. Bu yapı, hem sade bir tasarım hem de kullanıcıyı yormayan bir bilgi sunumu sağlamaktadır.

Genel olarak proje, kullanıcıların kolayca bilgiye ulaşabildiği, soru sorabildiği ve farklı ebeveyn profillerine göre ayrılmış içerikleri rahatça inceleyebildiği bir destek platformu olarak tasarlanmıştır.