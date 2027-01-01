const categories=['All','Makeup','Skin Care','Fashion & Styling','Hair Care and Hairstyling'];
const videoBase='./videos/';
const works=[
 [1,'makeup-3','Fenty Beauty','Caviar Crystal lip combo · Reveal'],
 [1,'makeup-1','Girl Cult','Green eyeshadow · Swatches & tutorial'],
 [1,'makeup-4','TIRTIR','Cushion foundation · First impressions'],
 [1,'makeup-2','SHEGLAM','ASMR unboxing & swatches'],
 [2,'skin-4','Get unready with me','Makeup removal & evening routine'],
 [2,'skin-2','Skin prep','Serum, facial massage & moisturiser'],
 [2,'skin-3','Retinoid routine','Six steps · Product walkthrough'],
 [2,'skin-1','Anti-spot routine','Toner pads & eye patches'],
 [3,'fashion-2','H&M × Glenn Martens','Unboxing & outfit transition'],
 [3,'fashion-1','Zalando','Black Friday · Styling a black outfit'],
 [3,'fashion-3','Cider','Old money style · Try-on haul'],
 [3,'fashion-4','Outfit switch','Layering · Look transitions'],
 [4,'hair-3','OLAPLEX','Wash day · Purple hair care ritual'],
 [4,'hair-4','Soft waves','Styling tutorial · Voiceover'],
 [4,'hair-1','42 photos, one hairstyle','Stop-motion curling routine'],
 [4,'hair-blowout','At-home blowout','Round-brush styling · Root volume']
].map(([category,poster,title,format])=>({category,poster,title,format,url:videoBase+poster+'.mp4'}));
const photos={1:'Tina facing the camera with white lashes',6:'Perfume on fresh cherries',11:'Fragrance in angled light',14:'Green eye makeup and palette',17:'Makeup brush detail',22:'Fragrance on a textured throw',41:'Beauty product flat lay',45:'Blush application',60:'Green eyeshadow and dark lipstick',68:'Tina Wolfshtern wearing plum lipstick'};
