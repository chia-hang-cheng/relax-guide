/* 鬆一下：按摩球與短滾筒使用指南 */
'use strict';

/* ---------- 影片 ---------- */
// shape: wide（一般）／tall（直式短片）／square（正方形）
const VIDEOS = {
  K3PI3qyF6ns: {ch: 'Purusa璞實生活', shape: 'wide'},
  '3mXoNpuS6AA': {ch: '啾c物理治療師', shape: 'tall'},
  POdICImiY48: {ch: '羅伯特物理治療', shape: 'wide'},
  '3fFAwOodbVQ': {ch: 'Coach Hank 肌力體能訓練', shape: 'wide'},
  '4fZ1maVD5FU': {ch: '羅伯特物理治療', shape: 'wide'},
  IvWANqE72vU: {ch: '啾c物理治療師', shape: 'wide'},
  RMC6bQUCsn0: {ch: '樂橙物理治療所', shape: 'wide'},
  QaeqkqLandg: {ch: '佳齡健康', shape: 'square'},
  sXl83fd6D1M: {ch: '羅伯特物理治療', shape: 'wide'},
  '33blh3wWvlU': {ch: 'Purusa璞實生活', shape: 'wide'},
  yLQjt5IWHJ4: {ch: '女子漾', shape: 'tall'},
  '2j8h0IndkZU': {ch: 'GYMEFIT', shape: 'wide'},
  pbo1SGOHSio: {ch: '火金姑的旅程（花蓮慈濟物理治療師簡婕）', shape: 'wide'},
};
const VIDEO_TITLES = {
  K3PI3qyF6ns: '自我按摩四個基本放鬆動作 - 滾筒與按摩球',
  '3mXoNpuS6AA': '肩頸痠痛? 靠按摩球放鬆筋膜吧',
  POdICImiY48: '按摩球舒緩膏肓痛，搭配肩膀活動效果更好',
  '3fFAwOodbVQ': '按摩球：胸肌-自我放鬆（胸大肌、胸小肌）',
  '4fZ1maVD5FU': '滾筒伸展運動，改善駝背和腰痠背痛',
  IvWANqE72vU: '睡前用滾筒釋放壓力，讓你睡得更香甜',
  RMC6bQUCsn0: '滾筒及按摩球放鬆04｜前臂肌群放鬆',
  QaeqkqLandg: '【小球大功用】按摩球放鬆術 - 臀肌',
  sXl83fd6D1M: '只要3分鐘！滾筒放鬆下半身－大腿和小腿',
  '33blh3wWvlU': '大腿後側按摩 上班久坐足請使用',
  yLQjt5IWHJ4: '教你用按摩球放鬆足底筋膜',
  '2j8h0IndkZU': '【肌筋膜放鬆】枕下肌群放鬆',
  pbo1SGOHSio: '胸椎自我鬆動術 打開胸口、擴張呼吸空間',
};

/* ---------- 部位 ---------- */
const GROUPS = [
  {id: 'neck', name: '肩頸與上背'},
  {id: 'arm', name: '手'},
  {id: 'hip', name: '腰與臀部'},
  {id: 'leg', name: '腿與腳'},
];
const PLACE = {seat: '座位上', wall: '靠牆', floor: '地板'};
const TOOL = {ball: '按摩球', peanut: '雙球', roller: '短滾筒'};

const PARTS = [
  {
    id: 'suboccipital', group: 'neck', name: '後腦勺下緣', muscle: '枕下肌群',
    when: '盯螢幕、低頭滑手機久了，後腦勺和脖子交界緊，頭也跟著脹',
    tools: ['peanut'], place: ['floor'], time: '1–2 分鐘',
    versions: [{
      steps: [
        '先用手摸後腦勺最凸的那塊骨頭，往下大約三指寬，就是要放鬆的位置。',
        '仰躺、膝蓋彎起，雙球橫放在這個位置，兩顆球左右各一顆。',
        '讓頭的重量自然放在球上，肩膀放鬆、正常呼吸。',
        '吐氣時下巴慢慢往內收，吸氣時回來，各 3 秒左右，做 10 次。',
        '頭慢慢往左、往右轉一點點，做 10 次。',
      ],
    }],
    tip: '頭只是放著就很痛的話，在頭和球之間墊一條軟毛巾。第一次先做 30 秒，習慣了再加長。',
    avoid: '球不要往下滑到脖子中段，那裡是頸椎，壓了比較危險。頭暈、眼花或手麻就停。',
    videos: [{id: '2j8h0IndkZU'}],
  },
  {
    id: 'neck', group: 'neck', name: '肩頸', muscle: '上斜方肌',
    when: '肩膀硬得像扛了東西、常常不自覺聳肩、打一整天電腦',
    tools: ['ball'], place: ['wall', 'floor'], time: '每側 1 分鐘',
    versions: [{
      title: '靠牆版',
      steps: [
        '背對牆站，腳離牆大約半步。',
        '球放在脖子和肩膀中間、肩膀最高點往後一點的肌肉上，用背把球頂在牆上。',
        '膝蓋微彎再站直，讓球在這一小塊範圍上下滾。',
        '找到最痠的點就停住，深呼吸 5 次，每次吐氣讓肩膀往下放。',
      ],
    }, {
      title: '躺著版',
      steps: ['仰躺、膝蓋彎起，球放在同樣的位置，用腳推地讓身體上下移動。'],
    }],
    plus: '停在痠點時，頭慢慢往另一側傾、再回正，做 5 次。',
    avoid: '不要壓在脖子的側面和前面，也不要壓在頸椎的骨頭上。',
    videos: [{id: '3mXoNpuS6AA'}],
  },
  {
    id: 'rhomboid', group: 'neck', name: '肩胛骨內側', muscle: '菱形肌，俗稱膏肓',
    when: '兩片肩胛骨中間痠、駝背坐久了背後很緊',
    tools: ['ball'], place: ['wall', 'floor'], time: '每側 1–2 分鐘',
    versions: [{
      steps: [
        '雙手交叉抱胸，讓肩胛骨往兩旁打開。',
        '球放在脊椎和肩胛骨中間（不要放在脊椎上），背靠牆。',
        '膝蓋彎、伸，讓球沿著肩胛骨內側上下滾；也可以左右小幅移動。',
        '找到痠點就停住，深呼吸 5 次。',
      ],
    }],
    plus: '停在痠點時，同一側的手臂慢慢往上舉到最高、再放下，做 10 到 15 次。手往斜前方舉（不要從正側邊），肩膀比較不會卡。',
    tip: '想要力道大一點，改成躺在地上做，球放在一樣的位置。',
    avoid: '球不要直接壓在脊椎的骨頭上。',
    videos: [{id: 'POdICImiY48', start: 15}],
  },
  {
    id: 'chest', group: 'neck', name: '胸前', muscle: '胸大肌、胸小肌',
    when: '圓肩、肩膀往前縮、胸口覺得悶緊',
    tools: ['ball'], place: ['wall'], time: '每側 1 分鐘',
    versions: [{
      steps: [
        '面對牆站，或站在門框旁邊。',
        '球放在鎖骨下方、靠近腋下前側的胸肌上，用身體把球壓向牆。',
        '身體小範圍上下、左右移動，找到痠點。',
        '停住，深呼吸 5 次。',
      ],
    }],
    plus: '停在痠點時，同一側的手臂貼著牆往上滑、再放下來，做 8 次。',
    avoid: '不要壓在鎖骨和胸骨上。位置可以往外、往腋下靠一點，避開胸部組織。',
    videos: [{id: '3fFAwOodbVQ', start: 2}],
  },
  {
    id: 'tspine', group: 'neck', name: '上背', muscle: '胸椎周圍',
    when: '駝背、上背僵硬，坐一整天想挺直卻挺不起來',
    tools: ['roller', 'peanut'], place: ['floor'], time: '2–3 分鐘',
    versions: [{
      title: '滾筒版：滾動',
      steps: [
        '坐在地上、膝蓋彎起，滾筒橫放在背後，位置對準肩胛骨下緣。',
        '雙手扶著後腦勺，手肘往前收、下巴微收。',
        '屁股抬起來，用腳推地，讓滾筒在肩胛骨下緣到肩膀上緣之間來回滾 8 到 10 次。',
      ],
    }, {
      title: '滾筒版：伸展',
      steps: [
        '屁股放回地上，雙手抱頭、手肘往中間夾緊，小腹收緊。',
        '吸氣時上背以滾筒當支點慢慢往後仰，吐氣時回到原位，做 10 次。',
        '把滾筒往上移一點（大約一個拳頭），再做一輪。',
      ],
    }, {
      title: '雙球版',
      steps: [
        '仰躺、膝蓋彎起，雙球橫放在上背，讓脊椎卡在兩顆球中間，先從肩胛骨下緣開始。',
        '雙手抱胸，頭和上半身慢慢微微捲起、再躺回去，做 3 到 5 次。',
        '屁股抬起一點，身體往下挪，讓球往上移一節（大約 2 到 3 公分），再做一次。一路做到肩膀上緣。',
      ],
    }],
    tip: '這支滾筒表面有凸起，躺在上面做伸展會比較痛，建議背後先墊一條毛巾。滾筒是整片一起鬆，雙球是一節一節處理，可以先滾筒再雙球。雙球躺著不舒服，也可以背靠牆站著做。',
    avoid: '只做上背，滾筒和球都不要放到腰和脖子。往後仰時如果腰快要拱起來，就是小腹沒收緊，先回到原位。',
    videos: [
      {id: '4fZ1maVD5FU', start: 64, label: '滾筒伸展'},
      {id: 'pbo1SGOHSio', start: 45, label: '雙球版'},
    ],
  },
  {
    id: 'lats', group: 'neck', name: '腋下後側', muscle: '背闊肌',
    when: '手舉高會卡、肩膀外側到腋下一帶很緊',
    tools: ['roller'], place: ['floor'], time: '每側 1 分鐘',
    versions: [{
      steps: [
        '側躺，下面那隻手往頭頂伸直，滾筒放在腋下後方、肋骨側邊。',
        '上面的腳跨到前面踩地，幫忙控制力道。',
        '身體小幅度上下滾，範圍是腋下到肋骨中段。',
        '身體稍微往前轉、往後轉，找到最緊的角度停住，深呼吸 5 次。',
      ],
    }],
    plus: '壓在痠點上，手臂往內轉、往外轉，一來一回算一次，做 12 次。',
    tip: '脖子會痠的話，用下面那隻手撐住頭。',
    avoid: '不要壓在腋窩正中間，那裡有神經和血管。手開始麻就移開。',
    videos: [{id: 'IvWANqE72vU', start: 230, end: 302}],
  },
  {
    id: 'forearm', group: 'arm', name: '前臂和手掌', muscle: '滑鼠手',
    when: '打字、用滑鼠、滑手機一整天，前臂痠、手腕緊',
    tools: ['ball', 'roller'], place: ['seat'], time: '每側 1–2 分鐘',
    versions: [{
      title: '前臂',
      steps: [
        '前臂放在桌上、手心朝上，球放在前臂下面（靠手肘那一半最常緊）。',
        '另一隻手壓在前臂上加一點力，前臂慢慢往前、往後移動。',
        '翻成手心朝下，換滾前臂的另一面（打字時出力的那一面）。',
        '用滾筒也可以：滾筒放桌上，前臂壓著來回滾。',
      ],
    }, {
      title: '手掌',
      steps: ['手掌壓著球在桌上慢慢畫圈，大拇指根部那塊肉多停一下。'],
    }],
    plus: '停在痠點時，手腕慢慢往上翹、往下彎，或手指張開再握拳，做 10 次。',
    avoid: '手腕內側的正中間不要用力壓。手指開始麻就換位置。',
    videos: [{id: 'RMC6bQUCsn0'}],
  },
  {
    id: 'glute', group: 'hip', name: '臀部', muscle: '臀肌、梨狀肌',
    when: '坐久了屁股痠、腰痠，或走路時臀部緊緊的',
    tools: ['ball', 'roller'], place: ['seat', 'floor'], time: '每側 1–2 分鐘',
    versions: [{
      title: '座位版',
      steps: [
        '坐在椅子上，把球放在一邊屁股下面（大概是褲子後口袋的位置）。',
        '身體慢慢往那一側傾斜加重，小範圍前後左右移動。',
        '找到痠點就停住，深呼吸 5 次。',
      ],
    }, {
      title: '地板版',
      steps: [
        '坐在地上、雙手往後撐，球放在一側屁股下面。',
        '同一側的腳踝跨到另一腳的膝蓋上（翹腳），身體往這側傾。',
        '慢慢小範圍滾動。換成滾筒也可以，坐在滾筒上做一樣的動作。',
      ],
    }],
    tip: '兩顆球一邊放一顆，左右可以同時做，時間省一半。',
    avoid: '避開坐骨（坐下時壓到的那塊硬骨頭）和尾椎。如果有麻、刺痛往腳的方向傳，馬上把球移開。',
    videos: [{id: 'QaeqkqLandg'}],
  },
  {
    id: 'waist', group: 'hip', name: '腰側', muscle: '腰方肌',
    when: '腰的兩側痠，久站或久坐後腰很緊',
    tools: ['ball', 'peanut'], place: ['wall'], time: '1–2 分鐘',
    versions: [{
      title: '雙球版（兩側一起）',
      steps: [
        '雙球橫放在腰後，脊椎卡在兩顆球中間，背靠牆站。',
        '身體輕輕靠上去，膝蓋微彎再伸直，讓球在最下面一根肋骨到骨盆上緣之間小範圍上下滾。',
        '找到痠點就停住，深呼吸 5 次。',
      ],
    }, {
      title: '單球版（一次一側）',
      steps: [
        '背對牆站，球放在腰的側後方：最下面一根肋骨和骨盆上緣之間，離脊椎大約一個手掌寬的肌肉上。',
        '身體輕輕靠上去，膝蓋微彎再伸直，讓球小範圍上下滾。',
        '找到痠點就停住，深呼吸 5 次。',
      ],
    }],
    tip: '腰比較敏感，力道從輕的開始。很多腰痠其實是臀部和大腿後側太緊，建議先做那兩個部位。',
    avoid: '不要壓脊椎正中間。腰靠牆做就好，不要躺在球或滾筒上壓腰。腰痛同時腳麻、腳沒力，請先看醫生。',
    videos: [],
  },
  {
    id: 'quad', group: 'leg', name: '大腿前側', muscle: '股四頭肌',
    when: '爬山、跑步、走很多路之後，大腿前面又緊又痠',
    tools: ['roller'], place: ['floor'], time: '每側 1–2 分鐘',
    versions: [{
      steps: [
        '趴著、手肘撐地，滾筒橫放在大腿前側下面。',
        '用手臂推、拉身體，讓滾筒從骨盆下方滾到膝蓋上方。',
        '腳尖往內轉、往外轉，就能滾到大腿偏內側和偏外側的地方。',
        '找到痠點停住，膝蓋慢慢彎起、伸直，做 5 次。',
      ],
    }],
    tip: '兩腳一起壓比較輕；想要力道大一點，改成一次一隻腳，另一隻腳放旁邊。',
    avoid: '不要滾過膝蓋骨。腰往下塌會痠的話，肚子稍微收緊。',
    videos: [{id: 'sXl83fd6D1M', start: 123, end: 175}],
  },
  {
    id: 'itb', group: 'leg', name: '大腿外側', muscle: '股外側肌、闊筋膜張肌',
    when: '跑步、騎車、爬樓梯之後，大腿外側緊',
    tools: ['roller', 'ball'], place: ['floor'], time: '每側 1 分鐘',
    versions: [{
      steps: [
        '側躺，滾筒放在大腿外側下面，下面那隻手的手肘撐地。',
        '上面的腳跨到前面踩地，分擔體重、控制力道。',
        '從髖部下方滾到膝蓋上方，慢慢來回。',
      ],
    }],
    tip: '大腿外側正中間那條筋（髂脛束）通常很痛，而且本來就很硬，不用硬滾。身體稍微往前或往後轉，滾偏前、偏後的肌肉會比較有感。褲子側邊口袋附近（髖部前外側）可以改用球壓。',
    avoid: '痛到憋氣就是太大力了，上面那隻腳多踩一點地分擔。',
    videos: [{id: 'sXl83fd6D1M', start: 51, end: 78}],
  },
  {
    id: 'hamstring', group: 'leg', name: '大腿後側', muscle: '膕旁肌',
    when: '久坐、彎腰手碰不到腳尖、大腿後面緊',
    tools: ['ball', 'roller'], place: ['seat', 'floor'], time: '每側 1–2 分鐘',
    versions: [{
      title: '座位版',
      steps: [
        '坐在硬一點的椅子上，把球或滾筒墊在大腿後側和椅面之間，先放在靠近膝蓋上方的位置。',
        '膝蓋慢慢伸直、再彎回來，做 10 次。',
        '把球往臀部方向移一點，再做 10 次。',
        '腳尖朝內、朝外各做幾次，大腿後側的內外兩邊都會壓到。',
      ],
    }, {
      title: '地板版',
      steps: ['坐在地上，滾筒放在大腿後側下面，雙手撐地、屁股抬起，從臀部下緣滾到膝蓋上方。'],
    }],
    avoid: '不要壓在膝蓋正後方的凹窩。',
    videos: [
      {id: '33blh3wWvlU', label: '座位版'},
      {id: 'sXl83fd6D1M', start: 33, end: 51, label: '地板版'},
    ],
  },
  {
    id: 'calf', group: 'leg', name: '小腿', muscle: '腓腸肌、比目魚肌',
    when: '走很多路、久站、穿高跟鞋，小腿緊、腫',
    tools: ['roller'], place: ['floor', 'seat'], time: '每側 1–2 分鐘',
    versions: [{
      title: '地板版',
      steps: [
        '坐在地上，小腿肚放在滾筒上，雙手在身後撐地。',
        '屁股抬起來，從腳跟上方滾到膝蓋下方。',
        '腳尖轉內、轉外，小腿肚的內側、外側都滾到。',
        '找到痠點停住，腳踝勾起、放下，做 10 次。',
      ],
    }, {
      title: '座位版',
      steps: ['坐著把一隻腳踩在椅子邊緣，雙手握住滾筒兩端，像擀麵棍一樣在小腿肚上來回滾。'],
    }],
    tip: '地板版想加強力道，就把另一隻腳疊上來。',
    avoid: '不要滾膝蓋後方的凹窩。有靜脈曲張的地方不要滾。',
    videos: [{id: 'sXl83fd6D1M', start: 0, end: 33}],
  },
  {
    id: 'foot', group: 'leg', name: '腳底', muscle: '足底筋膜',
    when: '久站、走很多路，或早上下床第一步腳底緊',
    tools: ['ball'], place: ['seat'], time: '1–2 分鐘',
    versions: [{
      steps: [
        '脫鞋（穿襪子也可以），坐著把球踩在腳底下。',
        '從腳跟往前滾到腳趾根部，再滾回來，足弓內側那一條多停一下。',
        '找到痠點停住，腳趾慢慢抓起、放開，做 10 次。',
        '想要力道大一點，可以站起來扶著桌子踩，但不要整個人的重量都壓上去。',
      ],
    }],
    tip: '有兩顆球，兩隻腳可以一起踩，在辦公桌下就能做。有顆粒的球很適合腳底。',
    avoid: '腳底有傷口或剛扭到腳，先不要做。',
    videos: [{id: 'yLQjt5IWHJ4'}],
  },
];

/* ---------- 組合菜單 ---------- */
// side：L／R／B 會在標題後加「左邊／右邊／雙腳一起」
const ROUTINES = [
  {
    id: 'desk', name: '座位上 4 分鐘', place: 'seat',
    desc: '不用起身、不用換衣服，球放在腳下或桌上就能做。',
    steps: [
      {part: 'foot', side: 'B', sec: 60, cue: '一腳踩一顆，從腳跟滾到腳趾根部，找到痠點就停住、腳趾抓放'},
      {part: 'forearm', side: 'L', sec: 45, cue: '前臂壓在球上，另一隻手往下壓、慢慢滾'},
      {part: 'forearm', side: 'R', sec: 45, cue: '換手，停在痠點時手腕上下彎'},
      {part: 'hamstring', side: 'L', sec: 45, cue: '球墊在大腿下，膝蓋慢慢伸直、彎回來'},
      {part: 'hamstring', side: 'R', sec: 45, cue: '換腳，一樣伸直、彎回來'},
    ],
  },
  {
    id: 'wall', name: '一面牆 5 分鐘', place: 'wall',
    desc: '肩頸、膏肓、胸前一次處理，下班前在牆邊做。',
    steps: [
      {part: 'neck', side: 'L', sec: 45, cue: '背靠牆，球在脖子和肩膀中間，膝蓋微彎上下滾'},
      {part: 'neck', side: 'R', sec: 45, cue: '換邊，找到痠點停住、肩膀往下放'},
      {part: 'rhomboid', side: 'L', sec: 60, cue: '雙手抱胸，球在脊椎和肩胛骨中間上下滾'},
      {part: 'rhomboid', side: 'R', sec: 60, cue: '換邊，停在痠點時手臂往前舉高再放下'},
      {part: 'chest', side: 'L', sec: 45, cue: '面對牆，球在鎖骨下方靠腋下，小範圍移動'},
      {part: 'chest', side: 'R', sec: 45, cue: '換邊，停住時手臂貼牆往上滑'},
    ],
  },
  {
    id: 'phone', name: '低頭族 4 分鐘', place: 'floor',
    desc: '盯螢幕、滑手機一整天，從後腦勺一路鬆到上背。要先把兩顆球綁成雙球。',
    steps: [
      {part: 'suboccipital', sec: 60, cue: '雙球在後腦勺下緣，小幅度點頭、轉頭'},
      {part: 'tspine', sec: 90, cue: '雙球夾著脊椎，上半身微捲再躺回，每次往上移一節'},
      {part: 'lats', side: 'L', sec: 45, cue: '側躺，滾筒在腋下後方，小幅度上下滾'},
      {part: 'lats', side: 'R', sec: 45, cue: '換邊，身體往前、往後轉找最緊的角度'},
    ],
  },
  {
    id: 'sitlong', name: '久坐解方 6 分鐘', place: 'floor',
    desc: '坐一整天之後，從臀部、大腿後側到小腿一路鬆下來。',
    steps: [
      {part: 'glute', side: 'L', sec: 60, cue: '坐在球上翹腳，身體往這側傾，小範圍滾'},
      {part: 'glute', side: 'R', sec: 60, cue: '換邊，避開坐骨和尾椎'},
      {part: 'hamstring', side: 'L', sec: 60, cue: '滾筒在大腿後側，從臀部下緣滾到膝蓋上方'},
      {part: 'hamstring', side: 'R', sec: 60, cue: '換腳，腳尖朝內、朝外各滾幾下'},
      {part: 'calf', side: 'L', sec: 60, cue: '小腿放在滾筒上，屁股抬起前後滾'},
      {part: 'calf', side: 'R', sec: 60, cue: '換腳，停在痠點時腳踝勾起、放下'},
    ],
  },
];

/* ---------- 工具函式 ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const partById = Object.fromEntries(PARTS.map(p => [p.id, p]));

function videoHTML(v, labelOverride) {
  const meta = VIDEOS[v.id] || {shape: 'wide'};
  const cls = meta.shape === 'tall' ? ' v-tall' : meta.shape === 'square' ? ' v-square' : '';
  const startTxt = v.start ? `從 ${mmss(v.start)} 開始` : '';
  const ytUrl = `https://www.youtube.com/watch?v=${v.id}${v.start ? `&t=${v.start}s` : ''}`;
  const label = labelOverride || VIDEO_TITLES[v.id] || '';
  return `
    <div class="vbox${cls}" data-id="${v.id}" data-start="${v.start || ''}" data-end="${v.end || ''}" role="button" tabindex="0" aria-label="播放影片：${esc(label)}">
      <img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="">
      <span class="vplay"></span>
      ${startTxt ? `<span class="vstart">${startTxt}</span>` : ''}
    </div>
    <div class="vcap"><span>${esc(label)}・${esc(meta.ch || '')}</span><a href="${ytUrl}" target="_blank" rel="noopener">在 YouTube 開啟</a></div>`;
}

function playVideo(box) {
  const id = box.dataset.id, start = box.dataset.start, end = box.dataset.end;
  const q = new URLSearchParams({autoplay: '1', playsinline: '1', rel: '0', modestbranding: '1'});
  if (start) q.set('start', start);
  if (end) q.set('end', end);
  box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?${q}" title="YouTube 影片" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  box.style.cursor = 'default';
  box.removeAttribute('role');
}

/* ---------- 畫部位卡 ---------- */
function renderParts() {
  const index = $('#part-index');
  const cards = $('#cards');
  index.innerHTML = GROUPS.map(g => `
    <div class="pi-group"><h3>${g.name}</h3><div class="pi-list">
      ${PARTS.filter(p => p.group === g.id).map(p => `<a href="#p-${p.id}" data-part="${p.id}">${p.name}</a>`).join('')}
    </div></div>`).join('');

  cards.innerHTML = GROUPS.map(g => `
    <h3 class="group-title" id="g-${g.id}">${g.name}</h3>
    ${PARTS.filter(p => p.group === g.id).map(cardHTML).join('')}`).join('');
}

function cardHTML(p) {
  const tags = [
    ...p.tools.map(t => `<span class="tag tag-${t}">${TOOL[t]}</span>`),
    ...p.place.map(pl => `<span class="tag tag-${pl}">${PLACE[pl]}</span>`),
    `<span class="tag tag-time">${p.time}</span>`,
  ].join('');
  const versions = p.versions.map(v => `
    ${v.title ? `<p class="ver-title">${v.title}</p>` : ''}
    <ol class="steps">${v.steps.map(s => `<li>${s}</li>`).join('')}</ol>`).join('');
  let vids = '';
  if (p.videos.length === 1) {
    vids = `<div class="video-slot">${videoHTML(p.videos[0])}</div>`;
  } else if (p.videos.length > 1) {
    vids = `<div class="vtabs">${p.videos.map((v, i) => `<button data-i="${i}" class="${i ? '' : 'is-on'}">影片：${v.label}</button>`).join('')}</div>
      ${p.videos.map((v, i) => `<div class="video-slot" data-i="${i}" ${i ? 'hidden' : ''}>${videoHTML(v)}</div>`).join('')}`;
  }
  return `
  <details class="card" id="p-${p.id}" data-place="${p.place.join(' ')}">
    <summary>
      <div><span class="card-name">${p.name}</span><span class="card-muscle">${p.muscle}</span></div>
      <div class="card-when">${p.when}</div>
      <div class="tags">${tags}</div>
    </summary>
    <div class="card-body">
      ${versions}
      ${p.plus ? `<div class="box box-plus"><b>加強做法</b>${p.plus}</div>` : ''}
      ${p.tip ? `<div class="box box-tip"><b>小提醒</b>${p.tip}</div>` : ''}
      ${p.avoid ? `<div class="box box-avoid"><b>避開</b>${p.avoid}</div>` : ''}
      ${vids}
    </div>
  </details>`;
}

/* ---------- 組合菜單 ---------- */
function renderRoutines() {
  $('#routine-list').innerHTML = ROUTINES.map(r => {
    const total = r.steps.reduce((a, s) => a + s.sec, 0);
    const merged = [];
    r.steps.forEach(s => {
      const last = merged[merged.length - 1];
      if (last && last.part === s.part) { last.sec += s.sec; last.sides++; } else merged.push({part: s.part, sec: s.sec, sides: 1, both: s.side === 'B'});
    });
    return `
    <div class="routine">
      <div class="routine-head"><h3>${r.name}</h3><span class="tag tag-${r.place}">${PLACE[r.place]}</span></div>
      <p>${r.desc}</p>
      <ol>${merged.map(m => `<li><a href="#p-${m.part}" data-open="${m.part}">${partById[m.part].name}</a><span class="sec">${m.sides > 1 ? '左右各 ' + (m.sec / m.sides) : (m.both ? '雙腳一起 ' : '') + m.sec} 秒</span></li>`).join('')}</ol>
      <button class="btn btn-main" data-routine="${r.id}">開始（約 ${Math.round(total / 60)} 分鐘）</button>
    </div>`;
  }).join('');
}

function renderCredits() {
  const seen = new Map();
  Object.entries(VIDEO_TITLES).forEach(([id, t]) => seen.set(id, t));
  $('#credit-list').innerHTML = [...seen].map(([id, t]) =>
    `<li>${esc(VIDEOS[id].ch)}〈<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${esc(t)}</a>〉</li>`).join('');
}

/* ---------- 篩選 ---------- */
function applyFilter(place) {
  $$('.filter .chip').forEach(c => c.classList.toggle('is-on', c.dataset.place === place));
  PARTS.forEach(p => {
    const show = place === 'all' || p.place.includes(place);
    $(`#p-${p.id}`).classList.toggle('is-hidden', !show);
    $(`.pi-list a[data-part="${p.id}"]`).classList.toggle('is-hidden', !show);
  });
  GROUPS.forEach(g => {
    const any = PARTS.some(p => p.group === g.id && (place === 'all' || p.place.includes(place)));
    $(`#g-${g.id}`).style.display = any ? '' : 'none';
  });
  $$('.pi-group').forEach(div => {
    div.style.display = $$('a:not(.is-hidden)', div).length ? '' : 'none';
  });
}

function openPart(id) {
  const card = $(`#p-${id}`);
  if (!card) return;
  if (card.classList.contains('is-hidden')) applyFilter('all');
  card.open = true;
  requestAnimationFrame(() => card.scrollIntoView({behavior: 'smooth', block: 'start'}));
}

/* ---------- 計時播放器 ---------- */
const PREP = 5; // 換位置的準備秒數
const RING = 326.73;
const pl = {routine: null, queue: [], i: 0, left: 0, total: 0, timer: null, paused: false, lock: null, audio: null};

function buildQueue(r) {
  const q = [];
  r.steps.forEach((s, idx) => {
    const part = partById[s.part];
    const sideTxt = s.side === 'L' ? '左邊' : s.side === 'R' ? '右邊' : s.side === 'B' ? '雙腳一起' : '';
    const title = `${part.name}${sideTxt ? '・' + sideTxt : ''}`;
    q.push({kind: 'prep', sec: PREP, title, cue: idx === 0 ? '準備好工具，就位' : '換位置', step: idx});
    q.push({kind: 'go', sec: s.sec, title, cue: s.cue, step: idx});
  });
  return q;
}

function beep(freq = 880, dur = 0.15) {
  try {
    if (!pl.audio) pl.audio = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = pl.audio, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq; o.type = 'sine';
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur + 0.05);
  } catch (e) { /* 沒聲音也沒關係 */ }
}
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator && !pl.lock) {
      pl.lock = await navigator.wakeLock.request('screen');
      pl.lock.addEventListener('release', () => { pl.lock = null; });
    } else if (!on && pl.lock) { await pl.lock.release(); pl.lock = null; }
  } catch (e) {}
}

function startRoutine(id) {
  const r = ROUTINES.find(x => x.id === id);
  pl.routine = r; pl.queue = buildQueue(r); pl.i = 0; pl.paused = false;
  $('#pl-routine').textContent = r.name;
  $('#pl-dots').innerHTML = r.steps.map(() => '<span></span>').join('');
  $('#player').hidden = false;
  document.body.style.overflow = 'hidden';
  beep(660, 0.08);
  keepAwake(true);
  enter(0);
  tick.last = performance.now();
  clearInterval(pl.timer);
  pl.timer = setInterval(tick, 250);
}

function enter(i) {
  pl.i = i;
  const it = pl.queue[i];
  pl.left = it.sec; pl.total = it.sec;
  $('#player').classList.toggle('is-prep', it.kind === 'prep');
  $('#pl-phase').textContent = it.kind === 'prep' ? '準備' : `第 ${it.step + 1} 步，共 ${pl.routine.steps.length} 步`;
  $('#pl-title').textContent = it.title;
  $('#pl-cue').textContent = it.cue;
  const nxt = pl.queue.slice(i + 1).find(x => x.kind === 'go' && x.step !== it.step);
  $('#pl-next').textContent = nxt ? `下一個：${nxt.title}` : '這是最後一個';
  $$('#pl-dots span').forEach((d, k) => { d.className = k < it.step ? 'done' : k === it.step ? 'now' : ''; });
  if (it.kind === 'go') { beep(880, 0.18); buzz(200); }
  draw();
}

function draw() {
  $('#pl-time').textContent = Math.ceil(pl.left);
  $('#pl-ring').style.strokeDashoffset = RING * (1 - pl.left / pl.total);
  $('#pl-toggle').textContent = pl.paused ? '繼續' : '暫停';
}

function tick() {
  const now = performance.now();
  const dt = (now - (tick.last || now)) / 1000;
  tick.last = now;
  if (pl.paused) return;
  const before = Math.ceil(pl.left);
  pl.left = Math.max(0, pl.left - dt);
  const after = Math.ceil(pl.left);
  if (after !== before && after <= 3 && after > 0 && pl.queue[pl.i].kind === 'go') beep(520, 0.07);
  if (pl.left <= 0) {
    if (pl.i + 1 < pl.queue.length) enter(pl.i + 1);
    else finish();
    return;
  }
  draw();
}

function finish() {
  clearInterval(pl.timer);
  beep(660, 0.12); setTimeout(() => beep(990, 0.25), 160); buzz([150, 80, 250]);
  $('#player').classList.remove('is-prep');
  $('#pl-phase').textContent = '完成';
  $('#pl-title').textContent = '辛苦了';
  $('#pl-cue').textContent = '喝口水，起來走一走。';
  $('#pl-next').textContent = '';
  $('#pl-time').textContent = '✓';
  $('#pl-ring').style.strokeDashoffset = 0;
  $$('#pl-dots span').forEach(d => { d.className = 'done'; });
  $('#pl-toggle').textContent = '再做一次';
  pl.done = true;
  keepAwake(false);
}

function closePlayer() {
  clearInterval(pl.timer);
  $('#player').hidden = true;
  document.body.style.overflow = '';
  keepAwake(false);
}

function jump(dir) {
  // 上一步／下一步：以「步驟」為單位，跳到該步驟的準備
  const cur = pl.queue[pl.i].step;
  const target = Math.min(Math.max(cur + dir, 0), pl.routine.steps.length - 1);
  if (dir > 0 && cur === pl.routine.steps.length - 1) { finish(); return; }
  enter(pl.queue.findIndex(x => x.step === target));
}

/* ---------- 事件 ---------- */
document.addEventListener('click', e => {
  const vbox = e.target.closest('.vbox[role="button"]');
  if (vbox) { playVideo(vbox); return; }

  const tab = e.target.closest('.vtabs button');
  if (tab) {
    const card = tab.closest('.card-body');
    $$('.vtabs button', card).forEach(b => b.classList.toggle('is-on', b === tab));
    $$('.video-slot', card).forEach(s => { s.hidden = s.dataset.i !== tab.dataset.i; });
    return;
  }

  const chip = e.target.closest('.filter .chip');
  if (chip) { applyFilter(chip.dataset.place); return; }

  const link = e.target.closest('a[href^="#p-"]');
  if (link) { e.preventDefault(); openPart(link.getAttribute('href').slice(3)); history.replaceState(null, '', link.getAttribute('href')); return; }

  const rb = e.target.closest('[data-routine]');
  if (rb) { startRoutine(rb.dataset.routine); return; }
});

document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.vbox[role="button"]')) { e.preventDefault(); playVideo(e.target); }
});

$('#pl-close').addEventListener('click', closePlayer);
$('#pl-toggle').addEventListener('click', () => {
  if (pl.done) { pl.done = false; startRoutine(pl.routine.id); return; }
  pl.paused = !pl.paused;
  tick.last = performance.now();
  draw();
});
$('#pl-skip').addEventListener('click', () => { if (!pl.done) jump(1); });
$('#pl-prev').addEventListener('click', () => { if (pl.done) { pl.done = false; startRoutine(pl.routine.id); return; } jump(-1); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !$('#player').hidden && !pl.done) keepAwake(true);
});

/* 上方段落列：目前位置高亮 */
function watchNav() {
  const links = $$('.topnav a');
  const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = '#' + en.target.id;
        links.forEach(a => {
          const on = a.getAttribute('href') === id;
          a.classList.toggle('is-active', on);
          // 只橫向捲動段落列本身；用 scrollIntoView 會連帶捲動整頁，跟使用者的滾輪打架而回彈
          if (on) {
            const nav = a.parentElement;
            nav.scrollTo({left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: 'smooth'});
          }
        });
      }
    });
  }, {rootMargin: '-45% 0px -50% 0px'});
  targets.forEach(t => io.observe(t));
}

/* ---------- 啟動 ---------- */
renderParts();
renderRoutines();
renderCredits();
$$('.video-slot[data-vid]').forEach(s => {
  s.innerHTML = videoHTML({id: s.dataset.vid}, s.dataset.label);
});
watchNav();
if (location.hash.startsWith('#p-')) openPart(location.hash.slice(3));
