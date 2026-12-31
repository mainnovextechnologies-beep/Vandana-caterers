export const menus = [
  {
    slug: 'tiffin-counters', title: 'Tiffin counters', description: 'Fresh dosas, traditional idlis, chutneys and Andhra breakfast favourites.',
    highlights: ['Nellore ghee karam dosa','Gunta ponganalu','Ghee podi idli'],
    groups: [
      {title:'Dosas & tiffins', items:['Mulbagula dosa','Gunta ponganalu','Nellore ghee karam dosa','Podi dosa','Cheese masala dosa','Uthappam','Apalu','Ghee podi idli','Thatta idli','Idli shots','Dibbaroti']},
      {title:'Accompaniments & drinks',items:['Coconut chutney','Red karam','Allam chutney','Mint chutney','Vada curry','Panakam']}
    ]
  },
  {
    slug: 'dinner-menu', title: 'Dinner menu', description: 'Traditional Andhra favourites, biryanis, paneer, Indian breads and comforting accompaniments.',
    highlights: ['Hyderabad dum biryani','Creamy kadai paneer','Muddapappu avakaya rice'],
    groups:[
      {title:'Breads & curries',items:['Puff pulka','Masala kulcha','Creamy kadai paneer','Mixed vegetable kheema curry','Donda peanut fry','Cabbage 65','Vankaya gujju kura']},
      {title:'Rice & regional favourites',items:['Special Hyderabad dum biryani (veg)','Chittimutyala pulav','Mint coriander rice','Muddapappu avakaya rice (live)','Ragi sangati','Bread pulav','White rice']},
      {title:'Dal, soups & accompaniments',items:['Onion raita','Mirchi ka salan','Onion pulusu','Pickles','Powders','Tomato pappu','Sambar','Nimmakaya pappucharu','Rasam','Fryums','Chips','Name papad','Majjiga pulusu','Ulava charu','Cream','Ghee','Kunda perugu']}
    ]
  },
  {
    slug:'chaat-street-food',title:'Chaat & Indian street counters',description:'Live chaat, popular street-style bites and seasonal fresh fruit.',
    highlights:['Dahi gunjiya','Gun pani puri','Bubble pizza'],
    groups:[
      {title:'Chaat counter',items:['Dahi gunjiya','Ragada cutlet','Masala pav bhaji','Chinese bhel','Bread cheese pudla','Kela tikki','Panpatha chaat','Gun pani puri','Corn kurkure mix','Croissant with cholla','Bubble pizza','Spinach cheese puff']},
      {title:'Indian street counter',items:['Groundnuts','Sweet corn kanki','Guava slices','Keera (cucumber)','Pineapple pieces','Star fruit','Khatta meetha mango']}
    ]
  },
  {
    slug:'sweets-global-counters',title:'Sweets & global food counters',description:'Traditional mithai, signature live desserts and international vegetarian food stations.',
    highlights:['Kunafa','Live pasta station','Sushi station'],
    groups:[
      {title:'Cooling items',items:['Biscoff / pistachio milk cake','Seethaphal delight','Guava gulla']},
      {title:'Live items',items:['Tawa mithai','Kunafa','Gulab jamun rabadi','Baked rasagulla','Pancharatan toast','Gond bhel']},
      {title:'Kaju items',items:['Rose anzeer rakhi','Mango delight','Tarquish boat']},
      {title:'Kova items',items:['Butterscotch tikki','Pera']},
      {title:'Bengali items',items:['White chamcham delight','Pineapple bread chamcham']},
      {title:'Italian counter',items:['Live pasta station','Cheesy garlic bread','Malai broccoli','Zucchini paneer roll']},
      {title:'Thai & Japanese counter',items:['Sushi station','Dimsums','Blue pea rice with red curry','Japanese roll (rice paper roll)','Thai pad noodles']},
      {title:'Mongolian counter',items:['Lotus stem with honey chilli sauce','Magallam milk','Mongolian paneer cubes']},
      {title:'Salads & mixtures',items:['Salads','Mixtures']}
    ]
  },
  {
    slug:'ice-cream-paan',title:'Ice cream, fruits & paan',description:'Stone ice cream, assorted flavours, fruits and specialty paan stalls.',
    highlights:['Stone ice cream','Rajbhog','Rajasthan paan stall'],
    groups:[
      {title:'Ice cream & desserts',items:['Stone ice cream','Caramel nuts','Red velvet','Rajbhog','Honey almond','Chicco','Afghan dry fruits']},
      {title:'Fruit & paan stalls',items:['Fruit stalls','Rajasthan paan stall','Strawberry paan','Oreo paan','Dates paan','Chocolate paan','Fire paan','Water bottles']}
    ]
  },
  {
    slug:'drinks-snacks',title:'Welcome drinks & snacks',description:'Refreshing juices, mocktails, nostalgic treats and enjoyable snack stations.',
    highlights:['Guava shot','Mocktail counter','Chocolate fountain'],
    groups:[
      {title:'Welcome drinks & refreshments',items:['Guava shot','Kala jamoon shot','Watermelon juice','Alphonso mango','Strawberry juice','Grape juice','Mocktail counter','Coconut water','Goli soda','Thati munjalu','Sugarcane juice','Water bottles']},
      {title:'Snacks & treats',items:['Popcorn','Sugar candy','Bombay mithai (old memories)','Chocolate fountain','Ice pops & cones','Guntur assorted masalas','Nellore Narayana mixtures','Pastry counter and puddings','Cookies','Live chaat counter (5 varieties)']}
    ]
  }
]
export const poster = menu => '/images/menus/' + menu.slug + '.jpg'
export const thumb = menu => '/images/menus/' + menu.slug + '-512.webp'
