/* Hakka Muse Studio · Offline-ready sample content */
const DICTIONARY_DATA = [
  {id:'mountain',hanzi:'山',category:'自然意象',sixian:'sanˊ',hailu:'sanˋ',mandarin:'shān',english:'mountain · 山',japanese:'yama',rhyme:'an'},
  {id:'moon',hanzi:'月光',category:'自然意象',sixian:'ngiedˋ gongˊ',hailu:'ngied gongˋ',mandarin:'yuè guāng',english:'moonlight · 月光',japanese:'tsukiakari',rhyme:'ong'},
  {id:'wind',hanzi:'風',category:'自然意象',sixian:'fungˊ',hailu:'fungˋ',mandarin:'fēng',english:'wind · 風',japanese:'kaze',rhyme:'ung'},
  {id:'rain',hanzi:'落水',category:'自然意象',sixian:'logˋ suiˋ',hailu:'log shuiˇ',mandarin:'luò shuǐ',english:'rain · 雨水',japanese:'ame',rhyme:'ui'},
  {id:'flower',hanzi:'桐花',category:'自然意象',sixian:'tungˇ faˊ',hailu:'tungˇ faˋ',mandarin:'tóng huā',english:'tung blossom · 桐花',japanese:'kiri no hana',rhyme:'a'},
  {id:'star',hanzi:'星仔',category:'自然意象',sixian:'senˊ eˋ',hailu:'sienˋ eˇ',mandarin:'xīng xing',english:'little star · 星星',japanese:'hoshi',rhyme:'en'},
  {id:'miss',hanzi:'想你',category:'情感',sixian:'xiongˋ ngiˇ',hailu:'siongˊ ngiˇ',mandarin:'xiǎng nǐ',english:'miss you · 想念你',japanese:'aitai',rhyme:'i'},
  {id:'heart',hanzi:'心肝',category:'情感',sixian:'simˊ gonˊ',hailu:'simˋ gonˋ',mandarin:'xīn gān',english:'dear heart · 心肝',japanese:'kokoro',rhyme:'on'},
  {id:'love',hanzi:'惜',category:'情感',sixian:'xiagˋ',hailu:'siagˋ',mandarin:'xī',english:'cherish · 珍惜、疼愛',japanese:'taisetsu',rhyme:'iag'},
  {id:'home',hanzi:'屋下',category:'情感',sixian:'vugˋ haˊ',hailu:'vug haˋ',mandarin:'wū xià',english:'home · 家裡',japanese:'uchi',rhyme:'a'},
  {id:'smile',hanzi:'歡喜',category:'情感',sixian:'fonˊ hiˋ',hailu:'fanˋ hiˇ',mandarin:'huān xǐ',english:'joy · 開心',japanese:'yorokobi',rhyme:'i'},
  {id:'tea',hanzi:'茶',category:'生活美食',sixian:'caˇ',hailu:'caˇ',mandarin:'chá',english:'tea · 茶',japanese:'cha',rhyme:'a'},
  {id:'mochi',hanzi:'粢粑',category:'生活美食',sixian:'ciiˊ baˊ',hailu:'ciiˋ baˋ',mandarin:'cí bā',english:'sticky rice cake · 麻糬',japanese:'mochi',rhyme:'a'},
  {id:'noodle',hanzi:'粄條',category:'生活美食',sixian:'banˋ tiauˇ',hailu:'banˊ tiauˋ',mandarin:'bǎn tiáo',english:'rice noodles · 粄條',japanese:'kome no men',rhyme:'iau'},
  {id:'coffee',hanzi:'咖啡',category:'生活美食',sixian:'gaˊ biˊ',hailu:'gaˋ biˋ',mandarin:'kā fēi',english:'coffee · 咖啡',japanese:'koohii',rhyme:'i'},
  {id:'slow',hanzi:'慢慢來',category:'現代流行',sixian:'manˊ manˊ loiˇ',hailu:'manˋ manˋ loiˇ',mandarin:'màn màn lái',english:'take it easy · 慢慢來',japanese:'yukkuri',rhyme:'oi'},
  {id:'vibe',hanzi:'有感覺',category:'現代流行',sixian:'iuˊ gamˋ gogˋ',hailu:'rhiuˋ gamˊ gog',mandarin:'yǒu gǎn jué',english:'feel the vibe · 有感覺',japanese:'kanji ga suru',rhyme:'og'},
  {id:'cool',hanzi:'當時行',category:'現代流行',sixian:'dongˊ siiˇ hangˇ',hailu:'dongˋ siiˇ hangˋ',mandarin:'dāng shí xíng',english:'so trendy · 很流行',japanese:'ima fu',rhyme:'ang'},
  {id:'dream',hanzi:'夢想',category:'現代流行',sixian:'mungˊ xiongˋ',hailu:'mungˋ siongˊ',mandarin:'mèng xiǎng',english:'dream · 夢想',japanese:'yume',rhyme:'ong'},
  {id:'tomorrow',hanzi:'明仔載',category:'現代流行',sixian:'minˇ eˋ zaiˋ',hailu:'minˋ eˇ zaiˇ',mandarin:'míng tiān',english:'tomorrow · 明天',japanese:'ashita',rhyme:'ai'}
];

const SONG_TEMPLATES = [
 {theme:'山城午後，慢慢亮起來',genre:'山城 City Pop',mood:'懷舊而明亮',bpm:96,instruments:['electric piano','clean guitar','synth bass','soft drums'],vocals:'warm female vocals',lyrics_template:'[Verse 1]\n山頂个風，輕輕吹過个街路\nsanˊ dangˋ ge fungˊ, kiangˊ kiangˊ coi go gie lu\n老屋下个窗，還留等日頭个光\nloˋ vugˋ haˊ ge conˊ, hanˇ liuˇ denˋ ngidˋ teuˇ ge gongˊ\n\n[Chorus]\n行過幾多山，還係想轉屋下\nhangˇ goˋ guiˋ doˊ sanˊ, hanˇ heˋ xiongˋ zonˋ vugˋ haˊ\n你个笑聲，係𠊎心肝个歌\nngiˇ ge seuˋ sangˊ, heˋ ngai simˊ gonˊ ge goˊ'},
 {theme:'雨天窗邊的一杯茶',genre:'木吉他民謠',mood:'安靜而溫柔',bpm:82,instruments:['acoustic guitar','upright bass','light percussion','piano'],vocals:'intimate male vocals',lyrics_template:'[Verse 1]\n窗外落水，茶香慢慢浮起來\nconˊ ngoi logˋ suiˋ, caˇ hiongˊ manˊ manˊ fuˇ hiˋ loiˇ\n你講个故事，陪𠊎聽到天光\nngiˇ gongˋ ge guˋ siiˇ, puiˇ ngai tangˊ doˋ tienˊ gongˊ\n\n[Chorus]\n慢慢來，毋使愁\nmanˊ manˊ loiˇ, mˇ siiˋ seuˇ\n一壺茶个時間，𠊎陪你行\nrhidˋ fuˇ caˇ ge siiˊ gianˊ, ngai puiˇ ngiˇ hangˇ'},
 {theme:'深夜還醒著的夢想',genre:'Lo-fi 讀書節拍',mood:'沉靜而專注',bpm:78,instruments:['lo-fi drums','vinyl crackle','rhodes piano','warm bass'],vocals:'soft airy vocals',lyrics_template:'[Verse 1]\n夜深了，筆尖還在行\nrhiaˋ simˊ loˋ, bidˋ diamˊ hanˇ coi hangˇ\n窗外星仔，陪𠊎尋方向\nconˊ ngoi senˊ eˋ, puiˇ ngai qimˇ fongˊ hiong\n\n[Chorus]\n夢想係遠，毋過心肝有光\nmungˊ xiongˋ heˋ yenˋ, mˇ goˋ simˊ gonˊ iuˊ gongˊ\n明仔載个𠊎，會行得更遠\nminˇ eˋ zaiˋ ge ngai, voiˊ hangˇ dedˋ ginˋ yenˋ'},
 {theme:'把老家的故事唱大聲',genre:'客家搖滾',mood:'熱血而驕傲',bpm:124,instruments:['distorted guitar','live drums','electric bass','brass'],vocals:'powerful group vocals',lyrics_template:'[Verse 1]\n山个背影，刻在𠊎心肝肚\nsanˊ ge boiˋ rhangˋ, kadˋ coi ngai simˊ gonˊ duˋ\n阿婆个歌，唱過幾多寒暑\naˊ poˇ ge goˊ, congˋ goˋ guiˋ doˊ honˇ suˋ\n\n[Chorus]\n大聲唱，𠊎个根在這位\ntaiˊ sangˊ congˋ, ngai ge ginˊ coi liaˋ vui\n千年个話，今晡日還係行\nqienˊ ngienˇ ge fa, gimˊ buˊ ngidˋ hanˇ heˋ hangˇ'},
 {theme:'月光下的古典想像',genre:'電子國風',mood:'空靈而神秘',bpm:102,instruments:['gu zheng','electronic beat','erhu','ambient synth'],vocals:'ethereal female vocals',lyrics_template:'[Verse 1]\n月光照過老街个瓦\nngiedˋ gongˊ ziauˋ goˋ loˋ gieˊ ge ngaˋ\n風仔帶來山林个話\nfungˊ eˋ daiˋ loiˇ sanˊ naˇ ge fa\n\n[Chorus]\n雲頂个星，係毋係你个目珠\niunˇ dangˋ ge senˊ, heˋ mˇ heˋ ngiˇ ge mugˋ zhuˊ\n千年以後，還聽得著這條歌\nqienˊ ngienˇ iˋ heu, hanˇ tangˊ dedˋ doˋ liaˋ tiauˇ goˊ'},
 {theme:'回家吃飯的平凡幸福',genre:'溫馨抒情',mood:'安心而真摯',bpm:72,instruments:['piano','acoustic guitar','strings','soft bass'],vocals:'gentle heartfelt vocals',lyrics_template:'[Verse 1]\n屋下个燈，為𠊎留到當夜\nvugˋ haˊ ge denˊ, vui ngai liuˇ doˋ dongˊ rhiaˋ\n桌頂个菜，係最熟識个香\nzogˋ dangˋ ge coi, heˋ zuiˋ sugˋ sidˋ ge hiongˊ\n\n[Chorus]\n轉屋下，心就毋使愁\nzonˋ vugˋ haˊ, simˊ qiuˊ mˇ siiˋ seuˇ\n一家人坐等，係最好个歌\nrhidˋ gaˊ nginˇ coˊ denˋ, heˋ zuiˋ hoˋ ge goˊ'}
];
