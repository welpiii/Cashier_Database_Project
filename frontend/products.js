// Data produk dari Products.csv
const PRODUCTS = [
 {
  "id": 1,
  "name": "Add on Aren",
  "variant": "-",
  "category": "Add on",
  "price": 0,
  "desc": "Tambahan sirup gula aren murni, memberikan rasa manis karamel alami khas Indonesia"
 },
 {
  "id": 2,
  "name": "Add on Simple Syrup",
  "variant": "-",
  "category": "Add on",
  "price": 0,
  "desc": "Tambahan sirup gula sederhana (air dan gula) sebagai pemanis dasar untuk semua minuman"
 },
 {
  "id": 3,
  "name": "Air Mineral",
  "variant": "-",
  "category": "Other",
  "price": 5000,
  "desc": "Air minum murni dalam kemasan"
 },
 {
  "id": 4,
  "name": "Americano",
  "variant": "Hot Houseblend",
  "category": "Coffee",
  "price": 20000,
  "desc": "Minuman kopi hitam yang dibuat dengan menambahkan air panas ke shot espresso, menggunakan pilihan biji Houseblend (perpaduan robusta dan arabica)"
 },
 {
  "id": 5,
  "name": "Americano",
  "variant": "Ice Houesblend",
  "category": "Coffee",
  "price": 20000,
  "desc": "Minuman kopi hitam yang dibuat dengan menambahkan air dingin dan es batu ke shot espresso, menggunakan pilihan biji Houseblend (perpaduan robusta dan arabica)"
 },
 {
  "id": 6,
  "name": "Americano",
  "variant": "Hot Arabica",
  "category": "Coffee",
  "price": 20000,
  "desc": "Minuman kopi hitam yang dibuat dengan menambahkan air panas ke shot espresso, menggunakan pilihan biji Arabica 100%"
 },
 {
  "id": 7,
  "name": "Americano",
  "variant": "Ice Arabica",
  "category": "Coffee",
  "price": 20000,
  "desc": "Minuman kopi hitam yang dibuat dengan menambahkan air dingin dan es batu ke shot espresso, menggunakan pilihan biji Arabica 100%"
 },
 {
  "id": 8,
  "name": "Apple Pie Latte",
  "variant": "-",
  "category": "Coffee",
  "price": 24000,
  "desc": "Minuman latte dengan perpaduan espresso, susu, dan sirup rasa apel pie yang manis, memberikan sensasi seperti memakan pie apel dalam bentuk minuman"
 },
 {
  "id": 9,
  "name": "Apple Pie Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari latte dengan perpaduan espresso, susu, dan sirup rasa apel pie yang manis, memberikan sensasi seperti memakan pie apel dalam bentuk minuman"
 },
 {
  "id": 10,
  "name": "BLACK",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 20000,
  "desc": "Minuman kopi hitam murni dalam ukuran besar, diseduh dengan metode pour-over atau french press untuk mengekstrak rasa lengkap dari biji kopi blend yang seimbang"
 },
 {
  "id": 11,
  "name": "BLACK",
  "variant": "Houseblend",
  "category": "Menu Gedhe",
  "price": 20000,
  "desc": "Minuman kopi hitam murni dalam ukuran besar, diseduh dengan metode pour-over atau french press untuk mengekstrak rasa lengkap dari karakteristik biji Houseblend yang balanced dan nutty"
 },
 {
  "id": 12,
  "name": "BLACK",
  "variant": "Arabica",
  "category": "Menu Gedhe",
  "price": 20000,
  "desc": "Minuman kopi hitam murni dalam ukuran besar, diseduh dengan metode pour-over atau french press untuk mengekstrak rasa lengkap dari karakteristik biji Arabica yang acidic, fruity, dan kompleks"
 },
 {
  "id": 13,
  "name": "Banana Bread",
  "variant": "Chocolate",
  "category": "Snacks",
  "price": 12000,
  "desc": "Kue pisang lembut yang terbuat dari pisang asli, tepung, telur, dan mentega, dengan taburan cokelat chips"
 },
 {
  "id": 14,
  "name": "Banana Bread",
  "variant": "Original",
  "category": "Snacks",
  "price": 12000,
  "desc": "Kue pisang lembut yang terbuat dari pisang asli, tepung, telur, dan mentega, dengan rasa original"
 },
 {
  "id": 15,
  "name": "Basic Latte",
  "variant": "Hot Arabica",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman klasik dengan 1 shot espresso dari biji kopi Arabica, susu steamed, dan lapisan microfoam yang tipis"
 },
 {
  "id": 16,
  "name": "Basic Latte",
  "variant": "Ice Houseblend",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman klasik dengan 1 shot espresso dari biji kopi Houseblend, susu dingin, dan es batu"
 },
 {
  "id": 17,
  "name": "Basic Latte",
  "variant": "Hot Houseblend",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman klasik dengan 1 shot espresso dari biji kopi Houseblend, susu steamed, dan lapisan microfoam yang tipis"
 },
 {
  "id": 18,
  "name": "Basic Latte",
  "variant": "Ice Arabica",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman klasik dengan 1 shot espresso dari biji kopi Arabica, susu dingin, dan es batu"
 },
 {
  "id": 19,
  "name": "Berry Cake",
  "variant": "-",
  "category": "Other",
  "price": 24000,
  "desc": "Minuman manis asam segar terinspirasi dari kue lembut dengan lapisan krim dan campuran berry"
 },
 {
  "id": 20,
  "name": "Biru",
  "variant": "-",
  "category": "Coffee",
  "price": 24000,
  "desc": "Minuman menyegarkan berwarna biru cerah dengan perpaduan lemon dan sedikit soda, memberikan sensasi segar seperti langit musim panas"
 },
 {
  "id": 21,
  "name": "Biru (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar menyegarkan berwarna biru cerah dengan perpaduan lemon dan sedikit soda, memberikan sensasi segar seperti langit musim panas"
 },
 {
  "id": 22,
  "name": "Black Rice",
  "variant": "Ice",
  "category": "Other",
  "price": 23000,
  "desc": "Minuman manis gurih terinspirasi dari ketan hitam tradisional, disajikan dengan es yang memiliki tekstur lembut dan sedikit creamy"
 },
 {
  "id": 23,
  "name": "Black Rice",
  "variant": "Hot",
  "category": "Other",
  "price": 23000,
  "desc": "Minuman manis gurih terinspirasi dari ketan hitam tradisional, disajikan secara panas dengan tekstur lembut dan sedikit creamy"
 },
 {
  "id": 24,
  "name": "Burnt Sugar",
  "variant": "-",
  "category": "Snacks",
  "price": 12000,
  "desc": "Kue donat klasik dengan lapisan gula yang dibakar di atasnya (creme brulee style), memberikan tekstur renyah dan rasa manis pahit"
 },
 {
  "id": 25,
  "name": "Butterscotch",
  "variant": "-",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman perpaduan espresso dan susu dengan sentuhan manis lembut dari sirup butterscotch yang menghadirkan sensasi karamel hangat"
 },
 {
  "id": 26,
  "name": "Butterscotch Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari perpaduan espresso dan susu dengan sentuhan manis lembut dari sirup butterscotch yang menghadirkan sensasi karamel hangat"
 },
 {
  "id": 27,
  "name": "Candy Latte",
  "variant": "-",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman latte dengan sentuhan manis seperti permen, memadukan espresso dan susu dengan rasa permen nostalgia masa kecil"
 },
 {
  "id": 28,
  "name": "Candy Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari latte dengan sentuhan manis seperti permen, memadukan espresso dan susu dengan rasa permen nostalgia masa kecil"
 },
 {
  "id": 29,
  "name": "Cappuccino",
  "variant": "Hot Houseblend",
  "category": "Coffee",
  "price": 22000,
  "desc": "Minuman dengan komposisi 1:1:1 antara espresso dari biji kopi Houseblend, susu steamed, dan busa susu (foam) yang tebal di atasnya"
 },
 {
  "id": 30,
  "name": "Cappuccino",
  "variant": "Hot Arabica",
  "category": "Coffee",
  "price": 22000,
  "desc": "Minuman dengan komposisi 1:1:1 antara espresso dari biji kopi Arabica, susu steamed, dan busa susu (foam) yang tebal di atasnya"
 },
 {
  "id": 31,
  "name": "Cappuccino",
  "variant": "Ice Houseblend",
  "category": "Coffee",
  "price": 22000,
  "desc": "Minuman dengan komposisi 1:1:1 antara espresso dari biji kopi Housebland, susu dingin dengan es batu, dan busa susu (foam) yang tebal di atasnya"
 },
 {
  "id": 32,
  "name": "Cappuccino",
  "variant": "Ice Arabica",
  "category": "Coffee",
  "price": 22000,
  "desc": "Minuman dengan komposisi 1:1:1 antara espresso dari biji kopi Arabica, susu dingin dengan es batu, dan busa susu (foam) yang tebal di atasnya"
 },
 {
  "id": 33,
  "name": "Chamomile",
  "variant": "-",
  "category": "Tea",
  "price": 20000,
  "desc": "Minuman panas teh herbal dari bunga chamomile kering yang memberikan efek menenangkan dengan aroma lembut dan rasa ringan"
 },
 {
  "id": 34,
  "name": "Chocolate",
  "variant": "Hot",
  "category": "Other",
  "price": 25000,
  "desc": "Minuman cokelat klasik dengan campuran kakao berkualitas dan susu steamed yang creamy"
 },
 {
  "id": 35,
  "name": "Chocolate",
  "variant": "Ice",
  "category": "Other",
  "price": 25000,
  "desc": "Minuman cokelat klasik dengan campuran kakao berkualitas, susu dingin dan es batu yang creamy"
 },
 {
  "id": 36,
  "name": "Cold Brew",
  "variant": "-",
  "category": "Coffee",
  "price": 24000,
  "desc": "Kopi hasil seduhan dingin selama beberapa jam untuk rasa lebih halus, rendah asam, dan segar"
 },
 {
  "id": 37,
  "name": "Chocolate (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari cokelat klasik dengan campuran kakao berkualitas, susu dingin dan es batu yang creamy"
 },
 {
  "id": 38,
  "name": "Creamy Klepon",
  "variant": "-",
  "category": "Other",
  "price": 24000,
  "desc": "Minuman manis terinspirasi dari rasa klepon khas Indonesia, memadukan pandan, gula merah, dan susu lembut"
 },
 {
  "id": 39,
  "name": "Donat Polos",
  "variant": "-",
  "category": "Snacks",
  "price": 10000,
  "desc": "Kue donat klasik tanpa topping yang memberikan tekstur empuk dan ringan"
 },
 {
  "id": 40,
  "name": "Espresso Arabica",
  "variant": "On The Rock",
  "category": "Coffee",
  "price": 12000,
  "desc": "Espresso dengan 100% biji Arabica yang dituangkan di atas es batu di dalam gelas, menghasilkan ekstraksi kopi dengan cita rasa lebih halus dan aromatik"
 },
 {
  "id": 41,
  "name": "Espresso Arabica",
  "variant": "Basic Espresso",
  "category": "Coffee",
  "price": 12000,
  "desc": "Espresso dengan 100% biji Arabica yang menghasilkan ekstraksi kopi dengan cita rasa lebih halus dan aromatik"
 },
 {
  "id": 42,
  "name": "Espresso Houseblend",
  "variant": "On The Rock",
  "category": "Coffee",
  "price": 12000,
  "desc": "Espresso dengan pilihan biji Houseblend yang dituangkan di atas es batu di dalam gelas, menghasilkan ekstraksi kopi dengan cita rasa nutty dan aromatik"
 },
 {
  "id": 43,
  "name": "Espresso Houseblend",
  "variant": "Basic Espresso",
  "category": "Coffee",
  "price": 12000,
  "desc": "Espresso dengan pilihan biji Houseblend yang menghasilkan ekstraksi kopi dengan cita rasa nutty dan aromatik"
 },
 {
  "id": 44,
  "name": "Extra Shot",
  "variant": "Houseblend",
  "category": "Add on",
  "price": 6000,
  "desc": "Tambahan 1 shot espresso dari pilihan biji Houseblend untuk cita rasa kopi yang lebih kuat di minuman"
 },
 {
  "id": 45,
  "name": "Extra Shot",
  "variant": "Arabica",
  "category": "Add on",
  "price": 7000,
  "desc": "Tambahan 1 shot espresso dari pilihan biji 100% Arabica untuk cita rasa kopi yang lebih kuat di minuman"
 },
 {
  "id": 46,
  "name": "Forbidden Berry",
  "variant": "-",
  "category": "Other",
  "price": 24000,
  "desc": "Minuman manis segar dengan perpaduan rahasia antara susu dingin dan berbagai buah beri yang menghasilkan sensasi manis-asam yang intens"
 },
 {
  "id": 47,
  "name": "Friendly Coffee",
  "variant": "Hot double shot",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman kopi susu dengan perpaduan double shot espresso, susu steamed dan gula aren dengan cita rasa kopi yang lebih kuat"
 },
 {
  "id": 48,
  "name": "Friendly Coffee",
  "variant": "Ice double shot",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman kopi susu dengan perpaduan double shot espresso, susu dingin, es batu dan gula aren dengan cita rasa kopi yang lebih kuat"
 },
 {
  "id": 49,
  "name": "Friendly Coffee",
  "variant": "Hot",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman kopi susu dengan perpaduan single shot espresso, susu steamed dan gula aren yang cocok untuk semua penikmat kopi"
 },
 {
  "id": 50,
  "name": "Friendly Coffee",
  "variant": "Ice",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman kopi susu dengan perpaduan single shot espresso, susu dingin, es batu dan gula aren yang cocok untuk semua penikmat kopi"
 },
 {
  "id": 51,
  "name": "Friendly Coffee (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari kopi susu dengan perpaduan double shot espresso, susu dingin, es batu dan gula aren yang cocok untuk semua penikmat kopi"
 },
 {
  "id": 52,
  "name": "Green Apple",
  "variant": "-",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman dingin bersoda yang menyegarkan dengan rasa apel hijau asam-manis yang berasal dari sirup green apple"
 },
 {
  "id": 53,
  "name": "Green Thai Tea",
  "variant": "-",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman teh hijau ala Thailand yang dipadukan dengan susu dingin, es batu, dan susu kental manis yang menghadirkan rasa lembut dan sedikit rempah"
 },
 {
  "id": 54,
  "name": "Green Thai Tea (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar teh hijau ala Thailand yang dipadukan dengan susu dingin, es batu, dan susu kental manis yang menghadirkan rasa lembut dan sedikit rempah"
 },
 {
  "id": 55,
  "name": "Gula Gula",
  "variant": "-",
  "category": "Snacks",
  "price": 12000,
  "desc": "Kue donat klasik dengan topping gula putih yang memberikan tekstur lembut, empuk dan ringan"
 },
 {
  "id": 56,
  "name": "Happy Moca",
  "variant": "Hot",
  "category": "Coffee",
  "price": 30000,
  "desc": "Minuman campuran espresso, coklat bubuk, dan susu steamed yang memberi rasa creamy, manis dan sedikit rasa pahit"
 },
 {
  "id": 57,
  "name": "Happy Moca",
  "variant": "Ice",
  "category": "Coffee",
  "price": 30000,
  "desc": "Minuman campuran espresso, coklat bubuk, susu dingin dan es batu yang memberi rasa creamy, manis dan sedikit rasa pahit"
 },
 {
  "id": 58,
  "name": "Hazelnut Latte",
  "variant": "-",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman latte dari perpaduan lembut susu dingin, espresso, dan sirup hazelnut yang memberikan aroma kacang hazelnut yang manis"
 },
 {
  "id": 59,
  "name": "Hazelnut Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar latte dari perpaduan lembut susu dingin, espresso, dan sirup hazelnut yang memberikan aroma kacang hazelnut yang manis"
 },
 {
  "id": 60,
  "name": "Jasmine",
  "variant": "Ice",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman dingin teh herbal dari bunga jasmine kering yang memberikan aroma lembut dan rasa relaks"
 },
 {
  "id": 61,
  "name": "Jasmine",
  "variant": "Hot",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman panas teh herbal dari bunga jasmine kering yang memberikan aroma lembut dan rasa relaks"
 },
 {
  "id": 62,
  "name": "Jus Semangka",
  "variant": "-",
  "category": "Other",
  "price": 22000,
  "desc": "Minuman jus segar dari potongan semangka asli tanpa tambahan pemanis buatan yang dibuat dengan proses cold pressed"
 },
 {
  "id": 63,
  "name": "Lemon Tea",
  "variant": "Hot",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman panas teh hitam dengan perasan buah lemon yang menyegarkan dan sedikit asam"
 },
 {
  "id": 64,
  "name": "Lemon Tea",
  "variant": "Ice",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman dingin teh hitam dengan perasan buah lemon yang menyegarkan dan sedikit asam"
 },
 {
  "id": 65,
  "name": "Lemons",
  "variant": "-",
  "category": "Other",
  "price": 20000,
  "desc": "Minuman dingin soda lemon segar dengan rasa masam ringan dan aroma citrus yang kuat"
 },
 {
  "id": 66,
  "name": "Matcha Espresso",
  "variant": "-",
  "category": "Coffee",
  "price": 25000,
  "desc": "Minuman perpaduan antara matcha, espresso, susu dingin dan es batu yang memberi keseimbangan rasa teh hijau dan pahit yang unik"
 },
 {
  "id": 67,
  "name": "Matcha Latte",
  "variant": "Ice",
  "category": "Other",
  "price": 24000,
  "desc": "Minuman latte perpaduan matcha Jepang dengan susu dingin, dan es batu yang menghasilkan rasa earthy dan creamy"
 },
 {
  "id": 68,
  "name": "Matcha Latte",
  "variant": "Hot",
  "category": "Other",
  "price": 24000,
  "desc": "Minuman latte perpaduan matcha Jepang dengan susu steamed yang menghasilkan rasa earthy dan creamy"
 },
 {
  "id": 69,
  "name": "Matcha Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman latte ukuran besar dari perpaduan matcha Jepang dengan susu dingin, dan es batu yang menghasilkan rasa earthy dan creamy"
 },
 {
  "id": 70,
  "name": "Matchapresso",
  "variant": "-",
  "category": "Coffee",
  "price": 25000,
  "desc": "Minuman perpaduan antara matcha, espresso, susu dingin dan es batu yang memberi keseimbangan rasa teh hijau dan pahit yang unik"
 },
 {
  "id": 71,
  "name": "Matchapresso (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari perpaduan antara matcha, espresso, susu dingin dan es batu yang memberi keseimbangan rasa teh hijau dan pahit yang unik"
 },
 {
  "id": 72,
  "name": "Moody",
  "variant": "-",
  "category": "Tea",
  "price": 23000,
  "desc": "Minuman dingin dari perpaduan teh hitam, jus citrus, dan es batu yang memberikan efek segar dan ceria"
 },
 {
  "id": 73,
  "name": "Nostaltea",
  "variant": "-",
  "category": "Tea",
  "price": 15000,
  "desc": "Minuman dingin teh hitam yang dipadukan dengan gula aren yang membangkitkan kenangan masa lalu"
 },
 {
  "id": 74,
  "name": "Not Tiramisu Latte",
  "variant": "-",
  "category": "Coffee",
  "price": 24000,
  "desc": "Minuman latte perpaduan espresso, susu dingin, es batu dan sirup tiramisu tanpa alkohol yang menghadirkan kesan kue dessert tiramisu"
 },
 {
  "id": 75,
  "name": "Not Tiramisu Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman latte ukuran besar dari perpaduan espresso, susu dingin, es batu dan sirup tiramisu tanpa alkohol yang menghadirkan kesan kue dessert tiramisu"
 },
 {
  "id": 76,
  "name": "Nutella Meses",
  "variant": "-",
  "category": "Snacks",
  "price": 12000,
  "desc": "Minuman cokelat dengan campuran Nutella dan taburan meses yang menciptakan rasa manis khas."
 },
 {
  "id": 77,
  "name": "Red Apple",
  "variant": "-",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman dingin bersoda yang menyegarkan dengan rasa apel merah asam-manis yang berasal dari sirup red apple"
 },
 {
  "id": 78,
  "name": "Red Liquid",
  "variant": "-",
  "category": "Other",
  "price": 23000,
  "desc": "Minuman dingin perpaduan sirup strawbery dan delima, susu dingin, es batu dengan rasa asam segar"
 },
 {
  "id": 79,
  "name": "Shakencano",
  "variant": "-",
  "category": "Coffee",
  "price": 21000,
  "desc": "Minuman dingin perpaduan espresso dan gula aren yang dikocok dengan es batu, menghasilkan kopi dingin berbuih dengan rasa pahit, manis dan segar"
 },
 {
  "id": 80,
  "name": "Sitrus Cafe",
  "variant": "-",
  "category": "Coffee",
  "price": 24000,
  "desc": "Minuman dingin unik perpaduan antara espresso dan jus citrus, memberikan keseimbangan rasa segar asam dan pahit"
 },
 {
  "id": 81,
  "name": "Soft Tea",
  "variant": "-",
  "category": "Tea",
  "price": 18000,
  "desc": "Minuman dingin teh manis ringan dengan aroma lembut yang menyegarkan"
 },
 {
  "id": 82,
  "name": "Summer",
  "variant": "-",
  "category": "Tea",
  "price": 23000,
  "desc": "Minuman dingin bersoda dengan perpaduan sirup buah tropis segar yang menghadirkan rasa manis dan sedikit asam"
 },
 {
  "id": 83,
  "name": "Sunset",
  "variant": "-",
  "category": "Other",
  "price": 23000,
  "desc": "Minuman dingin dari perpaduan teh hitam, sirup strawberry, jus citrus, dan es batu yang menyegarkan"
 },
 {
  "id": 84,
  "name": "Susu Oat",
  "variant": "-",
  "category": "Add on",
  "price": 10000,
  "desc": "Tambahan susu alternatif berbahan dasar oat dengan rasa lembut dan sedikit gurih"
 },
 {
  "id": 85,
  "name": "Thai Tea",
  "variant": "-",
  "category": "Tea",
  "price": 21000,
  "desc": "Minuman teh hitam ala Thailand yang dipadukan dengan susu dingin, es batu, dan susu kental manis yang menghadirkan rasa lembut dan sedikit rempah"
 },
 {
  "id": 86,
  "name": "Thai Tea (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar dari teh hitam ala Thailand yang dipadukan dengan susu dingin, es batu, dan susu kental manis yang menghadirkan rasa lembut dan sedikit rempah"
 },
 {
  "id": 87,
  "name": "Upgrade Beans (Arabica)",
  "variant": "-",
  "category": "Add on",
  "price": 4000,
  "desc": "Tambahan pilihan untuk mengganti biji kopi Houseblend menjadi 100% Arabika yang lebih halus, sedikit asam dan aromatik"
 },
 {
  "id": 88,
  "name": "Vanilla Latte",
  "variant": "-",
  "category": "Coffee",
  "price": 23000,
  "desc": "Minuman latte dari perpaduan lembut susu dingin, espresso, dan sirup vanilla yang memberikan aroma manis"
 },
 {
  "id": 89,
  "name": "Vanilla Latte (Gedhe)",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman ukuran besar latte dari perpaduan lembut susu dingin, espresso, dan sirup vanilla yang memberikan aroma manis"
 },
 {
  "id": 90,
  "name": "WHITE",
  "variant": "-",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman dingin kopi susu ringan dengan perpaduan espresso lembut dan susu dingin creamy khas signature kafe"
 },
 {
  "id": 91,
  "name": "WHITE",
  "variant": "Houseblend",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman dingin kopi susu ringan dengan perpaduan espresso dari biji kopi Housblend yang nutty dan susu dingin creamy khas signature kafe"
 },
 {
  "id": 92,
  "name": "WHITE",
  "variant": "Arabica",
  "category": "Menu Gedhe",
  "price": 30000,
  "desc": "Minuman dingin kopi susu ringan dengan perpaduan espresso dari biji kopi 100% Arabica yang aromatik dan susu dingin creamy khas signature kafe"
 },
 {
  "id": 93,
  "name": "Croffle",
  "variant": "-",
  "category": "Snacks",
  "price": 28000,
  "desc": "Kue croissant dipanggang di waffle iron, renyah di luar, lembut di dalam"
 },
 {
  "id": 94,
  "name": "Creamy Chocolate Cake",
  "variant": "-",
  "category": "Other",
  "price": 30000,
  "desc": "Kue cokelat lembut bertekstur krim (mousse-style) dengan lapisan ganache yang manis dan lembut"
 },
 {
  "id": 95,
  "name": "Waffle",
  "variant": "-",
  "category": "Snacks",
  "price": 25000,
  "desc": "Kue waffle panas, tekstur renyah di luar dan empuk di dalam, dapat diberi topping gula putih ataupun susu kental manis coklat"
 },
 {
  "id": 96,
  "name": "Pisang Coklat",
  "variant": "-",
  "category": "Snacks",
  "price": 22000,
  "desc": "Kue pisang yang dilapisi kulit renyah yang goreng dengan isi topping cokelat yang mirip dengan pisang karamel (1 porsi isi 2)"
 }
];
