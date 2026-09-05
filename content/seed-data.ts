import type {
  Region,
  Culture,
  Food,
  Place,
  Story,
  Media,
} from "@/types/domain";

// ---------------------------------------------------------------------------
// Shared media helpers
// ---------------------------------------------------------------------------

const img = (
  id: string,
  alt: string,
  url = `/images/${id}.jpg`
): Media => ({
  id,
  type: "image",
  url,
  alt,
});

// ---------------------------------------------------------------------------
// Regions
// ---------------------------------------------------------------------------

export const regions: Region[] = [
  {
    id: "reg-jawa-barat",
    name: "Jawa Barat",
    slug: "jawa-barat",
    island: "Jawa",
    summary:
      "Provinsi di bagian barat Pulau Jawa yang kaya akan budaya Sunda, kuliner khas, dan keindahan alam pegunungan.",
    description:
      "Jawa Barat merupakan rumah bagi suku Sunda dengan tradisi yang kuat dalam seni, musik, dan kuliner. Dari pegunungan Bandung hingga pantai selatan Pangandaran, provinsi ini menawarkan keberagaman lanskap dan pengalaman budaya yang mendalam.",
    coverImage: img("cover-jawa-barat", "Pemandangan kota Bandung dari ketinggian"),
    images: [
      img("jabar-1", "Kawah Putih Ciwidey"),
      img("jabar-2", "Kampung Naga Tasikmalaya"),
    ],
    coordinates: { lat: -6.9175, lng: 107.6191 },
    cultureIds: ["cul-sunda", "cul-angklung"],
    foodIds: ["food-batagor", "food-nasi-timbel"],
    placeIds: ["place-kawah-putih", "place-saung-angklung"],
    storyIds: ["story-angklung"],
  },
  {
    id: "reg-bali",
    name: "Bali",
    slug: "bali",
    island: "Bali",
    summary:
      "Pulau Dewata yang terkenal dengan kebudayaan Hindu, pura megah, dan keindahan alam tropis.",
    description:
      "Bali menyimpan warisan budaya Hindu-Bali yang hidup dalam keseharian masyarakatnya. Upacara, tari, ukiran, dan persembahan harian menjadikan pulau ini unik di tengah keberagaman Indonesia.",
    coverImage: img("cover-bali", "Pura Ulun Danu Beratan di tepi danau"),
    images: [
      img("bali-1", "Sawah terasering Tegallalang"),
      img("bali-2", "Tari Kecak saat matahari terbenam"),
    ],
    coordinates: { lat: -8.4095, lng: 115.1889 },
    cultureIds: ["cul-kecak"],
    foodIds: ["food-babi-guling"],
    placeIds: ["place-tanah-lot"],
    storyIds: ["story-barong"],
  },
  {
    id: "reg-sulawesi-selatan",
    name: "Sulawesi Selatan",
    slug: "sulawesi-selatan",
    island: "Sulawesi",
    summary:
      "Provinsi dengan budaya Bugis-Makassar yang kental, rumah adat Toraja, dan panorama karst yang memukau.",
    description:
      "Sulawesi Selatan memadukan budaya maritim Bugis-Makassar dengan tradisi pegunungan Toraja. Dari kota Makassar yang kosmopolitan hingga Tana Toraja dengan upacara Rambu Solo yang megah, setiap sudut menawarkan cerita.",
    coverImage: img("cover-sulsel", "Tongkonan di Tana Toraja"),
    images: [
      img("sulsel-1", "Pantai Losari Makassar"),
      img("sulsel-2", "Rammang-Rammang karst landscape"),
    ],
    coordinates: { lat: -3.6688, lng: 119.9741 },
    cultureIds: ["cul-toraja"],
    foodIds: ["food-coto-makassar"],
    placeIds: ["place-rammang-rammang"],
    storyIds: [],
  },
];

// ---------------------------------------------------------------------------
// Cultures
// ---------------------------------------------------------------------------

export const cultures: Culture[] = [
  {
    id: "cul-sunda",
    name: "Budaya Sunda",
    slug: "budaya-sunda",
    type: "tradition",
    regionId: "reg-jawa-barat",
    summary:
      "Kebudayaan suku Sunda yang meresap dalam bahasa, seni, musik, dan tata krama sehari-hari.",
    description:
      "Budaya Sunda dikenal dengan kelembutannya dalam berbahasa, kekayaan seni pertunjukan seperti wayang golek dan jaipongan, serta filosofi silih asah, silih asih, silih asuh.",
    images: [img("cul-sunda-1", "Pertunjukan wayang golek")],
    sources: [
      {
        id: "src-sunda-1",
        publisher: "Kementerian Pendidikan dan Kebudayaan",
        title: "Ensiklopedi Budaya Sunda",
        url: "https://kemdikbud.go.id",
        accessedAt: "2026-01-15",
      },
    ],
    relatedStoryIds: ["story-angklung"],
    relatedFoodIds: ["food-nasi-timbel"],
    relatedPlaceIds: ["place-saung-angklung"],
  },
  {
    id: "cul-angklung",
    name: "Angklung",
    slug: "angklung",
    type: "music",
    regionId: "reg-jawa-barat",
    summary:
      "Alat musik bambu khas Sunda yang dimainkan dengan cara digoyangkan dan telah diakui UNESCO.",
    description:
      "Angklung adalah alat musik tradisional yang terbuat dari bambu, dimainkan dengan cara digoyangkan sehingga menghasilkan bunyi merdu. Pada 2010, UNESCO mengakui angklung sebagai Warisan Budaya Takbenda Kemanusiaan.",
    images: [img("cul-angklung-1", "Pertunjukan angklung massal")],
    sources: [
      {
        id: "src-angklung-1",
        publisher: "UNESCO",
        title: "Angklung — Intangible Cultural Heritage",
        url: "https://ich.unesco.org/en/RL/indonesian-angklung-00393",
        accessedAt: "2026-02-10",
      },
    ],
    relatedStoryIds: ["story-angklung"],
    relatedFoodIds: [],
    relatedPlaceIds: ["place-saung-angklung"],
  },
  {
    id: "cul-kecak",
    name: "Tari Kecak",
    slug: "tari-kecak",
    type: "dance",
    regionId: "reg-bali",
    summary:
      "Tarian Bali yang ikonik dengan chorus vokal 'cak-cak-cak' tanpa iringan gamelan.",
    description:
      "Tari Kecak diciptakan pada tahun 1930-an oleh Wayan Limbak bersama Walter Spies. Tarian ini menampilkan episode Ramayana dengan puluhan penari duduk melingkar menyuarakan 'cak' secara ritmis.",
    images: [img("cul-kecak-1", "Tari Kecak di Uluwatu")],
    sources: [],
    relatedStoryIds: ["story-barong"],
    relatedFoodIds: [],
    relatedPlaceIds: ["place-tanah-lot"],
  },
  {
    id: "cul-toraja",
    name: "Budaya Toraja",
    slug: "budaya-toraja",
    type: "ceremony",
    regionId: "reg-sulawesi-selatan",
    summary:
      "Tradisi unik Tana Toraja dengan upacara pemakaman Rambu Solo dan rumah adat Tongkonan.",
    description:
      "Masyarakat Toraja memiliki tradisi pemakaman yang sangat megah bernama Rambu Solo, di mana upacara bisa berlangsung berhari-hari. Rumah adat Tongkonan dengan atap melengkung khas menjadi simbol status dan ikatan keluarga.",
    images: [img("cul-toraja-1", "Upacara Rambu Solo")],
    sources: [],
    relatedStoryIds: [],
    relatedFoodIds: ["food-coto-makassar"],
    relatedPlaceIds: ["place-rammang-rammang"],
  },
];

// ---------------------------------------------------------------------------
// Foods
// ---------------------------------------------------------------------------

export const foods: Food[] = [
  {
    id: "food-batagor",
    name: "Batagor",
    slug: "batagor",
    regionIds: ["reg-jawa-barat"],
    summary:
      "Bakso tahu goreng khas Bandung yang disajikan dengan saus kacang gurih.",
    description:
      "Batagor (Bakso Tahu Goreng) adalah jajanan ikonik Bandung berupa tahu dan bakso ikan yang digoreng renyah, disajikan dengan saus kacang, kecap manis, dan air jeruk nipis.",
    images: [img("food-batagor-1", "Sepiring batagor dengan saus kacang")],
    ingredients: ["tahu", "ikan tenggiri", "tepung tapioka", "kacang tanah", "bawang putih"],
    culturalContext: "Jajanan jalanan yang menjadi simbol kuliner kota Bandung.",
    sources: [],
    relatedCultureIds: ["cul-sunda"],
    relatedStoryIds: [],
  },
  {
    id: "food-nasi-timbel",
    name: "Nasi Timbel",
    slug: "nasi-timbel",
    regionIds: ["reg-jawa-barat"],
    summary:
      "Nasi yang dibungkus daun pisang khas Sunda, disajikan dengan lauk lengkap.",
    description:
      "Nasi Timbel adalah sajian nasi putih hangat yang dibungkus dan dikukus dalam daun pisang sehingga beraroma harum. Biasanya disajikan dengan ayam goreng, lalapan, sambal, dan sayur asem.",
    images: [img("food-nasi-timbel-1", "Nasi timbel komplit dengan lauk")],
    ingredients: ["nasi putih", "daun pisang", "ayam goreng", "lalapan", "sambal"],
    sources: [],
    relatedCultureIds: ["cul-sunda"],
    relatedStoryIds: [],
  },
  {
    id: "food-babi-guling",
    name: "Babi Guling",
    slug: "babi-guling",
    regionIds: ["reg-bali"],
    summary:
      "Babi panggang utuh khas Bali yang dibumbui rempah dan diputar di atas bara api.",
    description:
      "Babi Guling adalah hidangan pesta khas Bali berupa babi utuh yang diisi bumbu base genep kemudian dipanggang sambil diputar hingga kulitnya renyah. Hidangan ini kerap hadir dalam upacara adat dan perayaan.",
    images: [img("food-babi-guling-1", "Babi guling siap disajikan")],
    ingredients: ["babi", "base genep", "kunyit", "lengkuas", "serai"],
    culturalContext: "Bagian penting dari upacara dan perayaan Hindu-Bali.",
    sources: [],
    relatedCultureIds: ["cul-kecak"],
    relatedStoryIds: [],
  },
  {
    id: "food-coto-makassar",
    name: "Coto Makassar",
    slug: "coto-makassar",
    regionIds: ["reg-sulawesi-selatan"],
    summary:
      "Sup daging sapi khas Makassar dengan bumbu kacang tanah yang kaya rempah.",
    description:
      "Coto Makassar adalah sup tradisional Bugis-Makassar yang berisi potongan daging sapi dan jeroan, direbus dalam kaldu kacang tanah dengan campuran lebih dari 40 bumbu rempah. Disajikan dengan ketupat atau burasa.",
    images: [img("food-coto-1", "Semangkuk coto Makassar dengan ketupat")],
    ingredients: ["daging sapi", "kacang tanah", "lengkuas", "serai", "ketumbar"],
    sources: [],
    relatedCultureIds: ["cul-toraja"],
    relatedStoryIds: [],
  },
];

// ---------------------------------------------------------------------------
// Places
// ---------------------------------------------------------------------------

export const places: Place[] = [
  {
    id: "place-kawah-putih",
    name: "Kawah Putih",
    slug: "kawah-putih",
    type: "natural",
    regionId: "reg-jawa-barat",
    summary:
      "Danau kawah vulkanik berwarna putih kehijauan di dataran tinggi Ciwidey.",
    description:
      "Kawah Putih terletak di ketinggian 2.430 m di kawasan Gunung Patuha, Ciwidey. Danau kawah ini berubah warna dari hijau ke putih tergantung konsentrasi belerang dan suhu. Udaranya sejuk dengan kabut yang sering menyelimuti.",
    images: [img("place-kawah-putih-1", "Kawah Putih dengan air berwarna hijau keputihan")],
    coordinates: { lat: -7.1661, lng: 107.4023 },
    sources: [],
    relatedCultureIds: [],
    relatedFoodIds: [],
    relatedStoryIds: [],
  },
  {
    id: "place-saung-angklung",
    name: "Saung Angklung Udjo",
    slug: "saung-angklung-udjo",
    type: "cultural",
    regionId: "reg-jawa-barat",
    summary:
      "Pusat pertunjukan dan workshop angklung di Bandung yang mendunia.",
    description:
      "Saung Angklung Udjo didirikan oleh Udjo Ngalagena pada 1966 sebagai tempat pelestarian angklung. Pengunjung bisa menikmati pertunjukan interaktif, belajar memainkan angklung, dan melihat proses pembuatannya.",
    images: [img("place-sau-1", "Pertunjukan di Saung Angklung Udjo")],
    coordinates: { lat: -6.9111, lng: 107.6833 },
    sources: [],
    relatedCultureIds: ["cul-angklung", "cul-sunda"],
    relatedFoodIds: ["food-batagor"],
    relatedStoryIds: ["story-angklung"],
  },
  {
    id: "place-tanah-lot",
    name: "Tanah Lot",
    slug: "tanah-lot",
    type: "religious",
    regionId: "reg-bali",
    summary:
      "Pura ikonik di atas batu karang yang dikelilingi ombak laut Bali.",
    description:
      "Tanah Lot adalah salah satu pura laut paling terkenal di Bali, berdiri di atas batu karang besar di tepi pantai. Pura ini menjadi lokasi favorit untuk menyaksikan matahari terbenam dan merupakan bagian dari rangkaian pura laut pelindung Bali.",
    images: [img("place-tanah-lot-1", "Pura Tanah Lot saat sunset")],
    coordinates: { lat: -8.6213, lng: 115.0868 },
    sources: [],
    relatedCultureIds: ["cul-kecak"],
    relatedFoodIds: [],
    relatedStoryIds: ["story-barong"],
  },
  {
    id: "place-rammang-rammang",
    name: "Rammang-Rammang",
    slug: "rammang-rammang",
    type: "natural",
    regionId: "reg-sulawesi-selatan",
    summary:
      "Hutan batu karst terbesar kedua di dunia yang terletak di Maros, Sulawesi Selatan.",
    description:
      "Rammang-Rammang merupakan kawasan karst seluas ribuan hektar di Kabupaten Maros. Formasi batu kapur menjulang tinggi dikelilingi sungai dan hutan tropis. Terdapat gua prasejarah dengan lukisan tangan tertua di dunia.",
    images: [img("place-rammang-1", "Formasi karst Rammang-Rammang dari sungai")],
    coordinates: { lat: -4.9286, lng: 119.6486 },
    sources: [],
    relatedCultureIds: ["cul-toraja"],
    relatedFoodIds: ["food-coto-makassar"],
    relatedStoryIds: [],
  },
];

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const stories: Story[] = [
  {
    id: "story-angklung",
    title: "Asal-Usul Angklung: Dari Ritual Padi Hingga Panggung Dunia",
    slug: "asal-usul-angklung",
    excerpt:
      "Bagaimana alat musik bambu sederhana dari tanah Sunda melintasi batas negara dan diakui sebagai warisan budaya dunia.",
    body: "Angklung berawal dari kepercayaan masyarakat Sunda kuno bahwa bunyi bambu dapat memanggil Dewi Sri, dewi kesuburan padi. Masyarakat memainkan angklung saat musim tanam dan panen sebagai bagian dari ritual pertanian.\n\nSeiring waktu, angklung berkembang melampaui fungsi ritualnya. Daeng Soetigna pada tahun 1938 menciptakan angklung dengan laras diatonis sehingga bisa memainkan lagu-lagu modern. Muridnya, Udjo Ngalagena, kemudian mendirikan Saung Angklung Udjo pada 1966 yang menjadi pusat pelestarian dan pendidikan angklung.\n\nPada 16 November 2010, UNESCO resmi mengakui angklung Indonesia sebagai Masterpiece of Oral and Intangible Heritage of Humanity. Pengakuan ini menegaskan bahwa angklung bukan sekadar alat musik, melainkan ekspresi identitas budaya yang hidup dan terus berkembang.",
    heroImage: img("story-angklung-hero", "Anak-anak memainkan angklung bersama"),
    publishedAt: "2026-03-15",
    sources: [
      {
        id: "src-story-angklung-1",
        publisher: "UNESCO",
        title: "Indonesian Angklung",
        url: "https://ich.unesco.org/en/RL/indonesian-angklung-00393",
        accessedAt: "2026-02-10",
      },
    ],
    referencedEntityIds: ["cul-angklung", "cul-sunda", "place-saung-angklung", "reg-jawa-barat"],
  },
  {
    id: "story-barong",
    title: "Barong dan Rangda: Pertempuran Abadi Kebaikan Melawan Kejahatan",
    slug: "barong-dan-rangda",
    excerpt:
      "Kisah kosmologis Bali tentang keseimbangan antara dharma dan adharma yang diwujudkan dalam tarian sakral.",
    body: "Dalam kosmologi Bali, keseimbangan alam semesta dijaga melalui hubungan dinamis antara kekuatan baik (dharma) dan buruk (adharma). Barong, makhluk menyerupai singa, merepresentasikan pelindung kebaikan. Rangda, ratu para leak, mewakili kekuatan destruktif.\n\nTari Barong bukan sekadar pertunjukan seni — ia adalah ritual yang dipercaya menjaga keseimbangan spiritual desa. Pertempuran antara Barong dan Rangda selalu berakhir tanpa pemenang mutlak, mencerminkan filosofi Bali bahwa kebaikan dan kejahatan akan selalu ada berdampingan.\n\nPertunjukan Tari Barong biasa dilaksanakan di pura atau area khusus dengan pemain yang terlebih dahulu melakukan upacara pembersihan diri. Penari yang masuk ke dalam topeng Barong dipercaya dirasuki kekuatan pelindung.",
    heroImage: img("story-barong-hero", "Topeng Barong dalam pertunjukan sakral"),
    publishedAt: "2026-04-22",
    sources: [],
    referencedEntityIds: ["cul-kecak", "reg-bali", "place-tanah-lot"],
  },
];
