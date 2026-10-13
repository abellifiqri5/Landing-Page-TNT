// ====================================================
// GLOBAL STORY
// ====================================================

const GLOBAL_EN = `Every cup of tea from Tea N Tales is not merely a thirst-quencher, but a liquid artifact that recounts the thousand-year story of the Nusantara archipelago. The aroma you breathe in is a reflection of harvesting techniques passed down through generations in the highlands, and the colours presented are a cultural palette of local wisdom in preserving nature from every corner of the archipelago. Together with Tea N Tales, we discover that loving tea is the easiest way to love our own cultural roots. This is mindfulness in its most authentic form.`;

const GLOBAL_ID = `Setiap cangkir teh dari Tea N Tales bukan sekadar minuman penghilang dahaga, melainkan sebuah artefak cair yang menuturkan ribuan tahun cerita sejarah Nusantara. Aroma yang Anda hirup adalah refleksi dari teknik harvesting di pegunungan yang diwariskan dalam lintas generasi, dan warna yang tersaji adalah palet budaya kearifan lokal dalam menjaga alam dari berbagai penjuru Nusantara. Bersama Tea N Tales, kita menemukan bahwa mencintai teh adalah cara termudah untuk mencintai akar budaya kita sendiri. Ini adalah mindfulness dalam wujud yang paling otentik.`;


// ====================================================
// KALIBRASI PETA CUSTOM
// ====================================================

const MAP_BOUNDS = [
    [-12.0, 93.5],
    [8.5, 143.0]
];


// ====================================================
// DATA PRODUK — 27 VARIAN
// ====================================================

const products = [
    // ============ GOURMET TEA SERIES (DENGAN MAP) ============
    {
        id: 'cahyaningrum', nama: 'Cahyaningrum', series: 'Gourmet Tea Series', origin: 'Jawa Tengah',
        coords: [-7.20, 111.20], zoom: 7, emoji: '🌸', color: '#87C9A9',
        image: 'cahyaningrum.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'White Tea' }, { icon: '🌼', name: 'Osmanthus' },
            { icon: '🌹', name: 'Rose' }, { icon: '🍓', name: 'Strawberry' }, 
            { iconImg: 'buahnaga.png', name: 'Dragon Fruit' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Putih' }, { icon: '🌼', name: 'Osmanthus' },
            { icon: '🌹', name: 'Mawar' }, { icon: '🍓', name: 'Strawberry' }, 
            { iconImg: 'buahnaga.png', name: 'Buah Naga' }
        ],
        storyEN: [
            `it is the embodiment of Purity, Grace, Intellect, and Dignity — a seamless harmony, the most exalted tribute to Womanhood. From her heart, nobility is born; from her countenance, the beauty of the universe radiates; from her conduct, the world's heirs descend.`,
            `Within a cup of Cahyaningrum from Tea N Tales, white tea serves as the very radiance of purity and sincerity; osmanthus confers an aura of quiet authority; roses symbolize grace; while strawberry and dragon fruit imbue life with colour. Every sip draws you gently into a delightful journey of a life well-lived.`,
            GLOBAL_EN
        ],
        storyID: [
            `Ia adalah lambang Kesucian, Keanggunan, Kecerdasan dan Martabat yang menyatu dalam harmoni yang sempurna, sebuah penghargaan tertinggi bagi para Wanita. Dari hatiNya melahirkan kemuliaan, dari wajahNya memancarkan indahNya semesta, dari lakunya menurunkan pewaris dunia.`,
            `Dalam secangkir Cahyaningrum dari Tea N Tales, teh putih sebagai pancaran kemurnian dan ketulusan, osmanthus memberikan pesona wibawa, mawar melambangkan keanggunan, strawberry dan buah naga memberi warna kehidupan. Setiap teguknya membawa larut ke dalam pengalaman perjalanan hidup yang menyenangkan.`,
            GLOBAL_ID
        ]
    },
    {
        id: 'royal-bloom', nama: 'Royal Bloom', series: 'Gourmet Tea Series', origin: 'Jawa Timur',
        coords: [-7.100, 115.30], zoom: 7, emoji: '👑', color: '#E5B53D',
        image: 'royal-bloom.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea' }, { icon: '🌼', name: 'Chamomile' },
            { icon: '🌿', name: 'Pandan' }, { icon: '🍯', name: 'Honey' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Hijau' }, { icon: '🌼', name: 'Chamomile' },
            { icon: '🌿', name: 'Pandan' }, { icon: '🍯', name: 'Madu' }
        ],
        storyEN: [
            `Royal Bloom is the resounding Echo of Glory, inspired by the grandeur of Majapahit — when resolve itself became a radiant light that bound the loyalty of a Patih's sacred oath, kindling a splendour that could never be shaken. Beneath the sky of palapa, Royal Bloom blossoms not merely as a flower, but as an emblem of the magnanimity of the Nusantara soul.`,
            `Discover the sensation of Royal Bloom from the masterful blend of Tea N Tales: green tea embodies prosperity and steadfastness; chamomile diffuses grandeur and renown; honey radiates gentleness and intellect; pandan presents spiritual vestiges and the earth's comforting fragrance. Royal Bloom is a concoction of glory — a legacy of spirit that continues to blossom.`,
            GLOBAL_EN
        ],
        storyID: [
            `Royal Bloom adalah Gema Kejayaan, terinspirasi dari Kemegahan Majapahit, saat tekad menjadi cahaya yang mengikat kesetiaan dari sumpah suci seorang Patih, Ia menyalakan kejayaan yang tak tergoyahkan. Royal Bloom mekar dibawah langit palapa bukan hanya sebagai bunga tapi sebagai lambang kebesaran jiwa Nusantara.`,
            `Temukan sensasi Royal Bloom dari racikan Tea N Tales. Teh hijau melambangkan kemakmuran dan keteguhan, Chamomile menebarkan kemegahan dan popularitas, Madu memancarkan kelembutan dan kecerdasan, Pandan menghadirkan jejak spiritual dan harum bumi yang menenangkan. Royal Bloom adalah racikan kejayaan, warisan semangat yang terus mekar.`,
            GLOBAL_ID
        ]
    },
    {
        id: 'pendet', nama: 'Pendet', series: 'Gourmet Tea Series', origin: 'Bali',
        coords: [-7.60, 119.15], zoom: 8, emoji: '💃', color: '#D9453D',
        image: 'pendet.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'White Tea' }, { icon: '💙', name: 'Blue Pea' },
            { icon: '🍎', name: 'Apple' }, { icon: '🌿', name: 'Mint' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Putih' }, { icon: '💙', name: 'Bunga Telang' },
            { icon: '🍎', name: 'Apel' }, { icon: '🌿', name: 'Mint' }
        ],
        storyEN: [
            `Pendet is the Overflow of the soul — a language of movement that requires no words, an offering born of gentleness, like a flower dancing upon the whisper of the wind, flowing in beauty without ever tiring. It is a prayer set in motion, a gratitude that blossoms into loveliness.`,
            `Within Pendet's cup from Tea N Tales, white tea narrates the purity of the soul; blue pea etches the hues of the twilight sky that sway the senses; and apple imparts a sweet bite of freshness. Every sip of Pendet is a small dance — one that invites the heart to dance along with life.`,
            GLOBAL_EN
        ],
        storyID: [
            `Pendet adalah Luapan jiwa, bahasa gerak yang tak butuh kata, sebuah persembahan yang lahir dari kelembutan, seperti bunga yang menari dalam bisikan angin, mengalun indah tanpa pernah lelah. Ia adalah doa yang bergerak, sebuah rasa syukur yang mekar menjadi keindahan.`,
            `Dalam cangkirnya Pendet dari Tea N Tales, teh putih menuturkan kemurnian jiwa, bunga telang menorehkan warna langit senja yang mengayunkan rasa dan apel memberi gigit manis kesegaran. Setiap tegukan Pendet adalah tarian kecil, yang mengajak hati ikut menari bersama hidup.`,
            GLOBAL_ID
        ]
    },
    {
        id: 'lintang', nama: 'Lintang', series: 'Gourmet Tea Series', origin: 'Sulawesi',
        coords: [-2.30, 120.10], zoom: 7, emoji: '⭐', color: '#D67B47',
        image: 'lintang.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍂', name: 'Black Tea' }, { icon: '🌾', name: 'Lemongrass' }, { icon: '🪵', name: 'Sappan Wood' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam' }, { icon: '🌾', name: 'Serai' }, { icon: '🪵', name: 'Kayu Secang' }
        ],
        storyEN: [
            `Lintang is the poetry of the night — a spread of light that contends with the darkness. It does not merely shine; it harbours the courage to persist even when solitude holds sway over the universe. It is steadfastness made eternal, a guide of direction and a tether of the soul to hope.`,
            `Lintang from Tea N Tales conceals within its blend the strength of the earth: deep black tea like the glow of steadfastness; lemongrass as a symbol of strength and a new breath; and sappan wood, red as the embers of courage. Lintang — a cup of tea that ignites the strength within the soul and body.`,
            GLOBAL_EN
        ],
        storyID: [
            `Lintang adalah puisi malam, tebaran cahaya yang melawan gulita. Ia tak hanya bersinar, tapi juga menyimpan keberanian untuk terus ada meski sepi menguasai semesta. Ia adalah keteguhan yang abadi, penuntun arah dan pengikat jiwa pada harapan.`,
            `Lintang dari Tea N Tales, racikannya menyimpan kekuatan bumi: teh hitam pekat bagai pijar keteguhan, serai sebagai simbol kekuatan dan nafas baru, dan kayu secang merah bagai bara keberanian. Lintang, secangkir teh yang menyalakan kekuatan dalam jiwa dan raga.`,
            GLOBAL_ID
        ]
    },
    {
        id: 'maitri', nama: 'Maitri', series: 'Gourmet Tea Series', origin: 'Jawa Tengah',
        coords: [-6.62, 111.29], zoom: 7, emoji: '🤍', color: '#9DC94D',
        image: 'maitri.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea' }, { icon: '🌿', name: 'Pandan' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Hijau' }, { icon: '🌿', name: 'Pandan' }
        ],
        storyEN: [
            `Maitri is the gentle embrace of time — cradling the longing that once lingered. A guide for the wearied soul, it restores the warmth of remembrance, like the glow of a lamp upon the veranda of an old family home. It is the language of intimacy, a place where the heart returns without needing to speak.`,
            `Maitri from Tea N Tales, in its brewing, green tea arrives as the breath of equilibrium, while pandan offers the fragrance of nostalgia — weaving a harmony of flavours that makes the soul feel whole once more.`,
            GLOBAL_EN
        ],
        storyID: [
            `Maitri adalah pelukan lembut waktu, menggenggam rindu yang pernah singgah. Penuntun jiwa yang lelah, mengembalikan hangatNya kenangan seperti cahaya lampu di beranda rumah tua. Ia adalah bahasa keakraban, tempat hati pulang tanpa perlu berkata.`,
            `Maitri dari Tea N Tales dalam seduhannya, teh hijau hadir sebagai nafas keseimbangan dan pandan sebagai wangi nostalgia, menenun harmoni rasa yang membuat jiwa merasa kembali utuh.`,
            GLOBAL_ID
        ]
    },

    // ============ SIGNATURE TEA SERIES (DENGAN MAP) ============
    {
        id: 'sumbadra', nama: 'Sumbadra', series: 'Signature Tea Series', origin: 'Jawa Tengah',
        coords: [-6.85, 111.35], zoom: 7, emoji: '🌾', color: '#c9a961',
        image: 'sumbadra.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍂', name: 'Black Tea' }, { icon: '💜', name: 'Lavender' }, { icon: '🍎', name: 'Apple' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam' }, { icon: '💜', name: 'Lavender' }, { icon: '🍎', name: 'Apel' }
        ],
        storyEN: [
            `Sumbadra is a lake of love. Her gentleness wells up in her husband's heart, flows within the hearts of the family she embraces, and touches every soul. From the purity of her heart is born steadfastness; from her love grows courage.`,
            `Like a cup of tea she inspires: black tea is the pulse of strength, lavender the breath of peace, and apple the smile of freshness.`,
            `Sumbadra teaches us that gentleness is a weapon of the soul that never loses.`
        ],
        storyID: [
            `Sumbadra, telaga kasih. Kelembutannya menggenang di kalbu sang suami, mengalir dalam relung hati keluarga yang ia dekap, meresap pada setiap jiwa. Dari bening hatinya lahir keteguhan, dari kasihnya tumbuh keberanian.`,
            `Seperti secangkir teh yang ia inspirasikan: teh hitam sebagai nadi kekuatan, lavender sebagai napas kedamaian, dan apel sebagai senyum kesegaran.`,
            `Sumbadra mengajarkan bahwa kelembutan adalah senjata jiwa yang tak terkalahkan.`
        ]
    },
    {
        id: 'sriwedari', nama: 'Sriwedari', series: 'Signature Tea Series', origin: 'Sumatra',
        coords: [1.20, 99.50], zoom: 7, emoji: '💛', color: '#e0b85c',
        image: 'sriwedari.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍂', name: 'Black Tea' }, { icon: '🌺', name: 'Hibiscus' }, { icon: '🌼', name: 'Osmanthus' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam' }, { icon: '🌺', name: 'Rosella' }, { icon: '🌼', name: 'Osmanthus' }
        ],
        storyEN: [
            `A manifestation of harmony, a royal garden where the king's queens and noblewomen once gathered.`,
            `Each petal is a poem, each fragrance a prayer, and every breeze brings an unparalleled sense of peace.`,
            `Just like that garden, Sriwedari from Tea N Tales blends the richness of black tea, the freshness of rosella, and the gentle touch of osmanthus.`,
            `A symphony of beauty in every cup, inviting the soul to immerse in elegance.`
        ],
        storyID: [
            `Sriwedari, perwujudan harmoni, taman agung tempat para istri raja dan bangsawan bercengkerama.`,
            `Setiap kelopak bunga adalah puisi, setiap harum adalah doa, dan setiap hembusan angin membawa keteduhan yang tiada tara.`,
            `Seperti taman itu, Sriwedari dari Tea N Tales memadukan rasa, kemewahan dari teh hitam, segar dari rosella, dan lembut dari osmanthus.`,
            `Sebuah simfoni keindahan yang hadir dalam cangkir, membawa jiwa larut dalam keanggunan.`
        ]
    },
    {
        id: 'srikandi', nama: 'Srikandi', series: 'Signature Tea Series', origin: 'Jawa Tengah',
        coords: [-6.85, 110.35], zoom: 7, emoji: '⚔️', color: '#b5865e',
        image: 'srikandi.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea' }, { icon: '🌺', name: 'Hibiscus' },
            { icon: '🪵', name: 'Sappan Wood' }, { icon: '💙', name: 'Blue Pea' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Hijau' }, { icon: '🌺', name: 'Rosella' },
            { icon: '🪵', name: 'Kayu Secang' }, { icon: '💙', name: 'Bunga Telang' }
        ],
        storyEN: [
            `Srikandi, a symbol of Courage, Independence, Intelligence and Loyalty, like poetry whispered into women's ears. Srikandi from Tea N Tales is a manifestation that unites dreams with reality.`,
            `Green tea forms the foundation of strength, hibiscus embodies the spirit of courage, sappan wood reinforces dignity, and blue pea dissolves timeless beauty.`,
            `Now the Srikandi experience comes together in a cup of tea from Tea N Tales.`
        ],
        storyID: [
            `Srikandi, lambang Keberanian, Kemandirian, Kecerdasan dan Kesetiaan bagi jajaran puisi yang berbisik ditelinga para wanita. Srikandi dari Tea N Tales adalah manifestasi yang menyatukan impian dengan kenyataan.`,
            `Teh hijau menjadi dasar kekuatan, hibiscus sebagai semangat keberanian, kayu secang meneguhkan wibawa dan telang melarutkan keindahan yang abadi.`,
            `Kini sensasi Srikandi menyatu dalam secangkir teh dari Tea N Tales.`
        ]
    },
    {
        id: 'rengganis', nama: 'Rengganis', series: 'Signature Tea Series', origin: 'Jawa Barat',
        coords: [-6.10, 105.10], zoom: 7, emoji: '💙', color: '#7da9c9',
        image: 'rengganis.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea' }, { icon: '🌾', name: 'Roasted Glutinous Rice' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Hijau' }, { icon: '🌾', name: 'Beras Ketan Sangrai' }
        ],
        storyEN: [
            `Rengganis, a stage of taste — an ancient theatre of the past, where dance, drama, music, and literature unfold in one harmony. It is where souls find a mirror of themselves.`,
            `In Rengganis, green tea becomes the foundation of calm; roasted glutinous rice brings the warm aroma of the earth. It is a bridge between tradition and the present, like a stage that continues to live in every gentle sip full of character.`
        ],
        storyID: [
            `Rengganis, panggung rasa, teater agung di masa silam, di mana tari, drama, musik, dan sastra, berjalin dalam satu harmoni. Di sanalah jiwa-jiwa menemukan cermin dirinya.`,
            `Dalam Rengganis, teh hijau menjadi dasar ketenangan; beras ketan sangrai menghadirkan aroma hangat bumi. Ia adalah jembatan antara tradisi dan masa kini, seperti panggung yang terus hidup dalam tegukan lembut penuh karakter.`
        ]
    },
    {
        id: 'kencana-wungu', nama: 'Kencana Wungu', series: 'Signature Tea Series', origin: 'Jawa Timur',
        coords: [-6.85, 115.50], zoom: 7, emoji: '👑', color: '#9d7cc9',
        image: 'kencana-wungu.png',
        withMap: true,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea' }, { icon: '💙', name: 'Blue Pea' }, { icon: '🍎', name: 'Apple' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Teh Hijau' }, { icon: '💙', name: 'Bunga Telang' }, { icon: '🍎', name: 'Apel' }
        ],
        storyEN: [
            `Heir to the Throne and jewel of Majapahit, her charm is like the dawn that awakens the earth, her beauty like the moon that parts the night. She becomes a symbol of the highest lineage. Now, she tells her story through a cup of tea.`,
            `Now Tea N Tales awakens her story. Green tea is the pulse of life, blue pea flower is a rainbow of beauty, and apple brings a burst of freshness.`,
            `A perfectly crafted tea blend from Tea N Tales Kencana Wungu — a symbol of elegant taste.`
        ],
        storyID: [
            `Pewaris Tahta dan permata Majapahit, pesonanya bagai fajar membangunkan bumi, parasnya bagai rembulan yang membelah malam. Ia menjadi simbol kasta tertinggi. Kini ia bercerita melalui secangkir teh.`,
            `Kini Tea N Tales membangunkan ceritanya. Teh hijau adalah nadi kehidupan, bunga telang pelangi kecantikan, dan apel yang menyemburkan kesegaran.`,
            `Sebuah karya racikan teh yang sempurna nan menggoda dari Tea N Tales — Kencana Wungu, simbol taste yang elegan.`
        ]
    },

    // ============ FUN-FLAVOR / TEA BAG SERIES (TANPA MAP) ============
    {
        id: 'caramel-tea', nama: 'Caramel Tea', series: 'Fun-Flavor Tea Series', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🍯', color: '#E8A838',
        image: 'caramel-tea.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍂', name: 'Black Tea First Grade' }, { icon: '🍯', name: 'Caramel Flavor' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam First Grade' }, { icon: '🍯', name: 'Cita Rasa Karamel' }
        ],
        storyEN: [
            `Black tea of the highest grade with the addition of caramel flavor, creating a rich umami and sweet tea experience, while evoking a warm and comforting atmosphere.`,
            `Enjoy it warm for a soothing sensation, or serve it chilled for a refreshing taste.`
        ],
        storyID: [
            `Black Tea first grade dengan penambahan cita rasa karamel yang menjadikan teh rasa umami dan sweet, serta menciptakan suasana yang hangat, dan nyaman.`,
            `Dinikmati hangat untuk sensasi yang menenangkan, atau disajikan dingin untuk mendapatkan rasa yang menyegarkan.`
        ]
    },
    {
        id: 'diamond-earl-grey', nama: 'Diamond Earl Grey', series: 'Fun-Flavor Tea Series', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '💎', color: '#5B7DB5',
        image: 'diamond-earl-grey.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍂', name: 'Black Tea First Grade' }, { icon: '🍊', name: 'Bergamot' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam First Grade' }, { icon: '🍊', name: 'Bergamot' }
        ],
        storyEN: [
            `A first-grade black tea with the addition of bergamot, creating an elegant and prestigious flavor. Perfect to serve for special guests or special occasions.`,
            `Enjoy it warm for a soothing and relaxing moment.`
        ],
        storyID: [
            `Black Tea first grade dengan tambahan bergamot, menjadikan teh mempunyai cita rasa yang elegan dan prestige. Dapat disajikan untuk tamu spesial atau acara istimewa.`,
            `Nikmati dengan hangat untuk momen yang menenangkan.`
        ]
    },
    {
        id: 'fusion-fruit-tea', nama: 'Fusion Fruit Tea', series: 'Fun-Flavor Tea Series', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🍓', color: '#E8637E',
        image: 'fusion-fruit-tea.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍂', name: 'Premium Black Tea' }, { icon: '🍓', name: 'Strawberry' },
            { icon: '🫐', name: 'Blueberry' }, { icon: '🍇', name: 'Blackcurrant' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam Premium' }, { icon: '🍓', name: 'Strawberry' },
            { icon: '🫐', name: 'Blueberry' }, { icon: '🍇', name: 'Blackcurrant' }
        ],
        storyEN: [
            `Premium first-grade Black Tea blended with selected fruit flavors, such as Strawberry, Blueberry, and Blackcurrant, creating a sweet and refreshing sensation.`,
            `Enjoy it warm for a soothing moment, or serve it cold for a refreshing taste.`
        ],
        storyID: [
            `Black Tea first grade dengan penambahan beberapa aroma buah pilihan, seperti Strawberry, Blueberry dan Blackcurrant menciptakan sensasi manis dan menyegarkan.`,
            `Dinikmati hangat untuk sensasi yang menenangkan, atau disajikan dingin untuk mendapatkan rasa yang menyegarkan.`
        ]
    },
    {
        id: 'jasmine-tea', nama: 'Jasmine Tea', series: 'Fun-Flavor Tea Series', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🌼', color: '#6BA8D9',
        image: 'jasmine-tea.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea High Tannin' }, { icon: '🌼', name: 'Jasmine Aroma' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Green Tea High Tannin' }, { icon: '🌼', name: 'Aroma Melati' }
        ],
        storyEN: [
            `A high-tannin green tea, expertly roasted with a special technique and infused with the distinctive aroma of jasmine, helps you relax and improve concentration.`,
            `Enjoy it in the morning, afternoon, or evening. Savor it warm for a calming moment, or serve it cold for a refreshing experience.`
        ],
        storyID: [
            `Green Tea High Tanin yang di-roasted dengan teknik khusus, ditambah dengan aroma melati yang khas, dapat membuatmu merasa relaks dan meningkatkan konsentrasi.`,
            `Dapat dinikmati pagi, sore, maupun malam hari. Nikmati dengan hangat untuk momen yang menenangkan, atau sajikan dingin untuk kesegaran yang menyegarkan.`
        ]
    },
    {
        id: 'morning-tea', nama: 'Morning Tea', series: 'Fun-Flavor Tea Series', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🌅', color: '#3D8B7A',
        image: 'morning-tea.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍂', name: 'Premium Original Black Tea' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam Original Premium' }
        ],
        storyEN: [
            `Premium Original Black Tea, known for its distinctive character and high quality. Can be paired with various additional ingredients according to your taste, such as honey, lemon, or spices.`,
            `Enjoy it warm for a soothing experience, or serve it cold for a refreshing taste.`
        ],
        storyID: [
            `Original Black Tea dengan kualitas terbaik, yang mempunyai ciri khas teh dengan kualitas tinggi. Dapat dipadukan dengan berbagai bahan tambahan sesuai selera, seperti madu, lemon, atau rempah.`,
            `Dinikmati hangat untuk sensasi yang menenangkan, atau disajikan dingin untuk mendapatkan rasa yang menyegarkan.`
        ]
    },

    // ============ JUMBO SERIES (TANPA MAP) ============
    {
        id: 'jumbo-jasmine', nama: 'Jasmine Tea', series: 'Jumbo Series', origin: 'HORECA — Jumbo TeaBag',
        coords: null, zoom: null, emoji: '🌼', color: '#6BA8D9',
        image: 'jumbo-jasmine.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍃', name: 'Green Tea High Tannin' }, { icon: '🌼', name: 'Jasmine Aroma' }
        ],
        ingredientsID: [
            { icon: '🍃', name: 'Green Tea High Tannin' }, { icon: '🌼', name: 'Aroma Melati' }
        ],
        storyEN: [
            `Developed to meet the specific requirements of the HORECA industry, the Tea N Tales Jumbo Tea Series delivers premium-quality tea in larger formats, designed to support high-volume operations while maintaining consistent taste, aroma, and quality.`,
            `The Tea N Tales HORECA Jumbo Tea Series is available in a curated selection of our finest tea varieties, offering an ideal solution for hotels, restaurants, cafés, catering businesses, and other professional food and beverage establishments. Each product is thoughtfully developed to provide exceptional quality, consistency, and value for large-scale tea service.`,
            `Jasmine Tea Jumbo: A high-tannin green tea, expertly roasted with a special technique and infused with the distinctive aroma of jasmine, helps you relax and improve concentration. Now available in a larger 20g jumbo tea bag — perfect for HORECA operations that demand consistent quality.`
        ],
        storyID: [
            `Dikembangkan untuk memenuhi kebutuhan spesifik industri HORECA, Tea N Tales Jumbo Tea Series menghadirkan teh berkualitas premium dalam format lebih besar, dirancang untuk mendukung operasional bervolume tinggi dengan tetap menjaga konsistensi rasa, aroma, dan kualitas.`,
            `Tea N Tales HORECA Jumbo Tea Series tersedia dalam pilihan terkurasi dari berbagai varian teh terbaik kami, menawarkan solusi ideal bagi hotel, restoran, kafe, bisnis katering, serta usaha makanan dan minuman profesional lainnya. Setiap produk dikembangkan secara cermat untuk memberikan kualitas, konsistensi, dan nilai yang istimewa untuk kebutuhan penyajian teh dalam skala besar.`,
            `Jasmine Tea Jumbo: Green Tea High Tanin yang di-roasted dengan teknik khusus, ditambah dengan aroma melati yang khas, dapat membuatmu merasa relaks dan meningkatkan konsentrasi. Kini tersedia dalam kantong jumbo 20g — sempurna untuk operasional HORECA yang menuntut kualitas konsisten.`
        ]
    },
    {
        id: 'jumbo-original', nama: 'Original Tea', series: 'Jumbo Series', origin: 'HORECA — Jumbo TeaBag',
        coords: null, zoom: null, emoji: '🍂', color: '#C89E5C',
        image: 'jumbo-original.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍂', name: 'Premium Original Black Tea' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam Original Premium' }
        ],
        storyEN: [
            `Developed to meet the specific requirements of the HORECA industry, the Tea N Tales Jumbo Tea Series delivers premium-quality tea in larger formats, designed to support high-volume operations while maintaining consistent taste, aroma, and quality.`,
            `The Tea N Tales HORECA Jumbo Tea Series is available in a curated selection of our finest tea varieties, offering an ideal solution for hotels, restaurants, cafés, catering businesses, and other professional food and beverage establishments. Each product is thoughtfully developed to provide exceptional quality, consistency, and value for large-scale tea service.`,
            `Original Tea Jumbo: Premium Original Black Tea, known for its distinctive character and high quality. Can be paired with various additional ingredients according to your taste, such as honey, lemon, or spices. Now available in a larger 20g jumbo tea bag — a staple for HORECA operations.`
        ],
        storyID: [
            `Dikembangkan untuk memenuhi kebutuhan spesifik industri HORECA, Tea N Tales Jumbo Tea Series menghadirkan teh berkualitas premium dalam format lebih besar, dirancang untuk mendukung operasional bervolume tinggi dengan tetap menjaga konsistensi rasa, aroma, dan kualitas.`,
            `Tea N Tales HORECA Jumbo Tea Series tersedia dalam pilihan terkurasi dari berbagai varian teh terbaik kami, menawarkan solusi ideal bagi hotel, restoran, kafe, bisnis katering, serta usaha makanan dan minuman profesional lainnya. Setiap produk dikembangkan secara cermat untuk memberikan kualitas, konsistensi, dan nilai yang istimewa untuk kebutuhan penyajian teh dalam skala besar.`,
            `Original Tea Jumbo: Teh Hitam Original Premium dengan kualitas terbaik, yang mempunyai ciri khas teh dengan kualitas tinggi. Dapat dipadukan dengan berbagai bahan tambahan sesuai selera, seperti madu, lemon, atau rempah. Kini tersedia dalam kantong jumbo 20g — andalan untuk operasional HORECA.`
        ]
    },
    {
        id: 'jumbo-vanilla', nama: 'Vanilla Tea', series: 'Jumbo Series', origin: 'HORECA — Jumbo TeaBag',
        coords: null, zoom: null, emoji: '🍦', color: '#E5C99A',
        image: 'jumbo-vanilla.png',
        withMap: false,
        ingredientsEN: [
            { icon: '🍂', name: 'Black Tea' }, { icon: '🍦', name: 'Vanilla' }
        ],
        ingredientsID: [
            { icon: '🍂', name: 'Teh Hitam' }, { icon: '🍦', name: 'Vanila' }
        ],
        storyEN: [
            `Developed to meet the specific requirements of the HORECA industry, the Tea N Tales Jumbo Tea Series delivers premium-quality tea in larger formats, designed to support high-volume operations while maintaining consistent taste, aroma, and quality.`,
            `The Tea N Tales HORECA Jumbo Tea Series is available in a curated selection of our finest tea varieties, offering an ideal solution for hotels, restaurants, cafés, catering businesses, and other professional food and beverage establishments. Each product is thoughtfully developed to provide exceptional quality, consistency, and value for large-scale tea service.`,
            `Vanilla Tea Jumbo: A premium black tea blended with the smooth, comforting aroma of vanilla — creating a warm, sweet, and inviting cup. Perfect for hotels, cafés, and restaurants looking for a signature soothing blend. Now available in a larger 20g jumbo tea bag for high-volume service.`
        ],
        storyID: [
            `Dikembangkan untuk memenuhi kebutuhan spesifik industri HORECA, Tea N Tales Jumbo Tea Series menghadirkan teh berkualitas premium dalam format lebih besar, dirancang untuk mendukung operasional bervolume tinggi dengan tetap menjaga konsistensi rasa, aroma, dan kualitas.`,
            `Tea N Tales HORECA Jumbo Tea Series tersedia dalam pilihan terkurasi dari berbagai varian teh terbaik kami, menawarkan solusi ideal bagi hotel, restoran, kafe, bisnis katering, serta usaha makanan dan minuman profesional lainnya. Setiap produk dikembangkan secara cermat untuk memberikan kualitas, konsistensi, dan nilai yang istimewa untuk kebutuhan penyajian teh dalam skala besar.`,
            `Vanilla Tea Jumbo: Teh hitam premium yang dipadu dengan aroma vanila yang lembut dan menenangkan — menciptakan cangkir yang hangat, manis, dan mengundang. Sempurna untuk hotel, kafe, dan restoran yang mencari signature blend yang menenangkan. Kini tersedia dalam kantong jumbo 20g untuk penyajian bervolume tinggi.`
        ]
    },

    // ============ LOOSE TEA SERIES (TANPA MAP - HANYA FOTO + GRAMASI) ============
    // ⚠️ EDIT FIELD `weights` SESUAI GRAMASI ASLI TIAP VARIAN
    {
        id: 'wasgitel', nama: 'Wasgitel', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🍃', color: '#4a7c2e',
        image: 'wasgitel-loose.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'roasted-oolong', nama: 'Roasted Oolong', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🍂', color: '#8B6F47',
        image: 'roasted-oolong.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'oolong-osmanthus', nama: 'Oolong Osmanthus', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🌼', color: '#D4A853',
        image: 'oolong-osmanthus.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'oolong-milk-tea', nama: 'Oolong Milk Tea', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🥛', color: '#C9A87C',
        image: 'oolong-milk-tea.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'jasmine-loose', nama: 'Jasmine Tea', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🌸', color: '#B8946F',
        image: 'jasmine-loose.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'jasmine-green-tea', nama: 'Jasmine Green Tea', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🌿', color: '#7DA85B',
        image: 'jasmine-green-tea.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'earl-grey', nama: 'Earl Grey', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🫖', color: '#8B7BA8',
        image: 'earl-grey.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    },
    {
        id: 'morning-loose', nama: 'Morning Tea', series: 'Loose Tea', origin: 'Tea N Tales',
        coords: null, zoom: null, emoji: '🌅', color: '#B8895C',
        image: 'morning-loose.png',
        withMap: false,
        weights: ['500 g', '250 g', '100 g'],
        ingredientsEN: [],
        ingredientsID: [],
        storyEN: [],
        storyID: []
    }
];


// ====================================================
// RENDER KATALOG
// ====================================================

function renderCards() {
    const gourmet = document.getElementById('grid-gourmet');
    const signature = document.getElementById('grid-signature');
    const funflavor = document.getElementById('grid-funflavor');
    const jumbo = document.getElementById('grid-jumbo');
    const wasgitel = document.getElementById('grid-wasgitel');

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.id = product.id;

        const visualContent = product.image
            ? `<img src="${product.image}" alt="${product.nama}" class="card-image" loading="lazy">`
            : `<span class="card-emoji">${product.emoji}</span>`;

        const visualStyle = product.image
            ? `background: #f5f0e1;`
            : `background: linear-gradient(135deg, ${product.color}, ${shadeColor(product.color, -30)});`;

        const originLine = product.withMap 
            ? `<p>📍 ${product.origin}</p>` 
            : '';

        card.innerHTML = `
            <div class="card-visual" style="${visualStyle}">
                ${visualContent}
            </div>
            <div class="card-tap">TAP →</div>
            <div class="card-body">
                <h3>${product.nama}</h3>
                ${originLine}
            </div>
        `;

        if (product.withMap) {
            card.addEventListener('click', () => openStory(product.id));
        } else if (product.series === 'Loose Tea') {
            card.addEventListener('click', () => openLooseStory(product.id));
        } else {
            card.addEventListener('click', () => openJumboStory(product.id));
        }

        if (product.series === 'Gourmet Tea Series') {
            if (gourmet) gourmet.appendChild(card);
        } else if (product.series === 'Signature Tea Series') {
            if (signature) signature.appendChild(card);
        } else if (product.series === 'Fun-Flavor Tea Series') {
            if (funflavor) funflavor.appendChild(card);
        } else if (product.series === 'Jumbo Series') {
            if (jumbo) jumbo.appendChild(card);
        } else {
            if (wasgitel) wasgitel.appendChild(card);
        }
    });
}

function shadeColor(hex, percent) {
    let num = parseInt(hex.replace('#',''), 16),
        amt = Math.round(2.55 * percent),
        R = Math.max(0, Math.min(255, (num >> 16) + amt)),
        G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amt)),
        B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + R*0x10000 + G*0x100 + B).toString(16).slice(1);
}


// ====================================================
// MAP
// ====================================================

let map = null;
let marker = null;
let pulseRingLayer = null;

function initMap() {
    if (map) return;

    map = L.map('map', {
        center: [-2.5, 118],
        zoom: 4.5,
        zoomControl: true,
        attributionControl: false,
        minZoom: 4,
        maxZoom: 9,
        maxBounds: [
            [-15.0, 90.0],
            [10.0, 145.0]
        ],
        maxBoundsViscosity: 0.8,
        zoomSnap: 0.5,
        zoomDelta: 0.5,
        wheelPxPerZoomLevel: 120
    });

    L.imageOverlay('indonesia-map.png', MAP_BOUNDS, {
        opacity: 1,
        interactive: false,
        className: 'custom-map-image',
        alt: 'Peta Indonesia'
    }).addTo(map);

    map.fitBounds(MAP_BOUNDS, { padding: [20, 20] });
}


// ====================================================
// HELPER — BUILD INGREDIENTS
// ====================================================

function buildIngredients(ingredients) {
    return ingredients.map(ing => {
        const iconHTML = ing.iconImg
            ? `<img src="${ing.iconImg}" alt="${ing.name}" class="ingredient-custom-icon">`
            : `<span class="ingredient-icon">${ing.icon}</span>`;

        return `
            <div class="ingredient-item">
                ${iconHTML}
                <span class="ingredient-name">${ing.name}</span>
            </div>
        `;
    }).join('');
}

function buildParagraphs(paragraphs, highlightWord = '') {
    return paragraphs.map(para => {
        const words = para.split(' ').map(word => {
            const cls = (highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase()))
                ? 'word-fade highlight'
                : 'word-fade';
            return `<span class="${cls}">${word}</span>`;
        }).join(' ');

        return `<p>${words}</p>`;
    }).join('');
}

function splitTitleIntoWords(titleId, titleText) {
    const titleEl = document.getElementById(titleId);
    if (!titleEl) return;

    const words = titleText.split(' ');
    titleEl.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(' ');
}


// ====================================================
// SHARED STATE
// ====================================================

const totalSlides = 2;

let activeWordTimers = [];
let currentSlide = 0;
let isSliding = false;

let jumboCurrentSlide = 0;
let jumboIsSliding = false;
let jumboActiveWordTimers = [];


// ====================================================
// OPEN STORY (dengan MAP)
// ====================================================

function resetStoryAnimation() {
    const modal = document.getElementById('storyModal');
    const content = document.getElementById('storyContent');
    if (!content) return;

    modal.classList.remove('active');
    void content.offsetWidth;

    const side = document.getElementById('storySide');
    if (side) side.scrollTop = 0;
}

function populateSlides(product) {
    activeWordTimers.forEach(t => clearTimeout(t));
    activeWordTimers = [];

    const photoEN = document.getElementById('productPhotoEN');
    const photoID = document.getElementById('productPhotoID');

    if (product.image) {
        photoEN.innerHTML = `<img src="${product.image}" alt="${product.nama}">`;
        photoID.innerHTML = `<img src="${product.image}" alt="${product.nama}">`;
    } else {
        photoEN.innerHTML = '';
        photoID.innerHTML = '';
    }

    const ingEN = document.getElementById('ingredientsEN');
    ingEN.innerHTML = buildIngredients(product.ingredientsEN);

    const elEN = document.getElementById('storyTextEN');
    elEN.innerHTML = buildParagraphs(product.storyEN, product.nama);

    const ingID = document.getElementById('ingredientsID');
    ingID.innerHTML = buildIngredients(product.ingredientsID);

    const elID = document.getElementById('storyTextID');
    elID.innerHTML = buildParagraphs(product.storyID, product.nama);

    const ingItemsEN = ingEN.querySelectorAll('.ingredient-item');
    ingItemsEN.forEach((item, i) => {
        const timer = setTimeout(() => {
            item.classList.add('is-revealed');
        }, 900 + i * 100);
        activeWordTimers.push(timer);
    });

    const enWords = elEN.querySelectorAll('.word-fade');
    const storyStartEN = 900 + ingItemsEN.length * 100 + 300;
    const WORD_DELAY_EN = 30;

    enWords.forEach((wordEl, i) => {
        const timer = setTimeout(() => {
            wordEl.classList.add('is-revealed');
        }, storyStartEN + i * WORD_DELAY_EN);
        activeWordTimers.push(timer);
    });
}

function goToSlide(index) {
    if (isSliding) return;
    if (index < 0 || index >= totalSlides) return;

    isSliding = true;
    currentSlide = index;

    const track = document.getElementById('storyTrack');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    track.style.transform = `translateX(-${index * 50}%)`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === totalSlides - 1;

    setTimeout(() => {
        const ingItems = document.querySelectorAll(`.story-slide[data-slide="${index}"] .ingredient-item`);
        ingItems.forEach((item, i) => {
            item.classList.remove('is-revealed');
            setTimeout(() => {
                item.classList.add('is-revealed');
            }, 150 + i * 100);
        });

        const slideEl = document.querySelector(`.story-slide[data-slide="${index}"] .story-text`);
        if (slideEl) {
            const words = slideEl.querySelectorAll('.word-fade');
            words.forEach(w => w.classList.remove('is-revealed'));

            const START_DELAY = 150 + ingItems.length * 100 + 300;
            const WORD_DELAY = 30;

            words.forEach((wordEl, i) => {
                setTimeout(() => {
                    wordEl.classList.add('is-revealed');
                }, START_DELAY + i * WORD_DELAY);
            });
        }

        isSliding = false;
    }, 400);
}

function openStory(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    resetStoryAnimation();
    currentSlide = 0;
    isSliding = false;

    const track = document.getElementById('storyTrack');
    if (track) track.style.transform = 'translateX(0%)';

    document.getElementById('prevSlide').disabled = true;
    document.getElementById('nextSlide').disabled = false;

    document.getElementById('storyTitle').textContent = product.nama;
    splitTitleIntoWords('storyTitle', product.nama);

    document.getElementById('mapBadge').textContent = `📍 ${product.origin}`;
    document.getElementById('storySeries').textContent = product.series;
    document.getElementById('storyOrigin').textContent = `📍 ${product.origin}`;

    populateSlides(product);

    requestAnimationFrame(() => {
        document.getElementById('storyModal').classList.add('active');
    });

    setTimeout(() => {
        initMap();
        map.invalidateSize();

        if (marker) map.removeLayer(marker);
        if (pulseRingLayer) map.removeLayer(pulseRingLayer);

        map.flyTo(product.coords, product.zoom, {
            duration: 1.6,
            easeLinearity: 0.25
        });

        setTimeout(() => {
            const customIcon = L.divIcon({
                className: 'story-marker',
                html: `
                    <div class="custom-marker-wrap">
                        <div class="custom-marker-label" style="color: ${product.color};">
                            ${product.emoji} ${product.nama}
                        </div>
                        <div class="custom-marker-pin" style="background: linear-gradient(135deg, ${product.color}, ${shadeColor(product.color, -30)});">
                            <span class="marker-emoji">${product.emoji}</span>
                        </div>
                        <div class="custom-marker-shadow"></div>
                    </div>
                `,
                iconSize: [60, 76],
                iconAnchor: [30, 76]
            });

            marker = L.marker(product.coords, {
                icon: customIcon,
                riseOnHover: true,
                zIndexOffset: 1000
            }).addTo(map);

            const pulseIcon = L.divIcon({
                className: 'pulse-rings-wrap',
                html: `
                    <div class="pulse-ring r1" style="border-color: ${product.color};"></div>
                    <div class="pulse-ring r2" style="border-color: ${product.color};"></div>
                    <div class="pulse-ring r3" style="border-color: ${product.color};"></div>
                `,
                iconSize: [0, 0],
                iconAnchor: [0, 0]
            });

            pulseRingLayer = L.marker(product.coords, {
                icon: pulseIcon,
                interactive: false,
                zIndexOffset: -100
            }).addTo(map);

        }, 1400);

    }, 200);
}

function closeStory() {
    const modal = document.getElementById('storyModal');
    modal.classList.remove('active');

    activeWordTimers.forEach(t => clearTimeout(t));
    activeWordTimers = [];

    setTimeout(() => {
        if (marker) { map.removeLayer(marker); marker = null; }
        if (pulseRingLayer) { map.removeLayer(pulseRingLayer); pulseRingLayer = null; }
    }, 500);
}


// ====================================================
// OPEN JUMBO STORY (TANPA MAP)
// ====================================================

function resetJumboAnimation() {
    const modal = document.getElementById('jumboModal');
    const content = document.getElementById('jumboContent');
    if (!content) return;

    modal.classList.remove('active');
    void content.offsetWidth;

    const container = document.querySelector('.jumbo-container');
    if (container) container.scrollTop = 0;
}

function populateJumboSlides(product) {
    jumboActiveWordTimers.forEach(t => clearTimeout(t));
    jumboActiveWordTimers = [];

    const photoEN = document.getElementById('jumboPhotoEN');
    const photoID = document.getElementById('jumboPhotoID');

    if (product.image) {
        photoEN.innerHTML = `<img src="${product.image}" alt="${product.nama}">`;
        photoID.innerHTML = `<img src="${product.image}" alt="${product.nama}">`;
    } else {
        photoEN.innerHTML = '';
        photoID.innerHTML = '';
    }

    const ingEN = document.getElementById('jumboIngredientsEN');
    ingEN.innerHTML = buildIngredients(product.ingredientsEN);

    const elEN = document.getElementById('jumboTextEN');
    elEN.innerHTML = buildParagraphs(product.storyEN, product.nama);

    const ingID = document.getElementById('jumboIngredientsID');
    ingID.innerHTML = buildIngredients(product.ingredientsID);

    const elID = document.getElementById('jumboTextID');
    elID.innerHTML = buildParagraphs(product.storyID, product.nama);

    const ingItemsEN = ingEN.querySelectorAll('.ingredient-item');
    ingItemsEN.forEach((item, i) => {
        const timer = setTimeout(() => {
            item.classList.add('is-revealed');
        }, 900 + i * 100);
        jumboActiveWordTimers.push(timer);
    });

    const enWords = elEN.querySelectorAll('.word-fade');
    const storyStartEN = 900 + ingItemsEN.length * 100 + 300;
    const WORD_DELAY_EN = 30;

    enWords.forEach((wordEl, i) => {
        const timer = setTimeout(() => {
            wordEl.classList.add('is-revealed');
        }, storyStartEN + i * WORD_DELAY_EN);
        jumboActiveWordTimers.push(timer);
    });
}

function goToJumboSlide(index) {
    if (jumboIsSliding) return;
    if (index < 0 || index >= totalSlides) return;

    jumboIsSliding = true;
    jumboCurrentSlide = index;

    const track = document.getElementById('jumboTrack');
    const prevBtn = document.getElementById('jumboPrev');
    const nextBtn = document.getElementById('jumboNext');

    track.style.transform = `translateX(-${index * 50}%)`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === totalSlides - 1;

    setTimeout(() => {
        const ingItems = document.querySelectorAll(`#jumboSlider .story-slide[data-slide="${index}"] .ingredient-item`);
        ingItems.forEach((item, i) => {
            item.classList.remove('is-revealed');
            setTimeout(() => {
                item.classList.add('is-revealed');
            }, 150 + i * 100);
        });

        const slideEl = document.querySelector(`#jumboSlider .story-slide[data-slide="${index}"] .story-text`);
        if (slideEl) {
            const words = slideEl.querySelectorAll('.word-fade');
            words.forEach(w => w.classList.remove('is-revealed'));

            const START_DELAY = 150 + ingItems.length * 100 + 300;
            const WORD_DELAY = 30;

            words.forEach((wordEl, i) => {
                setTimeout(() => {
                    wordEl.classList.add('is-revealed');
                }, START_DELAY + i * WORD_DELAY);
            });
        }

        jumboIsSliding = false;
    }, 400);
}

function openJumboStory(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    resetJumboAnimation();
    jumboCurrentSlide = 0;
    jumboIsSliding = false;

    const track = document.getElementById('jumboTrack');
    if (track) track.style.transform = 'translateX(0%)';

    document.getElementById('jumboPrev').disabled = true;
    document.getElementById('jumboNext').disabled = false;

    document.getElementById('jumboTitle').textContent = product.nama;
    splitTitleIntoWords('jumboTitle', product.nama);

    document.getElementById('jumboSeries').textContent = product.series;

    const originText = product.origin && product.origin !== 'Tea N Tales' 
        ? `🍃 ${product.origin}` 
        : `🍃 Tea N Tales — Indonesian Loose Tea`;
    document.getElementById('jumboOrigin').textContent = originText;

    populateJumboSlides(product);

    requestAnimationFrame(() => {
        document.getElementById('jumboModal').classList.add('active');
    });
}

function closeJumboStory() {
    const modal = document.getElementById('jumboModal');
    modal.classList.remove('active');

    jumboActiveWordTimers.forEach(t => clearTimeout(t));
    jumboActiveWordTimers = [];
}


// ====================================================
// OPEN LOOSE STORY (FOTO + LOOSE TEA + GRAMASI)
// ====================================================

function openLooseStory(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('looseModal');
    const photoEl = document.getElementById('loosePhoto');
    const weightEl = document.getElementById('looseWeight');

    // Set foto
    if (product.image) {
        photoEl.innerHTML = `<img src="${product.image}" alt="${product.nama}">`;
    } else {
        photoEl.innerHTML = '';
    }

    // Set gramasi (dipisah pakai bullet •)
    if (product.weights && product.weights.length > 0) {
        const weightsHTML = product.weights
            .map(w => `<span class="loose-weight-item">${w}</span>`)
            .join('<span class="loose-weight-sep">•</span>');

        weightEl.innerHTML = weightsHTML;

        // Trigger animasi reveal setelah modal kebuka
        setTimeout(() => {
            weightEl.querySelectorAll('.loose-weight-item').forEach((item, i) => {
                setTimeout(() => {
                    item.classList.add('is-revealed');
                }, i * 150);
            });
        }, 400);
    } else {
        weightEl.innerHTML = '';
    }

    // Buka modal
    requestAnimationFrame(() => {
        modal.classList.add('active');
    });
}

function closeLooseStory() {
    const modal = document.getElementById('looseModal');
    modal.classList.remove('active');

    // Reset animasi gramasi biar next open tetep animasi
    const weightEl = document.getElementById('looseWeight');
    if (weightEl) {
        weightEl.querySelectorAll('.loose-weight-item').forEach(item => {
            item.classList.remove('is-revealed');
        });
    }
}


// ====================================================
// EVENT LISTENERS
// ====================================================

document.getElementById('closeBtn').addEventListener('click', closeStory);
document.getElementById('backBtn').addEventListener('click', closeStory);

document.getElementById('prevSlide').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextSlide').addEventListener('click', () => goToSlide(currentSlide + 1));

document.getElementById('jumboCloseBtn').addEventListener('click', closeJumboStory);
document.getElementById('jumboBackBtn').addEventListener('click', closeJumboStory);

document.getElementById('jumboPrev').addEventListener('click', () => goToJumboSlide(jumboCurrentSlide - 1));
document.getElementById('jumboNext').addEventListener('click', () => goToJumboSlide(jumboCurrentSlide + 1));

document.getElementById('looseCloseBtn').addEventListener('click', closeLooseStory);
document.getElementById('looseBackBtn').addEventListener('click', closeLooseStory);

// Swipe support — Story Modal
(function initSwipe() {
    const slider = document.getElementById('storySlider');
    if (!slider) return;

    let startX = 0, startY = 0, isDragging = false;

    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;

        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const deltaX = endX - startX;
        const deltaY = endY - startY;

        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            if (deltaX < 0 && currentSlide < totalSlides - 1) goToSlide(currentSlide + 1);
            else if (deltaX > 0 && currentSlide > 0) goToSlide(currentSlide - 1);
        }
    });

    let mouseDown = false;
    slider.addEventListener('mousedown', (e) => {
        mouseDown = true;
        startX = e.clientX;
    });

    slider.addEventListener('mouseup', (e) => {
        if (!mouseDown) return;
        mouseDown = false;
        const deltaX = e.clientX - startX;
        if (Math.abs(deltaX) > 80) {
            if (deltaX < 0 && currentSlide < totalSlides - 1) goToSlide(currentSlide + 1);
            else if (deltaX > 0 && currentSlide > 0) goToSlide(currentSlide - 1);
        }
    });

    slider.addEventListener('mouseleave', () => { mouseDown = false; });
})();

// Swipe support — Jumbo Modal
(function initJumboSwipe() {
    const slider = document.getElementById('jumboSlider');
    if (!slider) return;

    let startX = 0, startY = 0, isDragging = false;

    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;

        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const deltaX = endX - startX;
        const deltaY = endY - startY;

        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            if (deltaX < 0 && jumboCurrentSlide < totalSlides - 1) goToJumboSlide(jumboCurrentSlide + 1);
            else if (deltaX > 0 && jumboCurrentSlide > 0) goToJumboSlide(jumboCurrentSlide - 1);
        }
    });

    let mouseDown = false;
    slider.addEventListener('mousedown', (e) => {
        mouseDown = true;
        startX = e.clientX;
    });

    slider.addEventListener('mouseup', (e) => {
        if (!mouseDown) return;
        mouseDown = false;
        const deltaX = e.clientX - startX;
        if (Math.abs(deltaX) > 80) {
            if (deltaX < 0 && jumboCurrentSlide < totalSlides - 1) goToJumboSlide(jumboCurrentSlide + 1);
            else if (deltaX > 0 && jumboCurrentSlide > 0) goToJumboSlide(jumboCurrentSlide - 1);
        }
    });

    slider.addEventListener('mouseleave', () => { mouseDown = false; });
})();

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const storyModal = document.getElementById('storyModal');
    const jumboModal = document.getElementById('jumboModal');
    const looseModal = document.getElementById('looseModal');

    if (storyModal.classList.contains('active')) {
        if (e.key === 'Escape') closeStory();
        if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
        if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
    }

    if (jumboModal.classList.contains('active')) {
        if (e.key === 'Escape') closeJumboStory();
        if (e.key === 'ArrowRight') goToJumboSlide(jumboCurrentSlide + 1);
        if (e.key === 'ArrowLeft') goToJumboSlide(jumboCurrentSlide - 1);
    }

    if (looseModal.classList.contains('active')) {
        if (e.key === 'Escape') closeLooseStory();
    }
});


// ====================================================
// ANIMASI KATALOG
// ====================================================

function initRevealAnimations() {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('is-visible'), index * 60);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-block, .reveal-header, .card').forEach(el => observer.observe(el));
}

function applyCardStagger() {
    document.querySelectorAll('.card-grid').forEach(grid => {
        const cards = grid.querySelectorAll('.card');
        cards.forEach((card, i) => card.style.transitionDelay = `${i * 0.08}s`);
    });
}

function init3DTilt() {
    document.querySelectorAll('.card').forEach(card => {
        let rafId = null;

        card.addEventListener('mousemove', (e) => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const tiltX = ((y - rect.height/2) / (rect.height/2)) * -8;
                const tiltY = ((x - rect.width/2) / (rect.width/2)) * 8;
                card.style.setProperty('--tilt-x', `${tiltX}deg`);
                card.style.setProperty('--tilt-y', `${tiltY}deg`);
                card.style.setProperty('--glow-x', `${x}px`);
                card.style.setProperty('--glow-y', `${y}px`);
            });
        });

        card.addEventListener('mouseleave', () => {
            if (rafId) cancelAnimationFrame(rafId);
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--tilt-y', '0deg');
        });

        card.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            if (!touch) return;
            const rect = card.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            const tiltX = ((y - rect.height/2) / (rect.height/2)) * -6;
            const tiltY = ((x - rect.width/2) / (rect.width/2)) * 6;
            card.style.setProperty('--tilt-x', `${tiltX}deg`);
            card.style.setProperty('--tilt-y', `${tiltY}deg`);
            card.style.setProperty('--glow-x', `${x}px`);
            card.style.setProperty('--glow-y', `${y}px`);
        }, { passive: true });

        card.addEventListener('touchend', () => {
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--tilt-y', '0deg');
        });
    });
}


// ====================================================
// INIT
// ====================================================

function initApp() {
    renderCards();
    setTimeout(() => {
        applyCardStagger();
        initRevealAnimations();
        init3DTilt();
    }, 50);
}

initApp();

console.log('🍵 Tea & Tales — Landing Page Loaded (27 Varian)');
console.log('📍 Dengan Map: Gourmet & Signature Tea Series');
console.log('🚫 Tanpa Map: Tea Bag, Jumbo');
console.log('📸 Loose Tea (Foto + Multi Gramasi): ' + products.filter(p => p.series === 'Loose Tea').length + ' varian');
console.log('🎨 Custom Icon: buahnaga.png');
console.log(`📦 Total produk: ${products.length}`);