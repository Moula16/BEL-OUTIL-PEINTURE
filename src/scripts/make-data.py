import json, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
items=[
(1,'BRIEND GLITTER 30G',250,'DEC', 'Produits décoratifs', 'glitter'),
(2,'GRATOIRE INOX ARONDE N20',None,'GRA','Grattoirs','scraper-rounded'),
(3,'GRATOIRE INOX ARONDE N25',550,'GRA','Grattoirs','scraper-rounded'),
(4,'GRATOIRE INOX ARONDE N30',600,'GRA','Grattoirs','scraper-rounded'),
(5,'GRATOIRE INOX ARONDE N35',650,'GRA','Grattoirs','scraper-rounded'),
(6,'GRATOIRE INOX ARONDE N40',750,'GRA','Grattoirs','scraper-rounded'),
(7,'GRATOIRE INOX ARONDE N45',850,'GRA','Grattoirs','scraper-rounded'),
(8,'GRATOIRE INOX ARONDE N50',950,'GRA','Grattoirs','scraper-rounded'),
(9,'GRATOIRE INOX ARONDE N60',1100,'GRA','Grattoirs','scraper-rounded'),
(10,'GRATOIRE INOX POINTE N25',550,'GRA','Grattoirs','scraper-pointed'),
(11,'GRATOIRE INOX POINTE N40',750,'GRA','Grattoirs','scraper-pointed'),
(12,'GRATOIRF INOX POINTE N60',1100,'GRA','Grattoirs','scraper-pointed'),
(13,'GRATOIRE INOX ARONDE N10',200,'GRA','Grattoirs','scraper-rounded'),
(14,'GRATOIRE INOX ARONDE N12',220,'GRA','Grattoirs','scraper-rounded'),
(15,'GRATOIRE INOX ARONDE N14',240,'GRA','Grattoirs','scraper-rounded'),
(16,'GRATOIRE INOX ARONDE N16',260,'GRA','Grattoirs','scraper-rounded'),
(17,'GRATOIRE INOX ARONDE N18',280,'GRA','Grattoirs','scraper-rounded'),
(19,'GRATOIRE INOX ARONDE N22',320,'GRA','Grattoirs','scraper-rounded'),
(20,'GRATOIRE INOX ARONDE N24',340,'GRA','Grattoirs','scraper-rounded'),
(22,'GRATOIRE INOX PM 1',160,'GRA','Grattoirs','scraper-rounded'),
(23,'GRATOIRE INOX PM 1.5',180,'GRA','Grattoirs','scraper-rounded'),
(24,'GRATOIRE INOX PM 2',200,'GRA','Grattoirs','scraper-rounded'),
(25,'GRATOIRE INOX PM 2.5',220,'GRA','Grattoirs','scraper-rounded'),
(26,'GRATOIRE INOX PM 3',240,'GRA','Grattoirs','scraper-rounded'),
(27,'GRATOIRE INOX PM 4',260,'GRA','Grattoirs','scraper-rounded'),
(28,'GRATOIRE INOX PM 5',280,'GRA','Grattoirs','scraper-rounded'),
(29,'GRATOIRE INOX PM 6',300,'GRA','Grattoirs','scraper-rounded'),
(30,'GRATOIRE INOX PM MILTIUSAGE',420,'GRA','Grattoirs','scraper-rounded'),
(31,'GRATOIRF INOX PM MILTIUSAGE MAUVE',370,'GRA','Grattoirs','scraper-rounded'),
(32,'LISSEUSE INOX GM 25CM',400,'LIS','Lisseuses','finishing-trowel'),
(33,'LISSEUSE INOX GM 40 CM',600,'LIS','Lisseuses','finishing-trowel'),
(34,'LISSEUSE INOX GM 60CM',800,'LIS','Lisseuses','finishing-trowel'),
(35,'LISSEUSE INOX GM 80CM',1000,'LIS','Lisseuses','finishing-trowel'),
(36,'LISSEUSE PLASTIQUE (KHAYAL)',220,'LIS','Lisseuses','finishing-trowel'),
(37,'PINCEAU BEL N 25 now',130,'PIN','Pinceaux','paint-brush'),
(38,'PINCEAU BEL N 38 now',150,'PIN','Pinceaux','paint-brush'),
(39,'PINCEAU BEL N 50 now',180,'PIN','Pinceaux','paint-brush'),
(40,'PINCEAU BEL N 63now',210,'PIN','Pinceaux','paint-brush'),
(41,'PINCEAU BEL N 75 now',250,'PIN','Pinceaux','paint-brush'),
(42,'PINCEAU BEL N 38',130,'PIN','Pinceaux','paint-brush'),
(43,'PINCEAU BEL N 50',150,'PIN','Pinceaux','paint-brush'),
(44,'PINCEAU BEL N 63',170,'PIN','Pinceaux','paint-brush'),
(45,'PINCEAU BEL N 75',190,'PIN','Pinceaux','paint-brush'),
(46,'PINCEAU BEL N 100',240,'PIN','Pinceaux','paint-brush'),
(47,'PINCEAU SABLI 100',None,'PIN','Pinceaux','paint-brush'),
(48,'PINCEAU SABLI 70',280,'PIN','Pinceaux','paint-brush'),
(49,'ROULEAU A ENRUIRE',850,'ROU','Rouleaux','paint-roller'),
(50,'ROULEAU SATINE 20 CM',None,'ROU','Rouleaux','paint-roller'),
(51,'ROULEAU SATINE 23 CM',420,'ROU','Rouleaux','paint-roller'),
(52,'ROULEAU VINYLE 20 CM',380,'ROU','Rouleaux','paint-roller'),
(53,'ROULEAU VINYLE 23 CM',430,'ROU','Rouleaux','paint-roller'),
(54,'ROULEAU LAQU',400,'ROU','Rouleaux','paint-roller'),
(55,'SUPPOT LISSEUSE END',550,'ACC','Accessoires','extension-pole'),
(56,'MONT 100 CM -DOREE- SILVER -BLACK',1000,'ACC','Accessoires','extension-pole'),
(57,'MONT 80CM -DOREE -SILVER -BLACK',900,'ACC','Accessoires','extension-pole'),
(58,'MONT 50 CM DOREE -SILVER -BLACK',700,'ACC','Accessoires','extension-pole'),
]
counts={}
products=[]
for row,name,price,prefix,category,sample in items:
    counts[prefix]=counts.get(prefix,0)+1
    code=f'{prefix}-{counts[prefix]:03d}'
    review=None
    price_options=[]
    if name=='GRATOIRE INOX ARONDE N20':
        review='Prix en conflit dans la liste source : 500 DA ou 300 DA. Validation requise.'
        price_options=[500,300]
    elif name=='PINCEAU SABLI 100':
        review='Prix marqué au stylo sur la liste. 330 DA à confirmer.'
        price_options=[330]
    elif name=='ROULEAU SATINE 20 CM':
        review='Prix marqué au stylo sur la liste. 390 DA à confirmer.'
        price_options=[390]
    minq=12 if prefix in ('GRA','PIN') else 20 if prefix=='ROU' else 10
    # filenames are kept exactly as the product's French name, including original spelling and spaces
    image=f'/assets/products/{name}.webp'
    products.append({
        'id': f'product-{row:03d}',
        'code': code,
        'sourceRows': [2,18] if name=='GRATOIRE INOX ARONDE N20' else [row],
        'name': name,
        'priceDzd': price,
        'priceNeedsReview': review is not None,
        'priceReviewNote': review,
        'priceCandidatesDzd': price_options,
        'stockQty': None,
        'availability': 'unknown',
        'minimumOrder': minq,
        'categoryId': prefix.lower(),
        'categoryName': category,
        'sortOrder': len(products)+1,
        'image': image,
        'imageIsTemporary': True,
        'publishState': 'needs-review'
    })
# ensure product IDs and codes unique; prices remain null for all three review items
payload={
  'store': 'LE GRAND UNIVERS DE LA PEINTURE',
  'currency': 'DZD',
  'previewMode': True,
  'sampleImagesNotice': 'Images provisoires générées pour la maquette. Elles ne sont pas les photos réelles des produits.',
  'products': products,
  'categories': [
      {'id':'gra','name':'Grattoirs','nameAr':'أدوات الكشط','description':'','sortOrder':1},
      {'id':'lis','name':'Lisseuses','nameAr':'أدوات التسوية','description':'','sortOrder':2},
      {'id':'pin','name':'Pinceaux','nameAr':'الفُرش','description':'','sortOrder':3},
      {'id':'rou','name':'Rouleaux','nameAr':'الرولات','description':'','sortOrder':4},
      {'id':'acc','name':'Accessoires','nameAr':'الإكسسوارات','description':'','sortOrder':5},
      {'id':'dec','name':'Produits décoratifs','nameAr':'مواد زخرفية','description':'','sortOrder':6},
  ]
}
(ROOT/'public/data/products.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2),encoding='utf-8')
print('products',len(products),'with price review',sum(p['priceNeedsReview'] for p in products),'min ranges', {x:sum(p['categoryId']==x for p in products) for x in sorted({p['categoryId'] for p in products})})
