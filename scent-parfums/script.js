/* Cada grupo contiene exclusivamente nombres y tamaños transcritos de los catálogos adjuntos.
Formato: nombre|ml; el tamaño predeterminado se indica en el grupo. */
const rows=[];
function add(category,gender,brand,defaultMl,items){
items.split(';').map(s=>s.trim()).filter(Boolean).forEach(entry=>{
const parts=entry.split('|');
rows.push({id:rows.length,category,gender,brand,name:parts[0].trim(),ml:Number(parts[1]||defaultMl)});
});
}
const A='Árabes',D='Diseñador',N='Nicho',M='Masculinas',F='Femeninas',K='Kids';
add(A,M,'Afnan',100,"9AM DIVE;9PM;9PM ELIXIR PARFUM;9PM NIGHT OUT;9PM REBEL;HISTORIC OLMEDA;RARE CARBON;SUPREMACY COLLECTOR'S EDITION;SUPREMACY NOT ONLY INTENSE;TURATHI BLUE|90;TURATHI BROWN|90;TURATHI ELECTRIC|90");
add(A,M,'Al Haramain',100,"AMBER OUD AQUA DUBAI;AMBER OUD BLACK|60;AMBER OUD CARBON EDITION;AMBER OUD DUBAI NIGHT;AMBER OUD EXCLUSIF EMERALD|60;AMBER OUD EXCLUSIF PARFUM CLASSIC|60;AMBER OUD GOLD EDITION|120;AMBER OUD GOLD EDITION|200;AMBER OUD PRIVATE EDITION|120;AMBER OUD ROUGE|120;AMBER OUD TOBACCO|60;DETOUR ECO;DETOUR NOIR;DETOUR NOIR EXCLUSIF;DETOUR NOIR INTENSE;L'AVENTURE");
add(A,M,'Al Wataniah',100,"AL LAYL;ATTAR AL WESAL;BAREEQ AL DHAHAB;KENZ AL MALIK;OUD MYSTERY INTENSE;ROSE MYSTERY INTENSE;SPECIAL OUD;SULTAN AL LAIL;WATANI NOIR");
add(A,M,'Anfar',100,"ROYAL IMPERIAL");
add(A,M,'Armaf',100,"CHECKMATE KING;CLUB DE NUIT BLING|75;CLUB DE NUIT ICONIC|105;CLUB DE NUIT INTENSE|105;CLUB DE NUIT LIONHEART MAN;CLUB DE NUIT MILESTONE|105;CLUB DE NUIT PRECIEUX I|55;CLUB DE NUIT SILLAGE|105;CLUB DE NUIT URBAN MAN ELIXIR|105;DUBAI NIGHTS MIDNIGHT;DUNESCAPE DUBAI EXTRAIT;ETER ARABIAN SKY;ETER DESERT BREEZE;ETER DESERT NIGHT;ETER MAGICAL OUD;ODYSSEY AOUD;ODYSSEY AQUA;ODYSSEY ARTISTO;ODYSSEY BAHAMAS;ODYSSEY DUBAI CHOCOLAT;ODYSSEY GO MANGO;ODYSSEY HOMME FOR MEN;ODYSSEY HOMME WHITE;ODYSSEY LIMONI;ODYSSEY MANDARIN SKY;ODYSSEY MANDARIN SKY ELIXIR;ODYSSEY MANDARIN SKY VINTAGE;ODYSSEY MEGA LE;ODYSSEY REVOLUTION;ODYSSEY SODA POP;ODYSSEY SPECTRA;ODYSSEY TYRANT;ODYSSEY WILD ONE;TAG HIM;TAG HIM UOMO ROSSO");
add(A,M,'Bharara',100,"CHOCOLATE;DOUBLE BLEU;KING EDP;KING EDP|150;KING GOLD;NICHE PARFUM;KING PARFUM;KING SOLEIL;MAST PERFUME ROME POUR HOMME;VIKING BEIRUT;VIKING DUBAI");
add(A,M,'Dumont',100,"NITRO GREEN;NITRO INTENSE;NITRO RED;NITRO WHITE");
add(A,M,'Emper',100,"BLUE STALLION;MANDORA;PHANTOM MY HERO;STALLION 53;UOMO INTENSE");
add(A,M,'Fragrance World',100,"BUBBLY;EAU DE SPICE EXTREME MARK & VICTOR;HARMONY CODE ABSOLUTE;HAYAATI BEAU;IMPERIUM;IMPERIUM ABSOLU;IMPERIUM INTENSE;JUST ASWAD;JUST AZRAQ;LA UNO MILLION ELIXIR;LA UNO MILLION ROYAL;MIDORI;SEDLEY");
add(A,M,'French Avenue',100,"AETHER EXTRAIT;ATLANTIS EXTRAIT;AZZURE AOUD;ESSENCE DE BLANC;GENESIS AQUARIUS|90;GENESIS CAPRICORN|90;GENESIS GEMINI|90;GENESIS PISCES|90;GENESIS SCORPIO|90;GENESIS TAURUS|90;GENESIS VIRGO|90;LIQUID BRUN;PINNACE NOIR;PINNACE ORYN;SPECTRE GHOST|80;SPECTRE WRAITH|80");
add(A,M,'Khadlaj',100,"ISLAND;ISLAND DREAMS");
add(A,M,"L'Affair",100,"SUMMER SHOCKWAVE");
add(A,M,'Lattafa',100,"ADEEB|80;AJAYEB DUBAI;AJWAA|90;AL NASHAMA CAPRICE;AL NOBLE AMEER;AL NOBLE SAFEER;AL NOBLE WAZEER;AL QIAM GOLD;AMEER AL OUDH INTENSE;ANSAAM SILVER;ART OF NATURE I;ART OF NATURE II;ART OF UNIVERSE;ASAD;ASAD BOURBON;ASAD ELIXIR;ASAD ZANZIBAR;ASDAAF AMEER AL ARAB IMPERIUM;ATLAS|55;ATLAS CANYON|55;ATLAS GLACIAL VALLEY|55;BADE'E AL OUD AMETHYST;BADE'E AL OUD FOR GLORY;BADE'E AL OUD HONOR & GLORY;BADE'E AL OUD SUBLIME;CONFIDENTIAL PLATINUM;CONFIDENTIAL PRIVATE GOLD;EMEER;FAKHAR BLACK;FAKHAR EXTRAIT GOLD;FAKHAR PLATIN;HABIK;HAYAATI AL MALEKY;HAYAATI;HAYAATI GOLD ELIXIR;HIS CONFESSION;ISHQ AL SHUYUKH GOLD;ISHQ AL SHUYUKH SILVER;KHAMRAH DUKHAN;KHAMRAH;KHAMRAH QAHWA;KHAMRAH WAHA;KHANJAR|85;LAIL MALEKI;LIAM BLUE SHINE;LIAM GREY;MAAHIR BLACK;MAAHIR GOLD;MAAHIR LEGACY;MASHRABYA;MUSAMAM BLACK INTENSE;NAJDIA INTENSE;NEBRAS;NICHE EMARATI AL DANA;OPULENT OUD;PRIDE PISA;QAA'ED;QAED AL FURSAN|90;QAED AL FURSAN UNLIMITED|90;QAED AL FURSAN UNTAMED|90;QIMMAH FOR MEN;RAMZ SILVER;SHAHEEN GOLD;SHAHEEN SILVER;TERIAQ INTENSE;THE KINGDOM MASCULINO;VINTAGE RADIO;WAJOOD");
add(A,M,'Maison Alhambra',100,"ALPINE HOMME SPORT;B.A.D HOMME;DARK DOOR INTENSE;DARK DOOR SPORT;FLAMING ELIXIR|80;FORTNIGHT;GALACTIC MEN ELIXIR;GALACTIC MEN INTENSE;GLACIER BOLD;GLACIER LE NOIR;GLACIER POUR HOMME;JEAN LOWE IMMORTAL;JEAN LOWE NOUVEAU;JEAN LOWE NOIR;JORGE DI PROFUMO AQUA;JORGE DI PROFUMO DEEP BLUE;KINGSMAN;KISMET FOR MEN;OPULENCE LEATHER;PACIFIC BLUE|80;PHILOS PURA;PHILOS ROSSO;SALVO EDP;SALVO ELIXIR|60;SCEPTRE AMAZONITE;SCEPTRE MALACHITE;SCEPTRE OCEANA;SO CANDID POUR HOMME;TERRA|50;THE MYTH;TORO POUR HOMME;VICTORIOSO;VICTORIOSO NERO;YEAH! MAN EDP;YEAH! PARFUM EDP;YOUR TOUCH AMBER;YOUR TOUCH FOR MEN;YOUR TOUCH INTENSE;YOUR TOUCH LEATHER");
add(A,M,'Nautica',100,"VOYAGE");
add(A,M,'Orientica',80,"AMBER ROUGE;ROYAL AMBER");
add(A,M,'Paris Corner',100,"VOUX ELEGANTE;VOUX TURQUOISE;VOUX ZINGY");
add(A,M,'Pendora Scents',100,"SAVIOUR;VERACIOUS BLUE FOR HIM");
add(A,M,'Rasasi',100,"HAWAS BLACK;HAWAS ELIXIR;HAWAS FIRE;HAWAS FOR HIM;HAWAS FOR HIM ICE;HAWAS FOR HIM KOBRA;HAWAS FOR HIM MALIBU;HAWAS FOR HIM TROPICAL;HAWAS VERDE;SHUHRAH|90");
add(A,M,'Rave',100,"NOW MEN");
add(A,M,'Rayhaan',100,"AQUATICA;AZUL;ELIXIR;ITALIA;JUNGLE VIBE;LION;PACIFIC ALOHA;PACIFIC AURA;TROPICAL VIBES;VALHALLA;WOLF");
add(A,M,'Riiffs',100,"FREEZE;FREEZE IN FLAMES;MOMENTO");
add(A,M,'Zimaya',100,"AMBER IS GREAT;OUD IS GREAT");
add(A,F,'Afnan',100,"9AM BLANCO;9AM POUR FEMME;9PM POUR FEMME;HISTORIC DORIA;RARE TIFFANY");
add(A,F,'Al Haramain',100,"AMBER OUD ULTRA VIOLET|120;L'AVENTURE FEMME;L'AVENTURE GOLD");
add(A,F,'Al Wataniah',100,"AMEERATI;DURRAT AL AROOS|85;GHALA;SABAH AL WARD;SHAGAF AL WARD;THAHAANI;WATANI PURPLE");
add(A,F,'Armaf',100,"CLUB DE NUIT IMPERIALE|105;CLUB DE NUIT INTENSE FEMENINO|105;CLUB DE NUIT MALEKA|105;CLUB DE NUIT OUD PARFUM|105;CLUB DE NUIT PRECIEUX IV|55;CLUB DE NUIT UNTOLD|105;CLUB DE NUIT WOMAN|105;ETER DESERT ROSE;ISLAND BLISS;MISS ARMAF ATTITUDE;MISS ARMAF CATWALK;ODYSSEY CANDEE;ODYSSEY EAU DE MONTAGNE;ODYSSEY MARSHMALLOW;YUM YUM");
add(A,F,'Bharara',100,"ROSE;NICHE FEMME");
add(A,F,'Emper',100,"DONNA INTENSE");
add(A,F,'Fragrance World',100,"IS EDP|75;IS INTENSE|75;IS L'AMOUR|75;VERSUS DIAMOND BLEU");
add(A,F,'French Avenue',100,"AVE SWEET PARADISE;COCOA MORADO;GENESIS ARIES|90;GENESIS CANCER|90;GENESIS LEO|90;GENESIS LIBRA|90;GENESIS SAGITTARIUS|90;MERINGUE;PINNACE;TROPICAL KISS|80;VULCAN FEU");
add(A,F,'Lattafa',100,"AFEEF;AJWAD|60;AJWAD PINK TO PINK|60;ANA ABIYEDH|60;ANA ABIYEDH ROUGE|60;ANGHAM;ANGHAM SECOND SONG;ANSAAM GOLD;ASDAAF AMEERAT AL ARAB;ASDAAF AMEERAT AL ARAB PRIVE ROSE;ASDAAF RANEEN|80;ATHEERI;BADE'E AL OUD NOBLE BLUSH;ECLAIRE;ECLAIRE BANOFFI;EMAAN;FAKHAR ROSE;HABIK PINK;HAYA;HAYAATI FLORENCE;HER CONFESSION;MAYAR;MAYAR CHERRY;MAYAR NATURAL INTENSE;MUSAMAM;MUSAMAM WHITE INTENSE;NEBRAS ELIXIR;OPULENT DUBAI;QIMMAH WOMAN;RAGHBA;RAMZ GOLD;SAKEENA;SEHR MAGIC OF;TERIAQ;THE KINGDOM FEMENINO;VICTORIA;YARA CANDY;YARA ELIXIR;YARA MOI;YARA ROSA;YARA TOUS");
add(A,F,'Maison Alhambra',100,"ALIVE NOW;B.A.D FEMME;BAROQUE ROUGE 540;BAROQUE ROUGE EXTREME;COMO MOISELLE;CORAL BLUSH|80;DELILAH;GLACIER BELLA;LA VITA;LA VIVACITE;LIBRE LEONIE;LOVE SPARK|80;PHILOS OPUS NOIR;REYNA;ROSE SEDUCTION VIP FEMME;SENSUAL VANILLA|80;SO CANDID POUR FEMME|80;PINK VELVET|80;YOUR TOUCH FOR WOMEN");
add(A,F,'Paris Corner',100,"CREAMY BISCUIT;KHAIR CONFECTION;KHAIR FELICITY;KHAIR FUSION;KHAIR PISTACHIO;MANGO PUNCH;MARSHMALLOW BLUSH;PEAR POTION;TASKEEN;TASKEEN CARAMEL CASCADE;TASKEEN LACTEA DIVINA");
add(A,F,'Pendora Scents',100,"MIDNIGHT IN PARIS");
add(A,F,'Rasasi',100,"HAWAS DIVA;HAWAS FOR HER");
add(A,F,'Rave',100,"NOW WOMEN");
add(A,F,'Rayhaan',100,"DIVINE");
add(A,F,'Zimaya',100,"FATIMA PINK;FATIMA VELVET LOVE;TIRAMISU CARAMEL;TIRAMISU COCO");
add(A,K,'Grandeur',50,"TUBBEES BUBBLE GUM;TUBBEES CHOCOLATE FUDGE;TUBBEES COOKIES & CREAM;TUBBEES CANDY POP;TUBBEES CHERRY LUXE;TUBBEES PINK SUGAR;TUBBEES STRAWBERRY CHEESECAKE;TUBBEES UNICORN VANILLA");
add(D,M,'Antonio Banderas',100,"Black Seduction For Men EDT;Blue Seduction For Men EDT;Diavolo EDT;King Of Seduction EDT;King Of Seduction Absolute EDT;Power Of Seduction EDT;Power Of Seduction Intense Ice EDT;The Icon Men EDT;The Icon Men EDP;The Icon Men Elixir EDP;The Icon Men Supreme EDP;The Secret EDT;The Secret Absolu EDP;The Golden Secret EDT");
add(D,M,'Armani',100,"Acqua Di Gio EDT;Acqua Di Gio EDP|125;Acqua Di Gio Parfum;Acqua Di Gio Profondo EDP;Acqua Di Gio Absolu EDP|125;Code EDT|125;Code EDP|125;Code Parfum|125;Stronger With You EDT;Emporio Stronger With You Intensely;Emporio Stronger With You Absolutely;Emporio Stronger With You Amber;Emporio Stronger With You Powerfully");
add(D,M,'Azzaro',100,"Pour Homme EDT;Sport EDT;Chrome EDT;Wanted EDT;Wanted EDP;Wanted by Night EDP;Forever Wanted Elixir;The Most Wanted Intense EDP;The Most Wanted Parfum");
add(D,M,'Bentley',100,"For Men Intense EDP;For Men Black Edition EDP");
add(D,M,'Burberry',100,"Hero EDT;Hero EDP;London For Men EDT;Weekend For Men EDT");
add(D,M,'Bulgari',100,"Aqva Pour Homme EDT;Man in Black EDP");
add(D,M,'Calvin Klein',100,"Be EDT;Defy EDT;Defy Parfum;Escape For Men EDT;Eternity For Men EDT;Eternity For Men EDP;Everyone EDT;IN2U For Him EDT;Obsession For Men EDT|125;One EDT;One Essence Parfum Intense;One Shock for Him EDT");
add(D,M,'Carolina Herrera',100,"Men EDT;Herrera For Men EDT;212 Men EDT;212 Sexy Men EDT;212 Vip Men EDT;212 Vip Black EDP;212 Vip Black Elixir;212 Heroes For Men EDT|90;Young Collector Edition Men EDT|90;Bad Boy EDT;Bad Boy Le Parfum EDP;Bad Boy Cobalt EDP;Bad Boy Cobalt Elixir EDP");
add(D,M,'Chanel',100,"Allure Homme Sport EDT;Bleu de Chanel EDT;Bleu de Chanel EDP;Bleu de Chanel Parfum");
add(D,M,'Creed',100,"Aventus EDP;Absolu Aventus|75;Green Irish Tweed EDP;Silver Mountain Water EDP");
add(D,M,'Davidoff',125,"Cool Water Men EDT;Zino EDT");
add(D,M,'Dior',100,"Fahrenheit EDT;Homme EDT;Homme Sport EDT|75;Homme Intense EDP;Homme Parfum|75;Homme Cologne;Sauvage EDT;Sauvage EDP;Sauvage Parfum;Sauvage Elixir");
add(D,M,'Dolce & Gabbana',100,"Pour Homme EDT|125;Pour Homme Intenso EDP|125;Light Blue Pour Homme EDT;Light Blue Summer Vibes EDT|125;Capri in Love Pour Homme EDP;K EDT;K EDP;The One For Men EDT;One For Men Intense EDP");
add(D,M,'Ferrari',125,"Scuderia Ferrari Black EDT;Scuderia Ferrari Red EDT");
add(D,M,'Givenchy',100,"Gentleman EDT;Gentleman EDT Intense;Gentleman EDP;Gentleman EDP Reserve Privee;Gentleman Society EDP;Insense Ultramarine EDT;Pi EDT");
add(D,M,'Halloween',125,"Man EDT;Man X EDT;Man Shot EDT;Man Rock On EDT;Man Hero EDT;Man Mystery EDP");
add(D,M,'Hermes',100,"Terre D'Hermes EDT");
add(D,M,'Hugo Boss',100,"Man EDT|125;Jeans EDT|125;Bottled EDT;Bottled EDP;Bottled Parfum;Bottled Elixir Parfum;Bottled Infinite EDP;Bottled Night EDT;The Scent EDT");
add(D,M,'Issey Miyake',125,"L'Eau D'Issey Pour Homme EDT;L'Eau D'Issey Pour Homme Intense EDT");
add(D,M,'Jaguar',100,"Classic Chromite EDT;For Men EDT");
add(D,M,'Jean Paul Gaultier',125,"Le Beau EDT;Le Beau Le Parfum EDP;Le Beau Paradise Garden EDP;Le Male EDT;Le Male Le Parfum;Le Male Elixir Parfum;Elixir Absolu;Scandal Pour Homme EDT|100;Scandal Pour Homme Le Parfum EDP|100;Scandal Absolu Parfum|100");
add(D,M,'Jo Milano',100,"Game Of Spades Diamond Parfum|90;Game Of Spades Double Bonus Parfum;Game Of Spades Emerald Parfum|90;Game Of Spades Full House Parfum;Game Of Spades Royale Parfum;Game Of Spades Wildcard Parfum");
add(D,M,'Kenzo',100,"Homme EDP|110;Homme Intense EDT|110;L'Eau Pour Homme EDT");
add(D,M,'Lacoste',100,"Booster EDT|125;L.12.12 Blanc EDT;L'Homme EDT;Match Point EDT");
add(D,M,'Loewe',100,"001 Man EDP;7 Man EDT;7 Man Elixir EDP;Solo Man EDT;Solo Man Elixir;Solo Man Cedro EDT");
add(D,M,'Lorenzo Pazzaglia',50,"Adam & Eve's Dress Extrait de Parfum;Black Sea Extrait de Parfum;Summer Hammer Extrait de Parfum;Van Py Rhum Extrait de Parfum");
add(D,M,'Maison Francis Kurkdjian',70,"Baccarat Rouge 540 EDP;Baccarat 1.096 Rouge 540 EDP|200");
add(D,M,'Mancera',120,"Cedrat Boise EDP;Instant Crush EDP;Men's Red Tobacco EDP");
add(D,M,'Mercedes Benz',100,"Club Black EDT;Man EDT;Man Private EDP");
add(D,M,'Montale',100,"Aoud Safran EDP;Arabians Tonka EDP;Black Aoud EDP;Intense Café EDP;Oud Tobacco EDP;White Aoud EDP");
add(D,M,'Montblanc',100,"Emblem EDT;Explorer EDP;Explorer Platinum EDP;Individuel EDT|75;Legend EDT;Legend EDP;Legend Spirit EDT;Starwalker EDT|75");
add(D,M,'Moschino',100,"Toy Boy EDP;Toy 2 Pearl EDP");
add(D,M,'Mugler',100,"A*Men Rubber Flask EDT;A*Men Fantasm EDP");
add(D,M,'Narciso Rodriguez',100,"For Him Bleu Noir EDT;For Him Bleu Noir EDP");
add(D,M,'Nishane',100,"Ani Extrait de Parfum;Hacivat Extrait de Parfum");
add(D,M,'Paco Rabanne',100,"Black XS For Men EDT;Pure XS For Men EDT;Invictus EDT;Invictus Parfum;Invictus Platinum EDP;Invictus Legend EDP;Invictus Victory EDP Extreme;Invictus Victory Elixir Parfum Intense;One Million EDT;One Million Parfum EDP;One Million Elixir Parfum;One Million Prive EDP;One Million Royal EDP;Phantom EDT;Phantom Intense EDP;Phantom Parfum;Pour Homme EDT");
add(D,M,'Parfum De Marly',125,"Layton EDP;Pegasus EDP;Percival EDP;Perseus EDP;Sedley EDP");
add(D,M,'Prada',100,"L'Homme EDT;Luna Rossa EDT;Luna Rossa Carbon EDT");
add(D,M,'Ralph Lauren',125,"Polo Blue EDT;Polo Blue EDP;Polo Black EDT;Polo Red EDT;Polo Sport EDT;Ralph's Club EDP|100;Ralph's Club New York EDP|110");
add(D,M,'Tom Ford',100,"Ombre Leather EDP");
add(D,M,'Tommy Hilfiger',100,"Tommy EDT;Impact EDT;Now EDT");
add(D,M,'Valentino',100,"Uomo EDT;Uomo Born in Roma EDT;Uomo Born in Roma Intense EDP;Uomo Born in Roma Coral Fantasy EDT;Uomo Born in Roma Extradose Parfum");
add(D,M,'Versace',100,"Blue Jeans EDT|75;Pour Homme EDT;Pour Homme Dylan Blue EDT;Man Eau Fraiche EDT;Eros EDT;Eros EDP;Eros Parfum;Eros Flame EDP;Eros Energy EDP");
add(D,M,'Viktor & Rolf',90,"Spicebomb EDT;Spicebomb Extreme EDP;Spicebomb Infrared EDP");
add(D,M,'Xerjoff',100,"Erba Pura EDP;Naxos 1861 EDP;Alexandria ll Parfum");
add(D,M,'Yves Saint Laurent',100,"La Nuit de L'Homme EDT;Y EDT;Y EDP;Y Le Parfum;Myslf EDP");
add(D,F,'Antonio Banderas',80,"Her Secret Desire EDT;Her Secret Temptation EDT;Her Secret Absolu EDP;Her Golden Secret EDT;Icon Splendid EDP|100;The Icon Woman EDP|100");
add(D,F,'Armani',100,"Acqua Di Gioia EDP;Code Women EDP|75;Because It's You EDP;Emporio In Love With You EDP;My Way EDP|90;My Way Le Parfum|90;Si EDP;Si Intense EDP;Si Passione EDP");
add(D,F,'Azzaro',80,"Wanted Girl EDP");
add(D,F,'Burberry',100,"Her EDP;Goddess EDP;Goddess Intense EDP;Touch For Women EDP;Weekend For Women EDP");
add(D,F,'Bulgari',100,"Omnia Crystalline EDT;Omnia Crystalline EDP;Omnia Coral EDT");
add(D,F,'Calvin Klein',100,"Beauty EDP;Escape For Women EDP;Eternity For Women EDP;Eternity Moment For Women EDP;Euphoria EDP;My Euphoria EDP;IN2U for Her EDT;Obsession For Women EDP;One Gold EDT;One Shock for Her EDT");
add(D,F,'Carolina Herrera',100,"Women EDT;Tradicional EDP;212 NYC EDT;212 Sexy Women EDP;212 Vip Rose EDP|80;212 Vip Rose I Love NY EDP|80;212 Vip Gold EDP|80;212 Heroes For Women EDP|80;212 Heroes Forever Young Collector Edition Women EDP|80;Good Girl EDP|80;Good Girl Supreme EDP|80;Good Girl Blush EDP|80;Good Girl Dazzling Garden Collector EDP|80;Very Good Girl EDP|80;Birds Of Paradise For Her EDP;La Bomba EDP|80;Pasion EDP");
add(D,F,'Chanel',100,"Chance Eau Tendre EDT;Chance Eau Tendre EDP;Chance Eau Fraiche EDT;Coco Mademoiselle EDP;Coco Mademoiselle Intense EDP;Coco Noir EDP;N5 EDP");
add(D,F,'Davidoff',100,"Cool Water Woman EDT");
add(D,F,'Dior',100,"J'Adore EDT;J'Adore EDP;J'Adore Parfum D'Eau EDP;Miss Dior EDT;Miss Dior EDP;Miss Dior Blooming Bouquet EDT;Hypnotic Poison EDP;Hypnotic Poison Red EDT;Poison Verde EDT");
add(D,F,'Dolce & Gabbana',100,"Pour Femme EDT;Devotion EDP;Devotion EDP Intense;Dolce EDP|75;Light Blue For Women EDT;Light Blue Intense For Women EDP;The One For Her EDP|75;The One Gold For Her EDP|75;The Only One EDP");
add(D,F,'Givenchy',100,"Amarige EDT;Ange Ou Demon EDP;L'Interdit EDT|80;L'Interdit EDP|80;L'Interdit EDP Rouge|80;Irresistible Fraiche EDT|80;Very Irresistible EDT|75");
add(D,F,'Gucci',100,"Bloom EDP;Flora Gorgeous Gardenia EDP");
add(D,F,'Halloween',100,"Halloween EDT;Blossom EDT;Blue Drop EDT;Kiss EDT;Kiss Sexy EDT;Magic EDT;My Wish EDP;Shot EDT");
add(D,F,'Hugo Boss',80,"Alive EDP");
add(D,F,'Issey Miyake',100,"L'Eau D'Issey For Woman EDT");
add(D,F,'Jean Paul Gaultier',100,"Classique EDT;Divine EDP;La Belle EDP;La Belle Le Parfum EDP;La Belle Paradise Garden EDP;Scandal Femenino EDP|80;Scandal Le Parfum EDP Intense|80;Scandal By Night EDP|80;So Scandal! EDP|80");
add(D,F,'Jimmy Choo',100,"Jimmy Choo EDP;I Want Choo EDP;Illicit EDP");
add(D,F,'Jo Milano',100,"Game Of Spades Bonus Parfum");
add(D,F,'Kenzo',100,"Amour EDP;Flower EDP;Jungla L'Elephant EDP;L'Eau For Her EDT;Parfum D'Ete EDP|75");
add(D,F,'Lacoste',90,"L.12.12 Pour Elle Sparkling EDT");
add(D,F,'Lancome',100,"Idole EDP;Idole Now EDP;La Nuit Tresor EDP;La Nuit Tresor Intense EDP;La Vie Est Belle EDP;La Vie Est Belle Intensement EDP;La Vie Est Belle L'Elixir EDP;La Vie Est Belle Soleil Cristal EDP");
add(D,F,'Loewe',100,"001 Woman EDP;Earth Woman EDP;Earth Woman Elixir EDP;Solo Ella Elixir EDP");
add(D,F,'Lorenzo Pazzaglia',50,"Cherry Ink Extrait de Parfum;Sugar Kisses Extrait de Parfum;Sun- Gria Extrait de Parfum");
add(D,F,'Mancera',120,"Coco Vanille EDP;Holidays EDP");
add(D,F,'Marc Jacobs',100,"Daisy EDT;Perfect EDP");
add(D,F,'Moschino',100,"Cheap & Chic I Love Love EDT;Fresh Couture EDT;Fresh Couture Gold EDP;Fresh Couture Pink EDT;Funny EDT;Toy 2 EDP;Toy 2 Bubble Gum EDT");
add(D,F,'Mugler',100,"Alien EDP|90;Alien Goddess EDP|90;Angel EDP;Angel Elixir EDP;Angel Nova EDT;Angel Nova Fruitte EDP");
add(D,F,'Narciso Rodriguez',100,"For Her EDT;For Her EDP;Musc Noir for Her EDP;Ambree EDP|90;Rouge EDP|90");
add(D,F,'Paco Rabanne',80,"Black XS For Her EDP;Pure XS For Her EDP;Fame EDP;Lady Million EDP;Lady Million Empire EDP;Lady Million Fabulous EDP;Lady Million Royal EDP;Olympea EDP;Olympea Flora EDP;Olympea Legend EDP;Ultraviolet Femme EDP");
add(D,F,'Parfum De Marly',75,"Delina EDP;Oriana EDP;Valaya EDP");
add(D,F,'Prada',90,"Paradoxe EDP;Paradoxe Intense");
add(D,F,'Ralph Lauren',125,"Blue For Woman EDT");
add(D,F,'Sabrina Carpenter',75,"Sweet Tooth Caramel Dreams EDP;Sweet Tooth Cherry Baby EDP;Sweet Tooth EDP");
add(D,F,'Shakira',80,"Dance EDT;Dance Diamonds EDT;Dance Midnight EDT;Dance Midnight Muse EDT;Dance Red Midnight EDT;S EDT;S Eau Florale EDT;Rock EDT;Fucsia EDP;Rojo EDP");
add(D,F,'Tom Ford',100,"Black Orchid EDP;Velvet Orchid EDP;Lost Cherry EDP");
add(D,F,'Tommy Hilfiger',100,"Tommy Girl EDT;Tommy Girl Now EDT");
add(D,F,'Valentino',100,"Donna Born in Roma EDP;Donna Born In Roma Intense EDP;Voce Viva EDP");
add(D,F,'Versace',100,"Red Jeans EDT|75;Woman EDP;Pour Femme Dylan Blue EDP;Bright Crystal EDT|90;Bright Crystal Absolu EDP|90;Crystal Noir EDT|90;Eros Pour Femme EDP;Versense EDT");
add(D,F,'Viktor & Rolf',100,"Flowerbomb EDP;Flowerbomb Dew EDP;Bonbon EDP|90");
add(D,F,'Xerjoff',100,"Casamorati Lira EDP");
add(D,F,'Yves Saint Laurent',90,"Black Opium EDP;Black Opium Over Red EDP;Libre EDT;Libre EDP;Libre Intense EDP;Mon Paris EDP");

const search=document.getElementById('search'),category=document.getElementById('category'),gender=document.getElementById('gender'),brand=document.getElementById('brand'),size=document.getElementById('size'),grid=document.getElementById('product-grid'),count=document.getElementById('result-count'),more=document.getElementById('show-more');
const cart=[];let visible=24;
function slug(s){
  return String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'')
    .toLowerCase()
    .replace(/&/g,'and')
    .replace(/[^a-z0-9]+/g,'-')
    .replace(/^-|-$/g,'');
}

function imagePath(p){
 return 'images/' + slug(p.brand) + '-' + slug(p.name) + '-' + p.ml + 'ml.jpg';
}
function options(){
const available=rows.filter(p=>(!category.value||p.category===category.value)&&(!gender.value||p.gender===gender.value));
const previous=brand.value;
brand.innerHTML='<option value="">Todas las marcas</option>';
[...new Set(available.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b,'es')).forEach(b=>brand.add(new Option(b,b)));
brand.value=[...brand.options].some(o=>o.value===previous)?previous:'';
const oldSize=size.value;size.innerHTML='<option value="">Todos</option>';
[...new Set(available.map(p=>p.ml))].sort((a,b)=>a-b).forEach(n=>size.add(new Option(n+' ml',String(n))));
size.value=[...size.options].some(o=>o.value===oldSize)?oldSize:'';
}
function chips(){
const area=document.getElementById('category-links');area.innerHTML='';
[['','Todos'],[A,'Perfumes árabes'],[D,'Perfumes de diseñador'],[N,'Perfumes de nicho']].forEach(([v,t])=>{
const b=document.createElement('button');b.type='button';b.className='chip canva-button'+(category.value===v?' active':'');b.textContent=t;b.addEventListener('click',()=>{category.value=v;options();visible=24;render()});area.append(b);
});
}
function filtered(){const q=norm(search.value.trim());return rows.filter(p=>(!q||norm(p.name).includes(q)||norm(p.brand).includes(q))&&(!category.value||p.category===category.value)&&(!gender.value||p.gender===gender.value)&&(!brand.value||p.brand===brand.value)&&(!size.value||p.ml===Number(size.value)));}
function render(){
chips();const data=filtered();grid.innerHTML='';count.textContent=data.length+' perfumes encontrados';
if(!data.length){grid.innerHTML='<p class="empty">No hay perfumes que coincidan con estos filtros. Prueba otra búsqueda.</p>'}
data.slice(0,visible).forEach(p=>{
const card=document.createElement('article');card.className='card canva-card';
const photo=document.createElement('div');photo.className='photo canva-image'+(p.brand==='Al Haramain'&&p.name==='AMBER OUD AQUA DUBAI'?' selected-product-photo':'');photo.setAttribute('aria-label','Imagen de '+p.name);const image=document.createElement('img');image.id='product-image-'+p.id;image.className='canva-image';image.alt='Imagen de '+p.brand+' '+p.name;image.loading='lazy';const placeholder=document.createElement('span');placeholder.textContent='Imagen del producto · recomendado: 240 × 240 px';image.src=imagePath(p);
image.onload=()=>photo.classList.add('has-image');
image.onerror=()=>{image.hidden=true};photo.append(image,placeholder);
const body=document.createElement('div');body.className='card-body';
const br=document.createElement('div');br.className='brand canva-text';br.textContent=p.brand;
const title=document.createElement('h3');title.className='canva-text';title.textContent=p.name;
if(p.brand==='Maison Francis Kurkdjian'&&p.name==='Baccarat 1.096 Rouge 540 EDP'){title.style.cssText="color:#081d38;text-align:start;direction:ltr;font-size:18px;line-height:round(down, 1.25em, 1px);font-family:'YAFyMcdwzpc,0'";title.innerHTML='<canva-richtext style="display:contents"><span style="font-weight:700;font-kerning:normal">Baccarat</span><span style="font-weight:700;font-kerning:normal"> Rouge 540 EDP</span></canva-richtext>';}
const meta=document.createElement('div');meta.className='meta canva-text';meta.textContent=p.ml+' ml · Perfumes '+(p.category===A?'árabes':p.category===D?'de diseñador':'de nicho')+' · '+(p.gender===K?'Kids':p.gender.toLowerCase());if(p.brand==='Al Haramain'&&p.name==='AMBER OUD TOBACCO'&&p.gender===M){meta.style.cssText="color:#67717d;text-align:start;direction:ltr;font-size:12px;line-height:1.5;line-height:round(down, 1.5em, 1px);font-family:'YAGyDvJ_4Ts,0'";meta.innerHTML='<canva-richtext style="display:contents"><span style="font-kerning:normal">60 ml · Perfumes árabes · mas</span><span style="font-kerning:normal">culinas</span></canva-richtext>';}
const button=document.createElement('button');button.className='add canva-button';button.type='button';button.textContent='Agregar al carrito';button.addEventListener('click',()=>{cart.push(p);updateCart();button.textContent='Agregado ✓';setTimeout(()=>button.textContent='Agregar al carrito',1100)});
body.append(br,title,meta,button);card.append(photo,body);grid.append(card);
});
more.hidden=data.length<=visible;

}
function updateCart(){
document.getElementById('cart-count').textContent=cart.length;
const list=document.getElementById('cart-items');list.innerHTML='';
if(!cart.length){list.innerHTML='<p class="empty">Tu selección está vacía. Agrega perfumes del catálogo para consultarlos juntos.</p>'}
cart.forEach((p,i)=>{const item=document.createElement('div');item.className='cart-item canva-card';const desc=document.createElement('div');const strong=document.createElement('strong');strong.textContent=p.name;const small=document.createElement('small');small.textContent=p.brand+' · '+p.ml+' ml';desc.append(strong,small);const remove=document.createElement('button');remove.type='button';remove.className='remove canva-button';remove.textContent='Quitar';remove.setAttribute('aria-label','Quitar '+p.name);remove.addEventListener('click',()=>{cart.splice(i,1);updateCart()});item.append(desc,remove);list.append(item)});
document.getElementById('whatsapp-cart').disabled=!cart.length;
}
const drawer=document.getElementById('cart-drawer'),backdrop=document.getElementById('cart-backdrop');
function toggleCart(open){drawer.classList.toggle('open',open);drawer.setAttribute('aria-hidden',String(!open));document.getElementById('open-cart').setAttribute('aria-expanded',String(open));if(open)document.getElementById('close-cart').focus();else document.getElementById('open-cart').focus()}
document.getElementById('open-cart').addEventListener('click',()=>toggleCart(true));
document.getElementById('close-cart').addEventListener('click',()=>toggleCart(false));
backdrop.addEventListener('click',()=>toggleCart(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('open'))toggleCart(false)});
document.getElementById('whatsapp-cart').addEventListener('click',()=>{if(!cart.length)return;const message='Hola! Quiero consultar por:\n'+cart.map(p=>'- '+p.brand+' - '+p.name+' - '+p.ml+' ml').join('\n');window.open('https://wa.me/3537572296?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')});
[search,brand,size].forEach(el=>el.addEventListener(el===search?'input':'change',()=>{visible=24;render()}));
[category,gender].forEach(el=>el.addEventListener('change',()=>{options();visible=24;render()}));
document.getElementById('clear-filters').addEventListener('click',()=>{search.value='';category.value='';gender.value='';brand.value='';size.value='';options();visible=24;render()});
more.addEventListener('click',()=>{visible+=24;render()});
options();render();updateCart();
