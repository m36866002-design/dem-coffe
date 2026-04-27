export interface MenuItem {
  id: string;
  name: { [key: string]: string };
  description: { [key: string]: string };
  price: string;
  calories?: string;
  category: 'Antipasti' | 'Primi' | 'Secondi' | 'Dolci';
  image?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: {
      it: 'Carpaccio di Manzo',
      en: 'Beef Carpaccio',
      ru: 'Карпаччо из говядины',
      uz: 'Mol go\'shti karpachcho',
      ky: 'Уй этинен карпаччо'
    },
    description: {
      it: 'Filetto di manzo affettato sottilmente, rucola, parmigiano reggiano, olio al tartufo.',
      en: 'Thinly sliced beef fillet, arugula, parmigiano reggiano, truffle oil.',
      ru: 'Тонко нарезанное говяжье филе, руккола, пармезан, трюфельное масло.',
      uz: 'Yupqa to\'g\'ralgan mol go\'shti filesi, rukkola, parmezan, truffel yog\'i.',
      ky: 'Жука кесилген уй этинен жасалган филе, руккола, пармезан, трюфель майы.'
    },
    price: '2400 сом',
    calories: '320 kcal',
    category: 'Antipasti',
  },
  {
    id: '3',
    name: {
      it: 'Tagliatelle al Tartufo',
      en: 'Truffle Tagliatelle',
      ru: 'Тальятелле с трюфелем',
      uz: 'Truffel taliatelle',
      ky: 'Трюфель менен тальятелле'
    },
    description: {
      it: 'Tagliatelle fatte a mano, tartufo nero fresco, burro artigianale, parmigiano stagionato.',
      en: 'Hand-made tagliatelle, fresh black truffle, cultured butter, aged parmigiano.',
      ru: 'Тальятелле ручной работы, свежий черный трюфель, фермерское масло, выдержанный пармезан.',
      uz: 'Qo\'lda tayyorlangan taliatelle, yangi qora truffel, sariyog\', yetilgan parmezan.',
      ky: 'Кол менен жасалган тальятелле, жаңы кара трюфель, сары май, бышкан пармезан.'
    },
    price: '3800 сом',
    calories: '540 kcal',
    category: 'Primi',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800',
  },
  {
    id: '4',
    name: {
      it: 'Risotto ai Frutti di Mare',
      en: 'Seafood Risotto',
      ru: 'Ризотто с морепродуктами',
      uz: 'Dengiz mahsulotlari rizotto',
      ky: 'Деңиз азыктары менен ризотто'
    },
    description: {
      it: 'Riso Acquerello, aragosta, capesante, calamari, infusione di zafferano.',
      en: 'Acquerello rice, lobster, scallops, calamari, saffron infusion.',
      ru: 'Рис Акварелло, лобстер, гребешки, кальмары, настой шафрана.',
      uz: 'Akvarello guruchi, lobster, taroqchalar, kalmar, za\'faron damlamasi.',
      ky: 'Акварелло күрүчү, лобстер, гребешок, кальмар, шафран тундурмасы.'
    },
    price: '4200 сом',
    calories: '480 kcal',
    category: 'Primi',
    image: 'https://images.unsplash.com/photo-1534080333754-01e69239d62a?q=80&w=800',
  },
  {
    id: '5',
    name: {
      it: 'Osso Buco alla Milanese',
      en: 'Milanese Osso Buco',
      ru: 'Оссобуко по-милански',
      uz: 'Osso Buko Milancha',
      ky: 'Миланча оссобуко'
    },
    description: {
      it: 'Stinco di vitello brasato, risotto allo zafferano, gremolata.',
      en: 'Braised veal shank, saffron risotto, gremolata.',
      ru: 'Тушеная телячья голяшка, шафрановое ризотто, гремолата.',
      uz: 'Dimlangan buzoq go\'shti, za\'faron rizotto, gremolata.',
      ky: 'Бышырылган музоо эти, шафран ризоттосу, гремолата.'
    },
    price: '4800 сом',
    calories: '650 kcal',
    category: 'Secondi',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800',
  },
  {
    id: '6',
    name: {
      it: 'Bistecca alla Fiorentina',
      en: 'Florentine Steak',
      ru: 'Стейк по-флорентийски',
      uz: 'Florentsiya steyki',
      ky: 'Флоренция стейки'
    },
    description: {
      it: 'Bistecca T-bone frollata 800g, patate al rosmarino, riduzione di balsamico.',
      en: '800g dry-aged T-bone steak, rosemary potatoes, balsamic reduction.',
      ru: '800-граммовый стейк ти-бон сухой выдержки, картофель с розмарином, бальзамический соус.',
      uz: '800 grammlik quruq saqlangan T-bone steyki, rozmarinli kartoshka, balzamik sousi.',
      ky: '800 граммдык кургак сакталган Т-бөйрөк стейки, розмарин менен картошка, бальзам соусу.'
    },
    price: '8500 сом',
    calories: '1200 kcal',
    category: 'Secondi',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800',
  },
  {
    id: '7',
    name: {
      it: 'Tiramisu Artigianale',
      en: 'Artisanal Tiramisu',
      ru: 'Тирамису ручной работы',
      uz: 'Qo\'lda tayyorlangan tiramisu',
      ky: 'Кол менен жасалган тирамису'
    },
    description: {
      it: 'Crema al mascarpone, savoiardi imbevuti di espresso, cioccolato fondente 70%.',
      en: 'Mascarpone cream, espresso-soaked ladyfingers, 70% dark chocolate.',
      ru: 'Крем маскарпоне, печенье савоярди, пропитанное эспрессо, 70% темный шоколад.',
      uz: 'Maskarpone kremi, espresso so\'rilgan pechenyelar, 70% qora shokolad.',
      ky: 'Маскарпоне креми, эспрессо сиңирилген печеньелер, 70% кара шоколад.'
    },
    price: '1600 сом',
    calories: '450 kcal',
    category: 'Dolci',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800',
  },
  {
    id: '8',
    name: {
      it: 'Panna Cotta al Lampone',
      en: 'Raspberry Panna Cotta',
      ru: 'Панна-котта с малиной',
      uz: 'Malinali panna-kotta',
      ky: 'Малина менен панна-котта'
    },
    description: {
      it: 'Panna cotta alla vaniglia, coulis di lamponi freschi, cristalli di menta.',
      en: 'Vanilla bean panna cotta, fresh raspberry coulis, mint crystals.',
      ru: 'Ванильная панна-котта, свежее малиновое кули, свежая мята.',
      uz: 'Vanil panna-kotta, yangi malina sousi, yalpiz.',
      ky: 'Ваниль панна-коттасы, жаңы малина соусу, жалбыз.'
    },
    price: '1400 сом',
    calories: '310 kcal',
    category: 'Dolci',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800',
  },
];
