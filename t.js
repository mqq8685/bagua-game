
// ==================== 知识库数据 ====================
const BAGUA={乾:{sym:"☰",name:"乾为天",wx:"金",dir:"西北",body:"头"},
兑:{sym:"☱",name:"兑为泽",wx:"金",dir:"西",body:"口"},
离:{sym:"☲",name:"离为火",wx:"火",dir:"南",body:"目"},
震:{sym:"☳",name:"震为雷",wx:"木",dir:"东",body:"足"},
巽:{sym:"☴",name:"巽为风",wx:"木",dir:"东南",body:"股"},
坎:{sym:"☵",name:"坎为水",wx:"水",dir:"北",body:"耳"},
艮:{sym:"☶",name:"艮为山",wx:"土",dir:"东北",body:"手"},
坤:{sym:"☷",name:"坤为地",wx:"土",dir:"西南",body:"腹"}};
const WX=["木","火","土","金","水"];
const WX_SHENG={木:"火",火:"土",土:"金",金:"水",水:"木"};
const WX_KE={木:"土",土:"水",水:"火",火:"金",金:"木"};
const DZ=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
const DZ_WX={子:"水",丑:"土",寅:"木",卯:"木",辰:"土",巳:"火",午:"火",未:"土",申:"金",酉:"金",戌:"土",亥:"水"};
const DZ_ZODIAC={子:"鼠",丑:"牛",寅:"虎",卯:"兔",辰:"龙",巳:"蛇",午:"马",未:"羊",申:"猴",酉:"鸡",戌:"狗",亥:"猪"};
const DZ_CHONG={子:"午",午:"子",丑:"未",未:"丑",寅:"申",申:"寅",卯:"酉",酉:"卯",辰:"戌",戌:"辰",巳:"亥",亥:"巳"};
const DZ_HE={子:"丑",丑:"子",寅:"亥",亥:"寅",卯:"戌",戌:"卯",辰:"酉",酉:"辰",巳:"申",申:"巳",午:"未",未:"午"};
const TG=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
const TG_WX={甲:"木",乙:"木",丙:"火",丁:"火",戊:"土",己:"土",庚:"金",辛:"金",壬:"水",癸:"水"};
const WXLIST={木:{旺:"木",相:"火",休:"水",囚:"金",死:"土"},
火:{旺:"火",相:"土",休:"木",囚:"水",死:"金"},
土:{旺:"土",相:"金",休:"火",囚:"木",死:"水"},
金:{旺:"金",相:"水",休:"土",囚:"火",死:"木"},
水:{旺:"水",相:"木",休:"金",囚:"土",死:"火"}};
const LIUCHONG=["乾为天","坤为地","震为雷","巽为风","坎为水","离为火","艮为山","兑为泽","天雷无妄","雷天大壮"];
const LIUHE=["地天泰","天地否","水泽节","泽水困","山火贲","火山旅","雷地豫","地雷复"];
const YONGSHEN=JSON.parse('{"求财":{"用神":"妻财","忌神":"兄弟","原神":"子孙"},"事业":{"用神":"官鬼","忌神":"子孙","原神":"妻财"},"考试":{"用神":"父母","忌神":"妻财","原神":"官鬼"},"感情女":{"用神":"官鬼","忌神":"子孙","原神":"妻财"},"感情男":{"用神":"妻财","忌神":"兄弟","原神":"子孙"},"寻人":{"用神":"按六亲","说明":"按所寻人身份定用神"},"自身":{"用神":"世爻","说明":"自测以世爻为中心"},"出行":{"用神":"世爻","说明":"世爻为自身，应爻为目的地"}}');

// ==================== 关卡信息 ====================
const LEVEL_INFO={1:{stage:1,sn:"筑基入门",name:"阴阳爻识别",desc:"认识六爻最基本单元"},
2:{stage:1,sn:"筑基入门",name:"基础八卦",desc:"八卦名称、符号、五行属性及自然象征"},
3:{stage:1,sn:"筑基入门",name:"五行生克",desc:"五行相生相克——六爻断卦的基石"},
4:{stage:1,sn:"筑基入门",name:"十二地支",desc:"十二地支五行属性、方位、生肖对应"},
5:{stage:1,sn:"筑基入门",name:"天干基础",desc:"十天干阴阳属性与五行分类"},
6:{stage:1,sn:"筑基入门",name:"地支冲合+阶段考核",desc:"六冲六合关系与阶段综合复习"},
7:{stage:2,sn:"实操装卦",name:"模拟铜钱起卦",desc:"铜钱摇卦法，记录爻象标准方法"},
8:{stage:2,sn:"实操装卦",name:"纳甲排地支",desc:"纳甲歌诀，六十四卦六爻排地支"},
9:{stage:2,sn:"实操装卦",name:"定位世爻应爻",desc:"六十四卦准确定位世爻应爻"},
10:{stage:2,sn:"实操装卦",name:"排布六亲",desc:"六亲排定规则(兄弟/子孙/妻财/官鬼/父母)"},
11:{stage:2,sn:"实操装卦",name:"装配日月建旺衰",desc:"确定月建日辰，判断各爻旺衰"},
12:{stage:2,sn:"实操装卦",name:"旺衰判断进阶",desc:"旺相休囚死判定及断卦影响"},
13:{stage:2,sn:"实操装卦",name:"综合排卦练习",desc:"综合运用纳甲、世应、六亲排卦"},
14:{stage:2,sn:"实操装卦",name:"全流程排卦大考",desc:"完整排出卦象全部元素的阶段大考"},
15:{stage:3,sn:"用神定位",name:"求财用神定位",desc:"求财占卜用神选取——妻财爻"},
16:{stage:3,sn:"用神定位",name:"事业用神定位",desc:"事业/工作占卜用神选取——官鬼爻"},
17:{stage:3,sn:"用神定位",name:"考试用神定位",desc:"考试/学业占卜用神选取——父母爻"},
18:{stage:3,sn:"用神定位",name:"感情用神定位",desc:"感情婚姻用神选取，男女有别"},
19:{stage:3,sn:"用神定位",name:"寻人用神定位",desc:"寻人占卜按六亲身份选取用神"},
20:{stage:3,sn:"用神定位",name:"多用神分辨专项",desc:"同一卦识别多个不同场景的用神"},
21:{stage:4,sn:"基础断卦逻辑",name:"旺相休囚判定",desc:"不同月建判断用神旺相休囚死"},
22:{stage:4,sn:"基础断卦逻辑",name:"动爻生克优先级",desc:"动爻生克关系判断优先级"},
23:{stage:4,sn:"基础断卦逻辑",name:"变爻回头生克",desc:"动爻变化后变爻对动爻的生克"},
24:{stage:4,sn:"基础断卦逻辑",name:"六冲六合吉凶",desc:"六冲卦六合卦对吉凶的影响"},
25:{stage:5,sn:"综合实战毕业",name:"寻人出行专项",desc:"实际案例：寻人和出行吉凶断卦"},
26:{stage:5,sn:"综合实战毕业",name:"财运专项案例",desc:"实际案例：财运走势和求财时机"},
27:{stage:5,sn:"综合实战毕业",name:"事业考试专项",desc:"实际案例：事业发展和考试运势"},
28:{stage:5,sn:"综合实战毕业",name:"终极综合卦例考核",desc:"毕业大考：完整卦例全流程断卦"}};
const TOTAL_LEVELS=28,INIT_LIVES=3,FREE_HINTS=2,HINT_COST=15,WRONG_PENALTY=2;

// ==================== 完整题库 ====================
const QB={};
// 第1关
QB[1]=[
{t:"choice",q:"六爻中阳爻的符号是什么？",o:["A.⚋(断线)","B.⚊(连线)","C.○","D.×"],a:"B",e:"阳爻⚊是一条连续的横线，阴爻⚋是两条断线。阳爻记为'九'，阴爻记为'六'。",k:"阴阳爻",s:10,h:"阳=完整连续，所以是连线符号。"},
{t:"choice",q:"第四爻如果是阴爻，称为什么？",o:["A.九四","B.六四","C.四九","D.四六"],a:"B",e:"阴爻用'六'，位置+阴阳=六四。阳爻用'九'(如九四)。初/上爻例外：初九/初六、上九/上六。",k:"阴阳爻",s:10,h:"阳九阴六。第四爻阴爻=六四。"},
{t:"choice",q:"一个完整六爻卦由几条爻组成？",o:["A.三条","B.六条","C.八条","D.十二条"],a:"B",e:"六条爻从下往上：初→二→三→四→五→上。下三爻为内卦，上三爻为外卦。",k:"爻位",s:10,h:"六爻=六条横线。"},
{t:"choice",q:"六爻卦最下面的爻称为什么？",o:["A.下爻","B.一爻","C.初爻","D.底爻"],a:"C",e:"最下面叫'初爻'。卦从下往上画，体现'气从下生'。阳爻写'初九'，阴爻写'初六'。",k:"爻位",s:10,h:"开始是初，结束是上。第一爻=初爻。"},
{t:"fill",q:"阴爻用数字___表示，阳爻用数字___表示。(用逗号分隔)",a:"六,九",ok:["6,9"],e:"阴爻='六'(初六至六五、上六)，阳爻='九'(初九至九五、上九)。源自大衍筮法。",k:"阴阳爻",s:10,h:"阴偶数(六)，阳极数(九)。"},
{t:"choice",q:"内卦(下卦)包含哪三爻？",o:["A.初爻二爻三爻","B.四爻五爻上爻","C.初爻三爻五爻","D.二爻四爻上爻"],a:"A",e:"内卦=初+二+三(事物内因)。外卦=四+五+上(事物外因)。",k:"爻位",s:10,h:"下三爻=内，上三爻=外。"},
];
// 第2关
QB[2]=[
{t:"choice",q:"乾卦五行属性是什么？",o:["A.木","B.火","C.金","D.水"],a:"C",e:"乾为天属金。八卦五行：乾兑金、离火、震巽木、坎水、艮坤土。",k:"八卦",s:10,h:"乾=天=刚硬=金。口诀：乾兑金。"},
{t:"choice",q:"离卦五行属什么？",o:["A.木","B.火","C.土","D.金"],a:"B",e:"离为火☲，中间虚、上下实，象征火焰中空外明。代表南方、夏季。",k:"八卦",s:10,h:"离=火。"},
{t:"choice",q:"震卦和巽卦共同五行是什么？",o:["A.金","B.木","C.水","D.土"],a:"B",e:"震为雷、巽为风，皆属木。震=阳木(大树)，巽=阴木(花草)。",k:"八卦",s:10,h:"春雷+春风→草木生长→都属木。"},
{t:"choice",q:"坤卦在人体对应哪个部位？",o:["A.头","B.腹","C.足","D.目"],a:"B",e:"坤为地对应腹部。八卦身体：乾首、坤腹、震足、巽股、坎耳、离目、艮手、兑口。",k:"八卦",s:10,h:"乾天=头(高处)，坤地=腹(容纳处)。"},
{t:"fill",q:"五行属水的卦是___卦，属土的卦是___卦和___卦。(逗号分隔)",a:"坎,艮,坤",ok:["坎,坤,艮"],e:"坎为水；艮为山、坤为地，皆属土。",k:"八卦",s:10,h:"坎带水旁。山和大地都是土。"},
{t:"choice",q:"'兑上缺'描述什么？",o:["A.最上面断开","B.最下面断开","C.中间断开","D.全部连线"],a:"A",e:"兑☱上爻阴(断开)。口诀：乾三连坤六断震仰盂艮覆碗离中虚坎中满兑上缺巽下断。",k:"八卦",s:10,h:"兑上缺=上面有个缺口。"},
{t:"choice",q:"艮卦象征什么？",o:["A.雷","B.山","C.泽","D.风"],a:"B",e:"艮为山☶，象征停止、稳固。一阳爻在上如大山压顶。",k:"八卦",s:10,h:"艮=山。艮覆碗=倒扣的碗像山。"},
];
// 第3关
QB[3]=[
{t:"choice",q:"五行相生正确顺序？",o:["A.木→火→土→金→水","B.金→木→水→火→土","C.水→火→木→金→土","D.火→水→土→木→金"],a:"A",e:"相生：木生火(钻木取火)→火生土(灰烬)→土生金(矿藏)→金生水(金属熔液)→水生木(灌溉)。",k:"五行相生",s:10,h:"木火土金水顺次。木烧生火，灰烬成土，土藏金，金熔为水，水养木。"},
{t:"choice",q:"哪个五行相克关系正确？",o:["A.木克火","B.金克木","C.水克土","D.火克金"],a:"B",e:"相克：木克土(树根穿土)、土克水(水来土掩)、水克火(水灭火)、火克金(火炼金)、金克木(斧砍树)。",k:"五行相克",s:10,h:"口诀：木土水火金，隔一相克。金克木=斧砍树。"},
{t:"choice",q:"日辰为火时，五行属金的爻处于什么状态？",o:["A.被生旺","B.被克衰弱","C.不变","D.反克日辰"],a:"B",e:"火克金，日辰火→金爻被克→力量减弱。",k:"五行相克",s:10,h:"火克金，火能熔金。"},
{t:"fill",q:"___生金，金生___，金克___，___克金。(逗号分隔)",a:"土,水,木,火",e:"以金为中心：土生金(矿藏)→金生水(熔化)→金克木(斧)→火克金(烈火)。",k:"五行相生",s:10,h:"谁生金？土出金属。金生谁？熔化像水。金克谁？斧砍树。谁克金？火烧熔。"},
{t:"choice",q:"用神木爻得水生代表什么？",o:["A.受克不吉","B.得生扶吉利","C.无变化","D.消失"],a:"B",e:"水生木=用神得生扶=力量增强=吉利。'原神生用神'。",k:"五行相生",s:10,h:"水生木=浇水→植物茂盛=好事。"},
];
// 第4关
QB[4]=[
{t:"choice",q:"十二地支属金的有哪些？",o:["A.寅卯","B.巳午","C.申酉","D.亥子"],a:"C",e:"申酉属金。地支五行：寅卯木、巳午火、申酉金、亥子水、辰戌丑未土。",k:"十二地支",s:10,h:"申酉=金。寅卯木巳午火申酉金亥子水辰戌丑未土。"},
{t:"choice",q:"地支'午'对应什么生肖？",o:["A.蛇","B.马","C.羊","D.猴"],a:"B",e:"午=马。生肖：子鼠丑牛寅虎卯兔辰龙巳蛇午马未羊申猴酉鸡戌狗亥猪。",k:"十二地支",s:10,h:"午马——正午阳光烈，马奔如飞。"},
{t:"choice",q:"地支'寅'的五行和方位？",o:["A.金西","B.木东","C.火南","D.水北"],a:"B",e:"寅属木(阳木)，方位东方，对应正月(立春惊蛰)，时辰3-5点。",k:"十二地支",s:10,h:"寅=虎=东方=木=春天正月。"},
{t:"choice",q:"哪个地支五行属水？",o:["A.辰","B.未","C.戌","D.亥"],a:"D",e:"亥属水(阴水)。辰戌丑未都属土。亥子才是水。",k:"十二地支",s:10,h:"亥子带水意，辰戌丑未都带土。"},
{t:"fill",q:"十二地支属木的是___和___。(逗号分隔)",a:"寅,卯",ok:["卯,寅"],e:"寅卯属木。寅阳木(大树)，卯阴木(花草)。",k:"十二地支",s:10,h:"春季：寅一月、卯二月，前两个都属木。"},
{t:"choice",q:"地支'子'对应什么时辰？",o:["A.11-13时","B.23-1时","C.1-3时","D.5-7时"],a:"B",e:"子时=23:00-1:00(夜半)。午时=11:00-13:00(日中)。",k:"十二地支",s:10,h:"子时=深夜半夜。"},
];
// 第5关
QB[5]=[
{t:"choice",q:"甲和乙五行属什么？",o:["A.金","B.木","C.水","D.火"],a:"B",e:"甲乙属木。天干五行分五组：甲乙木、丙丁火、戊己土、庚辛金、壬癸水。每组前阳后阴。",k:"十天干",s:10,h:"甲乙木——每两个一组，木火土金水。"},
{t:"choice",q:"庚的五行属性？",o:["A.木","B.火","C.金","D.水"],a:"C",e:"庚属金(阳金/刀剑)。辛也属金(阴金/首饰)。",k:"十天干",s:10,h:"庚辛=金。"},
{t:"choice",q:"哪组天干属水？",o:["A.丙丁","B.戊己","C.庚辛","D.壬癸"],a:"D",e:"壬癸属水。壬阳水(江河)，癸阴水(雨露)。",k:"十天干",s:10,h:"壬癸带水，最后一组是水。"},
{t:"fill",q:"十天干属土的是___和___。(逗号)",a:"戊,己",ok:["己,戊"],e:"戊己属土。戊阳土(城墙)，己阴土(田园)。",k:"十天干",s:10,h:"中间两个：戊己土。"},
];
// 第6关
QB[6]=[
{t:"choice",q:"地支六冲中与'子'相冲的是什么？",o:["A.丑","B.午","C.未","D.申"],a:"B",e:"子午冲。六冲：子午、丑未、寅申、卯酉、辰戌、巳亥。冲=对立冲突变化。",k:"地支六冲",s:10,h:"子北午南，南北对冲。"},
{t:"choice",q:"'寅'与哪个地支六合？",o:["A.卯","B.辰","C.亥","D.子"],a:"C",e:"寅亥合木。六合：子丑土、寅亥木、卯戌火、辰酉金、巳申水、午未土。",k:"地支六合",s:10,h:"子丑、寅亥、卯戌、辰酉、巳申、午未。"},
{t:"choice",q:"辰与哪个地支六合？",o:["A.寅","B.巳","C.酉","D.戌"],a:"C",e:"辰酉合金。辰龙酉鸡，'龙凤呈祥'。",k:"地支六合",s:10,h:"辰酉=龙和凤(鸡)。"},
{t:"choice",q:"卦中子午相冲意味什么？",o:["A.稳定长久","B.变化冲突快变","C.无变化","D.互相生扶"],a:"B",e:"冲主动主变。水火相冲=突然变化。占婚不宜冲(不稳)，占诉讼见冲好(冲则散)。",k:"地支六冲",s:10,h:"冲=冲突冲动快速。"},
{t:"fill",q:"与卯六合的地支：___。与巳六冲的地支：___。(逗号)",a:"戌,亥",e:"卯戌合火，巳亥相冲。",k:"地支六冲",s:10,h:"卯第4+5=戌第11(合)。巳第5+6=亥第11(冲)。"},
{t:"choice",q:"(综合)初爻寅木、二爻申金是什么关系？",o:["A.相合","B.相冲","C.相生","D.无关"],a:"B",e:"寅(第3位)申(第9位)相隔6=六冲！申金克寅木且寅申冲。",k:"地支六冲",s:10,h:"虎猴相冲——寅虎vs申猴。"},
];
// 第7关
QB[7]=[
{t:"choice",q:"一背二字记为什么爻？",o:["A.老阳○","B.少阴- -","C.少阳—","D.老阴×"],a:"C",e:"一背二字=少阳'—'(阳爻不变)。规则：1背=少阳、2背=少阴、3背=老阳变、0背(3字)=老阴变。",k:"铜钱起卦",s:10,h:"单数背面=阳。1背=少阳，3背=老阳。"},
{t:"choice",q:"三背记为什么？",o:["A.少阳","B.少阴","C.老阳○变阴","D.老阴×变阳"],a:"C",e:"三背=老阳○，阳爻变阴爻。纯阳到极点物极必反→变。这就是动爻！",k:"铜钱起卦",s:10,h:"全阳=阳极生阴→会变。关键：动爻！"},
{t:"choice",q:"一字两背记为什么？",o:["A.少阳—","B.少阴- -","C.老阳○","D.老阴×"],a:"B",e:"一字两背=少阴'- -'(阴爻不变)。1阴2阳=以少为准=阴。",k:"铜钱起卦",s:10,h:"一字=1阴2阳=阴少为准=少阴。"},
{t:"fill",q:"三字面(三个都是字)记为___，此爻会___。(老阴,变)",a:"老阴,变",e:"三字=老阴×，阴爻变阳爻。阴到极致→变阳。",k:"铜钱起卦",s:10,h:"全阴到极点也会变。"},
{t:"arrange",q:"模拟排卦：6次结果依次为：一背二字、一字两背、三背、一背二字、一字两背、三字。从初爻到上爻写出爻象(逗号分隔：少阳,少阴...)：",a:"少阳,少阴,老阳,少阳,少阴,老阴",e:"逐次：1背=少阳；1字2背=少阴；3背=老阳(动)；1背=少阳；1字2背=少阴；3字=老阴(动)。三爻和上爻为动爻。",k:"铜钱起卦",s:20,h:"数背面：1背=少阳、2背=少阴、3背=老阳、0背=老阴。"},
];
// 第8关
QB[8]=[
{t:"choice",q:"乾卦内卦初爻纳甲地支？",o:["A.寅","B.子","C.辰","D.午"],a:"B",e:"歌诀'乾金甲子外壬午'。乾地支：子寅辰午申戌(初→上)。",k:"纳甲歌诀",s:10,h:"乾内初起子。乾=子寅辰午申戌。"},
{t:"choice",q:"坎卦外卦初爻(第四爻)地支？",o:["A.寅","B.申","C.午","D.子"],a:"B",e:"坎歌'坎水戊寅外戊申'。内寅辰午，外申戌子。第四爻=外卦初爻=戊申。",k:"纳甲歌诀",s:10,h:"坎内寅辰午，坎外申戌子。"},
{t:"fill",q:"震卦六爻地支(初到上)：___。(逗号分隔)",a:"子,寅,辰,午,申,戌",ok:["子寅辰午申戌"],e:"震同乾：子寅辰午申戌。震为长子继承乾的地支排列。",k:"纳甲歌诀",s:10,h:"震=乾的地支排列。'震木庚子外庚午'。"},
{t:"choice",q:"坤卦内卦初爻地支？",o:["A.丑","B.子","C.未","D.午"],a:"C",e:"坤歌'坤土乙未外癸丑'。坤内：未→巳→卯。阴卦排列异于阳卦。",k:"纳甲歌诀",s:10,h:"坤阴卦，排列不同。坤内：未巳卯。"},
{t:"choice",q:"离卦第三爻地支？",o:["A.卯","B.丑","C.亥","D.酉"],a:"C",e:"离歌'离火己卯外己酉'。离内：初卯→二丑→三亥。三爻=己亥。",k:"纳甲歌诀",s:10,h:"离内：卯丑亥。离外：酉未巳。"},
{t:"choice",q:"艮卦上爻地支？",o:["A.戌","B.子","C.寅","D.辰"],a:"C",e:"艮歌'艮土丙辰外丙戌'。艮：初辰二午三申四戌五子上寅。",k:"纳甲歌诀",s:10,h:"艮：辰午申戌子寅。"},
];
// 第9关
QB[9]=[
{t:"choice",q:"八纯卦世爻在第几爻？",o:["A.初爻","B.三爻","C.五爻","D.上爻"],a:"D",e:"八纯卦(每宫本卦)世爻都在上爻(六爻)。世居上爻=本宫之主。口诀：本六。",k:"世应定位",s:10,h:"本宫卦=世在上(最高位)。"},
{t:"choice",q:"一世卦世爻在哪？",o:["A.初爻","B.二爻","C.四爻","D.六爻"],a:"A",e:"世爻口诀：本六、一二、二三、三三、四四、五五、游四、归三。一世卦=世在初。",k:"世应定位",s:10,h:"一世卦=第1爻变=世在初。"},
{t:"choice",q:"归魂卦世爻在哪？",o:["A.初爻","B.二爻","C.三爻","D.四爻"],a:"C",e:"归魂卦(每宫第八卦)世在三爻。游魂(第七卦)世在四。游四归三。",k:"世应定位",s:10,h:"游魂四、归魂三。"},
{t:"choice",q:"世在二爻，应在哪爻？",o:["A.四爻","B.五爻","C.六爻","D.初爻"],a:"B",e:"应=世+3(超6减6)。世二→二+3=五→应在五爻。世应相隔两爻。",k:"世应定位",s:10,h:"世+3=应。世二+3=应在五。"},
{t:"fill",q:"游魂卦世在___爻，应在___爻。(逗号)",a:"四,初",ok:["4,1"],e:"游魂世四→四+3-6=1→应在初。",k:"世应定位",s:10,h:"游四归三。游魂世四应在初。"},
{t:"fill",q:"四世卦世在___爻，五世卦世在___爻。(逗号)",a:"四,五",ok:["4,5"],e:"四世卦世在四，五世卦世在五。口诀后半：四四、五五。",k:"世应定位",s:10,h:"几世卦=世就在第几爻。"},
];
// 第10关
QB[10]=[
{t:"choice",q:"六亲排定以什么为'我'？",o:["A.本卦五行","B.所属八宫五行","C.日辰五行","D.月建五行"],a:"B",e:"六亲自以卦所属八宫五行为'我'！同我=兄弟、我生=子孙、我克=妻财、克我=官鬼、生我=父母。非本卦五行！",k:"六亲",s:10,h:"关键词：八宫五行！不是本卦，是所属的宫。"},
{t:"choice",q:"乾宫(金)卦中，地支'子'(水)的爻六亲是？",o:["A.兄弟","B.子孙","C.妻财","D.父母"],a:"B",e:"乾宫=金(我)，子=水。金生水=我生=子孙。",k:"六亲",s:10,h:"金生水=我生=子孙。"},
{t:"choice",q:"坎宫(水)卦中，地支'午'(火)六亲是？",o:["A.妻财","B.官鬼","C.父母","D.兄弟"],a:"A",e:"坎宫=水(我)，午=火。水克火=我克=妻财。",k:"六亲",s:10,h:"水克火=我克=妻财。我克的东西就是财富。"},
{t:"choice",q:"震宫(木)卦中，地支'申'(金)六亲是？",o:["A.妻财","B.官鬼","C.子孙","D.父母"],a:"B",e:"震宫=木(我)，申=金。金克木=克我=官鬼。官鬼=约束、压力=事业职位的象征。",k:"六亲",s:10,h:"金克木=克我=官鬼。克你的就是你的管理者。"},
{t:"fill",q:"坤宫(土)卦中，地支'巳'(火)六亲___。离宫(火)卦中，地支'酉'(金)六亲___。(逗号)",a:"父母,妻财",e:"坤土，巳火→火生土=生我=父母。离火，酉金→火克金=我克=妻财。",k:"六亲",s:10,h:"火生土=父母(生我)。火克金=妻财(我克)。"},
{t:"fill",q:"六亲口诀：同我___、我生___、我克___、克我___、生我___。(逗号)",a:"兄弟,子孙,妻财,官鬼,父母",e:"以卦宫五行为'我'的完整六亲体系。",k:"六亲",s:10,h:"同辈兄弟、孩子子孙、钱财妻财、上级官鬼、长辈父母。"},
];
// 第11关
QB[11]=[
{t:"choice",q:"月建指什么？",o:["A.起卦当天日期","B.起卦当月月令地支","C.当年太岁","D.当时时辰"],a:"B",e:"月建=当月月令地支(月将)，判断旺衰最重要依据。'提纲'掌一月之权。",k:"日月建",s:10,h:"月建=当月地支。如农历三月=辰月，月建辰。"},
{t:"choice",q:"月建寅(木)时，五行属火的爻处于？",o:["A.旺","B.相","C.休","D.死"],a:"B",e:"寅月木旺，木生火→月生=相(第二旺)。当令=旺、令生=相、生令=休、克令=囚、令克=死。",k:"旺相休囚死",s:10,h:"木生火=月建生火→火相。口诀：当旺、令生相。"},
{t:"choice",q:"月建巳(火)时，五行属金的爻处于？",o:["A.旺","B.相","C.囚","D.死"],a:"D",e:"巳月火旺，火克金→令克=死(最弱/大凶)。金爻被月建直接克死。",k:"旺相休囚死",s:10,h:"火克金=月克金→金死。最弱的状态。"},
{t:"fill",q:"月建亥(水)时，___行最旺，___行最弱(死)。(逗号)",a:"水,火",e:"亥月水旺→水=旺。水克火→火=死。旺>相>休>囚>死。",k:"旺相休囚死",s:10,h:"亥月水旺克火→水旺火死。"},
{t:"choice",q:"日辰'辰'(土)对月建'卯'(木)的关系？",o:["A.日生月","B.日克月","C.日被月克","D.日月相合"],a:"C",e:"月卯木克日辰土。月为提纲力强，日为辅助。日月同参，但月建权重更高。",k:"日月建",s:10,h:"月卯木克日辰土→日被月克。"},
];
// 第12关
QB[12]=[
{t:"choice",q:"月建午(火)，用神为'官鬼午火'，旺衰状态？",o:["A.旺(当令)","B.相","C.休","D.死"],a:"A",e:"用神午火=月建午火，同类当令=旺！最理想：用神当令，力量最强。",k:"旺相休囚死",s:10,h:"月建=午火，用神=午火→同类=旺！用神当令=主角在主场上。"},
{t:"choice",q:"月建酉(金)，用神'妻财卯木'，状态？",o:["A.极旺","B.中等","C.极弱(被克+对冲)","D.被冲散"],a:"C",e:"酉金克卯木+卯酉相冲！双重伤害：五行被克+地支对冲→妻财极弱，求财极不利。",k:"旺相休囚死",s:10,h:"酉克木+卯酉冲=雪上加霜。秋金旺，木最惨。"},
{t:"choice",q:"月建辰(土)，世爻'兄弟申金'，出行有利吗？",o:["A.有利世旺","B.不利世被克","C.一般","D.无法判断"],a:"A",e:"辰土生申金=月建生世爻→世得月生=旺相。自身力量强，出行顺利！",k:"旺相休囚死",s:10,h:"土生金=月生世=旺相=有利。月建生世，百事顺遂。"},
{t:"fill",q:"月建寅(木)，'父母子水'爻状态是___。(旺/相/休/囚/死)",a:"休",e:"子水生寅木=生月令者=休。子水能量给了寅木，自己消耗了。",k:"旺相休囚死",s:10,h:"水生木=生月令=休。能量给别人了。"},
];
// 第13关
QB[13]=[
{t:"arrange",q:"摇得'天风姤'卦(乾宫一世/金)，无动爻。\n(1)世爻位置？(2)初爻纳甲地支？(3)初爻六亲？(逗号分隔)",a:"1,丑,父母",ok:["初,丑,父母"],e:"天风姤=乾宫一世→世初。下巽初爻=辛丑(丑)。乾宫金+丑土=土生金=父母。",k:"排卦流程",s:20,h:"一世=世在初。姤下巽初丑。金+丑土=生我=父母。"},
{t:"arrange",q:"摇得'火地晋'(乾宫游魂/金)，无动爻。\n(1)世爻位置？(2)世爻地支？(3)世爻六亲？(逗号)",a:"4,酉,兄弟",ok:["四,酉,兄弟"],e:"火地晋=乾宫游魂→世四。四爻=上离外初=己酉。乾宫金+酉金=同我=兄弟。",k:"排卦流程",s:20,h:"游魂世在四。四爻离外初酉。乾金+酉金=兄弟。"},
{t:"arrange",q:"摇得'水火既济'(坎宫三世/水)，无动爻。\n(1)世爻？(2)世爻地支？(3)世爻六亲？(逗号)",a:"3,亥,兄弟",ok:["三,亥,兄弟"],e:"水火既济=坎宫三世→世三。三爻=下离内三=己亥。坎宫水+亥水=同我=兄弟。",k:"排卦流程",s:20,h:"三世=世在三。下离三亥。坎水+亥水=兄弟。"},
{t:"arrange",q:"摇得'泽雷随'(震宫归魂/木)，无动爻。\n(1)卦序+世爻？(2)世爻地支？(3)世爻六亲？(逗号)",a:"归魂,3,辰,妻财",ok:["归魂,三,辰,妻财"],e:"泽雷随=震宫归魂(第八卦)→世三。三爻=下震三=庚辰。震木+辰土=木克土=妻财。",k:"排卦流程",s:20,h:"归魂=世在三。下震三辰。震木克辰土=妻财。"},
];
// 第14关
QB[14]=[
{t:"arrange",q:"【大考】'风地观'(乾宫四世/金)，月建午(五月/火)，无动爻。\n风地观：上巽☴下坤☷\n回答(逗号分隔)：世位,应位,初支,二支,三支,四支,五支,上支,世爻六亲,世爻旺衰",a:"4,1,未,巳,卯,未,巳,卯,父母,相",e:"【世应】四世→世四→应=四-3=初(1)。【纳甲】下坤：初未→二巳→三卯；上巽外：四辛未→五辛巳→上辛卯。【六亲】乾宫金：初未土生金=父母；二巳火克金=官鬼；三卯木被金克=妻财；四未(世)土生金=父母；五巳火克金=官鬼；上卯木=妻财。【旺衰】月建午火，世爻未土→午火生未土=月生世=相(吉)且午未合。",k:"排卦流程",s:50,h:"四世=世四应初。坤下巽上。乾宫金定六亲。午月火生未土=世得生。"},
{t:"arrange",q:"【大考】'火雷噬嗑'(巽宫五世/木)，四爻动(阳变阴)，月建申(七月/金)。\n回答：世位,应位,世地支,世六亲,动爻地支,动爻六亲,世旺衰",a:"5,2,未,妻财,酉,官鬼,休",e:"【世应】巽宫五世→世五→应=五-3=二。【纳甲】下震：初庚子二庚寅三庚辰；上离外：四己酉五己未上己巳。【六亲】巽宫木：初子水→水生木=父母；二寅木=兄弟；三辰土→木克土=妻财；四酉金→金克木=官鬼(动)；五未(世)土→木克土=妻财；上巳火→木生火=子孙。【旺衰】申月金旺→克巽宫木(月克宫)；世爻未土→土生金=生月令=休。全宫在申月死地，世爻休。",k:"排卦流程",s:50,h:"巽宫五世=世五应二。下震上离。申金月克巽木宫=死。世未土休。"},
];
// 第15关
QB[15]=[
{t:"choice",q:"占求财以什么为用神？",o:["A.官鬼","B.父母","C.妻财","D.子孙"],a:"C",e:"求财以妻财爻为用神。妻财代表钱财、利润、收入。财爻旺相生世=财来就我，大吉。",k:"用神规则",s:10,h:"妻财=妻子和财产。求财看妻财。"},
{t:"choice",q:"求财卦中哪个六亲发动最不利？",o:["A.父母","B.兄弟","C.子孙","D.官鬼"],a:"B",e:"兄弟克妻财！兄弟发动=破财/竞争/分财。兄弟=同辈竞争者，来抢你的钱。",k:"用神规则",s:10,h:"兄弟克妻财=竞争者分钱。"},
{t:"choice",q:"求财卦中哪个六亲发动最有利？",o:["A.妻财","B.兄弟","C.子孙","D.官鬼"],a:"C",e:"子孙生妻财！子孙=财源、生财之道。子孙发动生妻财=财源滚滚。",k:"用神规则",s:10,h:"子孙生妻财=打开财源。"},
{t:"fill",q:"求财卦中，妻财爻的原神是___爻，忌神是___爻。(逗号)",a:"子孙,兄弟",e:"原神=生用神者=子孙生妻财。忌神=克用神者=兄弟克妻财。",k:"用神规则",s:10,h:"原神生财(子孙)，忌神破财(兄弟)。"},
];
// 第16关
QB[16]=[
{t:"choice",q:"占事业以什么为用神？",o:["A.妻财","B.子孙","C.官鬼","D.父母"],a:"C",e:"事业以官鬼为用神。官鬼=官职、工作、上级。克我者为官鬼=管理约束你的力量=工作职位。",k:"用神规则",s:10,h:"官鬼=管束你的人=上级=工作。"},
{t:"choice",q:"官鬼爻的原神是什么？",o:["A.父母","B.兄弟","C.妻财","D.子孙"],a:"C",e:"妻财生官鬼！财能生官=有钱运作升官。",k:"用神规则",s:10,h:"妻财生官鬼=钱帮你升官。"},
{t:"choice",q:"官鬼爻的忌神是什么？",o:["A.妻财","B.子孙","C.父母","D.兄弟"],a:"B",e:"子孙克官鬼！子孙发动=不服管束→离职降职。",k:"用神规则",s:10,h:"子孙克官鬼=不服管→可能离职。"},
{t:"fill",q:"占事业，___爻发动来克___爻(用神)=降职离职之象。(逗号)",a:"子孙,官鬼",e:"子孙克官鬼，子孙爻发动克制官鬼用神=事业受阻。",k:"用神规则",s:10,h:"谁克官鬼？子孙。"},
];
// 第17关
QB[17]=[
{t:"choice",q:"占考试以什么为用神？",o:["A.妻财","B.官鬼","C.子孙","D.父母"],a:"D",e:"考试以父母爻为用神。父母=文书、学业、成绩。父母旺相=学业有成。",k:"用神规则",s:10,h:"父母=教育我的人=知识=考试。"},
{t:"choice",q:"父母爻的原神是什么？",o:["A.子孙","B.妻财","C.官鬼","D.兄弟"],a:"C",e:"官鬼生父母！官印相生=有名次能考上。",k:"用神规则",s:10,h:"官生父母=官印相生=考试大利。"},
{t:"choice",q:"父母爻的忌神是什么？",o:["A.兄弟","B.妻财","C.子孙","D.官鬼"],a:"B",e:"妻财克父母(财破印)！恋爱赚钱分心→影响成绩。",k:"用神规则",s:10,h:"财克印=谈恋爱影响读书。"},
{t:"fill",q:"考试卦父母爻临月建而旺+官鬼旺相=___格局，主___。(逗号)",a:"官印相生,成绩优异",ok:["官印相生,成绩好","官印,有望录取"],e:"父母当令旺+官鬼旺生扶=官印双旺。考试最优格局。",k:"用神规则",s:10,h:"父母旺+官旺=官印双旺，最理想。"},
];
// 第18关
QB[18]=[
{t:"choice",q:"女性占婚姻感情以什么为用神？",o:["A.妻财","B.官鬼","C.兄弟","D.父母"],a:"B",e:"女测婚官鬼为用神(丈夫/男友)。克我者为官鬼=管束你的男性伴侣。官星旺相合世=姻缘来。",k:"用神规则",s:10,h:"女人看官人(官鬼)=丈夫。"},
{t:"choice",q:"男性占婚姻以什么为用神？",o:["A.官鬼","B.妻财","C.子孙","D.兄弟"],a:"B",e:"男测婚妻财为用神(妻子/女友)。我克者为妻财=你能掌控的女性伴侣。",k:"用神规则",s:10,h:"男看财(妻财)=老婆。"},
{t:"choice",q:"感情卦世爻和应爻代表什么？",o:["A.无关","B.世=自己，应=对方","C.世=对方，应=自己","D.世=感情，应=结局"],a:"B",e:"世=自己(问卦方)，应=对方(配偶/对象)。世应相生合=两情相悦；相冲克=感情不和。",k:"用神规则",s:10,h:"世=我，应=TA。世应相合=心意相通。"},
{t:"fill",q:"女测婚___发动克___=克夫之象。男测婚___发动克___=竞争者。(逗号分隔四个)",a:"子孙,官鬼,兄弟,妻财",e:"女：子孙克官鬼(夫)。男：兄弟克妻财(妻)=竞争者介入。",k:"用神规则",s:10,h:"女怕子孙(克夫)，男怕兄弟(抢老婆)。"},
];
// 第19关
QB[19]=[
{t:"choice",q:"寻找走失的父亲以什么为用神？",o:["A.妻财","B.官鬼","C.父母","D.兄弟"],a:"C",e:"父亲=父母爻。寻人按六亲身份定用神：父母=爸妈、子孙=子女、官鬼=老公(女)、妻财=老婆(男)、兄弟=兄弟姐妹。",k:"用神规则",s:10,h:"寻父看父母爻。寻什么人看对应六亲。"},
{t:"choice",q:"寻找走失的子女以什么为用神？",o:["A.父母","B.子孙","C.妻财","D.兄弟"],a:"B",e:"子女=子孙爻(我生者)。子孙旺相得生扶=人安全；受克入墓=凶多吉少。",k:"用神规则",s:10,h:"我生的=子孙=子女。"},
{t:"choice",q:"用神入墓代表什么？",o:["A.人已找到","B.被关押/困在某处","C.人在路上","D.无特殊含义"],a:"B",e:"用神地支=辰戌丑未之一=入墓。被困/关押/卧病/躲藏。用神出墓(被冲)=可寻获。",k:"用神规则",s:10,h:"入墓=被关起来出不来。辰戌丑未=四墓库。"},
{t:"fill",q:"寻人卦用神___且得日月___扶=人在外安全易找。(旺/衰,生/克)",a:"旺,生",e:"旺+得生=人有生命力且安全。衰+被克=危险难寻。",k:"用神规则",s:10,h:"旺+生=安全；衰+克=危险。"},
];
// 第20关
QB[20]=[
{t:"choice",q:"一卦中同时问财运和事业，各取什么用神？",o:["A.财运妻财、事业官鬼","B.都用妻财","C.都用官鬼","D.财运父母、事业子孙"],a:"A",e:"不同事取不同用神。财运=妻财爻，事业=官鬼爻。各以旺衰生克分别判断。",k:"用神规则",s:10,h:"不同事=不同用神。财看妻财，官看官鬼。"},
{t:"choice",q:"男性同时问婚姻和财运，应取什么用神？",o:["A.婚官鬼、财妻财","B.都用妻财(同用神)","C.婚世爻、财妻财","D.婚父母、财妻财"],a:"B",e:"男测婚=妻财(妻子)，财运也=妻财。同一用神管两事！妻财旺=财运佳+婚姻好。",k:"用神规则",s:10,h:"男看财管两样：老婆和钱。"},
{t:"choice",q:"女性同时问事业和婚姻，取什么用神？",o:["A.都用官鬼","B.事业父母、婚姻官鬼","C.事业官鬼、婚姻官鬼","D.事业妻财、婚姻官鬼"],a:"A",e:"女性事业=官鬼(工作)，婚姻也=官鬼(丈夫)。'一官管两事'。官鬼旺=事业婚姻双好。",k:"用神规则",s:10,h:"女人看官鬼管两样：工作和老公。"},
{t:"fill",q:"某人问'最近财运如何+下月重要考试'。财运用神___、考试用神___。(逗号)",a:"妻财,父母",e:"财运看妻财爻，考试看父母爻。各取各的用神互不相扰。",k:"用神规则",s:10,h:"财看妻财，考看父母。多个问题=多个用神。"},
];
// 第21关
QB[21]=[
{t:"choice",q:"月建卯(二月/木)，妻财辰土的状态？",o:["A.旺","B.相","C.囚","D.死"],a:"D",e:"卯月木旺，木克土→令克=死。春季木旺土死，妻财极弱，求财不利。",k:"旺相休囚死",s:10,h:"木克土→月克妻财→死。春天土最弱。"},
{t:"choice",q:"月建酉(八月/金)，父母子水的状态？",o:["A.旺","B.相","C.休","D.囚"],a:"B",e:"酉月金旺，金生水→令生=相(次旺)。考试有利！月建生用神=得月助。",k:"旺相休囚死",s:10,h:"金生水=月生父母=相。考试运势好。"},
{t:"choice",q:"月建辰(三月/土)，官鬼卯木的状态？",o:["A.旺","B.相","C.死","D.囚"],a:"D",e:"辰月土旺，卯木克土→克令=囚。木虽克土，但土当令反制木。官鬼被囚=求官不利。",k:"旺相休囚死",s:10,h:"木克土=克月→囚。想克当令者反被关。"},
{t:"fill",q:"月建午(五月/火)时，___行旺，___行死(最弱)。(逗号)",a:"火,金",e:"午月火旺→火当令=旺。火克金→金=死。五月夏日火旺金入死地。",k:"旺相休囚死",s:10,h:"五月火月。火旺，火克金=金死。"},
];
// 第22关
QB[22]=[
{t:"choice",q:"六爻中哪种爻力量最强？",o:["A.静爻","B.动爻","C.空亡爻","D.入墓爻"],a:"B",e:"动爻力量远超静爻！动爻是卦中主角，能生克其他爻。'动为始，变为终'。",k:"动爻",s:10,h:"动爻=行动者，力量最强。"},
{t:"choice",q:"动爻遇到日辰相冲叫什么？",o:["A.暗动","B.日破","C.月破","D.动散"],a:"B",e:"动爻被日辰冲=日破(力量大减)！静爻被日冲=暗动(力量激活)。一字之差天壤之别。",k:"动爻",s:10,h:"动爻被日冲=日破(坏事)。静爻被日冲=暗动(好事)。"},
{t:"choice",q:"多个动爻之间的优先级？",o:["A.无优先级同时作用","B.旺相动爻>衰弱动爻","C.下爻>上爻","D.外卦>内卦"],a:"B",e:"旺相动爻作用力更强。旺动临月建/日辰生扶优先，再看动爻之间的生克链。",k:"动爻",s:10,h:"旺的动爻是大哥，衰弱的是小弟。旺动优先级高。"},
{t:"fill",q:"___爻被日辰冲叫暗动(力量激活)，___爻被日辰冲叫日破(力量大减)。(逗号)",a:"静,动",e:"静爻+日冲=暗动(由静转动/好事)。动爻+日冲=日破(力量丢/坏事)。",k:"动爻",s:10,h:"静被冲=激活。动被冲=打破。"},
];
// 第23关
QB[23]=[
{t:"choice",q:"动爻化出的变爻回头生本爻代表什么？",o:["A.大凶","B.大吉","C.中性","D.无意义"],a:"B",e:"回头生=变爻生本爻→吉！如寅木动化子水(水生木)。",k:"动变爻",s:10,h:"变爻生本爻=回头帮一把=好事。"},
{t:"choice",q:"动爻化回头克代表什么？",o:["A.大吉大利","B.大凶之兆","C.无所谓","D.力量增强"],a:"B",e:"回头克=变爻克本爻→凶！如卯木动化酉金(金克木)→自投罗网。非常危险。",k:"动变爻",s:10,h:"变爻克本爻=回头捅一刀=坏事。"},
{t:"choice",q:"寅木动化卯木叫什么？",o:["A.回头生","B.回头克","C.化进神","D.化退神"],a:"C",e:"寅→卯=同类化进(寅阳木进卯阴木)=化进神→吉！力量增强。",k:"动变爻",s:10,h:"同类前进=化进神。寅(大)→卯(更大)=进。"},
{t:"choice",q:"卯木动化寅木叫什么？",o:["A.化进神(吉)","B.化退神(凶)","C.回头生","D.回头克"],a:"B",e:"卯→寅=同类化退(卯阴木退寅阳木)=化退神→凶！力量减弱，事情倒退。",k:"动变爻",s:10,h:"同类后退=化退神。卯→寅=退步。"},
{t:"fill",q:"回头生的条件：变爻五行___本爻五行。回头克的条件：变爻五行___本爻五行。(生/克)",a:"生,克",e:"回头生=变生本(吉)。回头克=变克本(凶)。变爻只作用于本爻。",k:"动变爻",s:10,h:"回头生=变来生我。回头克=变来克我。"},
];
// 第24关
QB[24]=[
{t:"choice",q:"六冲卦特征是什么？",o:["A.稳定长久","B.事散快变不稳定","C.六爻两两相合","D.力量集中"],a:"B",e:"六冲卦=六爻两两对冲→主散/快速变化/不稳定。占好事逢冲=好事散；占坏事逢冲=坏事解。",k:"六冲六合",s:10,h:"冲=散、快、不稳。吉事怕冲散，凶事喜冲散。"},
{t:"choice",q:"六合卦特征是什么？",o:["A.快速变化","B.稳定长久","C.互相冲突","D.力量分散"],a:"B",e:"六合卦=六爻两两相合→主成/稳定/长久。好事逢合=好事稳；坏事逢合=坏事缠绵。",k:"六冲六合",s:10,h:"合=稳、慢、长久。好事喜合，坏事怕合。"},
{t:"choice",q:"占婚姻宜见什么卦？",o:["A.六冲卦","B.六合卦","C.无所谓","D.动爻多的卦"],a:"B",e:"占婚姻宜六合！合=百年好合、稳定长久。忌六冲(冲则散=容易分手离婚)。",k:"六冲六合",s:10,h:"合=百年好合。冲=冲散姻缘。"},
{t:"fill",q:"以下哪些是六合卦(写出两个)：___、___。(如：地天泰、水泽节、火山旅)",a:"地天泰,水泽节",ok:["天地否,水泽节","天地否,泽水困","地天泰,天地否","火山旅,地雷复"],e:"常见六合卦：地天泰、天地否、水泽节、泽水困、山火贲、火山旅、雷地豫、地雷复。",k:"六冲六合",s:10,h:"泰、否、节、困、贲、旅、豫、复=六合卦。"},
];
// 第25关
QB[25]=[
{t:"case",q:"【寻人案例】某人测寻走失的母亲。得卦'风火家人'(巽宫二世/木)，月建辰(土)。用神父母爻在二爻(亥水)，亥水在辰月=土克水=死。请问：此卦寻人吉凶如何？",a:"凶,用神父母亥水在辰月被土克处于死地,人可能已遇危险",ok:["凶,母凶多吉少","凶,人在危险中"],e:"用神父母亥水(母亲)，辰月土旺克水→用神被月建克→处于'死'地。寻人用神死=人危险，凶多吉少。且亥为水入辰墓(水库)→被困。需看有无冲墓的应期。",k:"用神规则",s:50,h:"用神死+入墓=最凶。寻人见此需警惕。"},
{t:"case",q:"【出行案例】某人测出行安全。得卦'兑为泽'(兑宫本卦/金)，世在六爻(未土)，月建申(金)。世爻未土在申月：土生金=休。问：出行是否顺利？",a:"一般偏不利,世爻休囚自身力量不足,且兑为六冲卦主快去快回",ok:["一般,不利,谨慎出行","偏凶"],e:"世爻未土在申月休(生月泄气)→自身力量不足。兑为泽是六冲卦→出行见冲=快去快回，冲则散=路上可能有变。世爻休+六冲=出行需谨慎，不宜远行。",k:"六冲六合",s:50,h:"世休=自身弱。六冲=适合快速出行但路有波折。"},
];
// 第26关
QB[26]=[
{t:"case",q:"【财运案例】测求财。得卦'山雷颐'(巽宫游魂/木)，月建子(水)。妻财爻在四爻(戌土)，五爻子孙(巳火)动来生财爻。问：财运如何？",a:"财运好,子孙巳火动来生妻财戌土=财源打开,且子月水旺生巽宫木=宫旺",ok:["财运好,吉","吉利,有财"],e:"子孙巳火动→生→妻财戌土=财源广进/财路打开。子月水生木→巽宫木旺→有根基。但戌土在子月：土克水=克月=囚(妻财力量偏弱)，需等土旺之月。总体：有财源但时机稍欠。",k:"用神规则",s:50,h:"子孙生财=好。但戌土囚=需要等待好时机。"},
{t:"case",q:"【财运案例】测投资求财。得卦'天雷无妄'(巽宫四世/木)，月建酉(金)。兄弟爻(寅木)在三爻动克四爻妻财(未土)。问：此投资能赚钱吗？",a:"不能,兄弟寅木动克妻财未土=破财之象,且酉月金旺克巽宫木=宫弱",ok:["凶,不能,亏钱","破财,不吉"],e:"兄弟寅木动克妻财未土→竞争者/市场风险=破财。酉月金旺克巽宫木→整体卦宫弱。兄动克财=钱被抢走。此卦不宜投资。",k:"用神规则",s:50,h:"兄弟动克财=大凶。投资见兄动=别人赚你的钱。"},
];
// 第27关
QB[27]=[
{t:"case",q:"【事业案例】测工作能否升职。得卦'火天大有'(乾宫归魂/金)，月建丑(土)。官鬼子水在初爻，被月建丑土合(子丑合土)且得五爻父母未土动来生官星。问：升职希望大吗？",a:"希望大,父母未土动来生官鬼子水=官印相生,且子丑合=机会来了",ok:["吉,能升职,有望"],e:"父母未土动→生→官鬼子水=官印相生(吉格)。子丑合=月建来合用神=机会临门。丑月土旺生乾宫金=宫强。虽官星子水在丑月休(土克水)，但得动爻父母生+月建合，整体有利。升职有望，需等待时机。",k:"用神规则",s:50,h:"父母生官=官印相生。子丑合=机会来了。"},
{t:"case",q:"【考试案例】测考试。得卦'风水涣'(离宫五世/火)，月建午(火)。父母爻卯木在二爻，月建午火泄卯木(木生火=休)。问：考试成绩如何？",a:"不理想,父母卯木在午月被泄气=休囚,分数可能不达预期",ok:["一般,不理想,可能不过"],e:"父母卯木为考试用神。午月火旺→木生火=卯木泄气=休(力量流失)。虽离宫火当令，但用神休囚=成绩不理想。需加强复习等木旺之月再考。",k:"用神规则",s:50,h:"父母休=考试不利。用神被泄气=知识输出过多。"},
];
// 第28关
QB[28]=[
{t:"case",q:"【毕业考】某女测综合运势：问感情+事业+财运。\n得卦'地山谦'(兑宫五世/金)，月建辰(土)。卦中二爻官鬼午火动化父母辰土(回头生)。\n请综合断卦(逗号分隔)：感情如何？事业如何？财运如何？",a:"感情有望,官鬼午火为用神得回头生=姻缘好转;事业有起色,官星动化回头生=职位稳固;财运一般,妻财在初爻卯木辰月被耗",ok:["感情吉,事业吉,财运平","姻缘好转,事业稳,财运平"],e:"地山谦=兑宫五世(世五应二)，兑宫属金。\n【纳甲】下艮：初丙辰二丙午(动)三丙申；上坤外：四癸丑五癸亥上癸酉(世)。\n【六亲】兑宫金：初辰(土生金=父母)、二午(火克金=官鬼/动化辰=回头生!)、三申(同金=兄弟)、四丑(土生金=父母)、五亥(金生水=子孙)、上酉(同金=兄弟/世爻)。\n【月建】辰土月→土生兑宫金=宫旺。\n女测感情看官鬼二爻午火：动化辰土回头生=吉！姻缘好转。\n事业看官鬼同样：官动回头生→职位稳固上升。\n财运看妻财：卦中无明现妻财(藏伏)，辰月木休=财运一般。\n综合：感情事业好(官旺回头生)，财运平(财伏休囚)。",k:"综合断卦",s:100,h:"女=官鬼看感情和事业→回头生=双吉。财伏藏+辰月休=财运一般。"},
{t:"case",q:"【毕业考】某男测综合运势：问财运+事业+婚姻。\n得卦'雷水解'(震宫二世/木)，月建戌(土)。三爻妻财辰土世爻动化午火(回头生)。五爻官鬼申金被月建戌土生(旺)。\n请综合断卦(逗号分隔)：财运、事业、婚姻。",a:"财运大吉,妻财辰土世爻动化午火回头生=财来找我;事业顺利,官鬼申金得月建戌土生=旺相;婚姻美满,妻财为用旺+回头生=妻子贤惠",ok:["财运旺,事业稳,婚姻好","吉,吉,吉"],e:"雷水解=震宫二世(世二应五)，震宫木。\n【月建】戌土月→木克土=震宫木克戌土→克月=囚(宫偏弱)。\n【财运】三爻妻财辰土=世爻+用神！辰土动化午火→午火生辰土=回头生→财来生世=大吉！\n【事业】五爻官鬼申金→戌月土生金=官得月生=旺相→事业稳固。\n【婚姻】男测婚=妻财为用，世爻=用神(重合)且动化回头生→妻贤惠+婚姻美满。\n【注意】震宫木在戌月=囚，但世爻动化回头生力量可弥补。虽有不足但整体向吉。",k:"综合断卦",s:100,h:"男=财看妻财(世爻重合)=回头生=大吉。官得月生=事业稳。"},
];

// ==================== 游戏状态管理 ====================
class PlayerState{
  constructor(){
    this.lives=INIT_LIVES;this.score=0;this.currentLevel=1;
    this.unlockedLevel=1;this.consecutiveWrong=0;
    this.levelHintsUsed={};this.completedLevels=[];
    this.totalQuestions=0;this.totalCorrect=0;
    this.wrongBook=[];this.playerName="六爻学徒";
  }
  toJSON(){
    return{
      lives:this.lives,score:this.score,currentLevel:this.currentLevel,
      unlockedLevel:this.unlockedLevel,consecutiveWrong:this.consecutiveWrong,
      levelHintsUsed:this.levelHintsUsed,completedLevels:this.completedLevels,
      totalQuestions:this.totalQuestions,totalCorrect:this.totalCorrect,
      wrongBook:this.wrongBook,playerName:this.playerName,
      lastSave:new Date().toISOString()
    };
  }
  static fromJSON(d){
    let p=new PlayerState();
    p.lives=d.lives??INIT_LIVES;p.score=d.score??0;
    p.currentLevel=d.currentLevel??1;p.unlockedLevel=d.unlockedLevel??1;
    p.consecutiveWrong=d.consecutiveWrong??0;
    p.levelHintsUsed=d.levelHintsUsed??{};p.completedLevels=d.completedLevels??[];
    p.totalQuestions=d.totalQuestions??0;p.totalCorrect=d.totalCorrect??0;
    p.wrongBook=d.wrongBook??[];p.playerName=d.playerName??"六爻学徒";
    return p;
  }
  freeHintsLeft(levelId){
    let used=this.levelHintsUsed[String(levelId)]??0;
    return Math.max(0,FREE_HINTS-used);
  }
  useHint(levelId){
    let key=String(levelId),used=this.levelHintsUsed[key]??0;
    if(used<FREE_HINTS){this.levelHintsUsed[key]=used+1;return'free';}
    if(this.score>=HINT_COST){this.score-=HINT_COST;this.levelHintsUsed[key]=used+1;return'paid';}
    return 'none';
  }
  recordAnswer(correct){
    this.totalQuestions++;
    if(correct){this.totalCorrect++;this.consecutiveWrong=0;return false;}
    this.consecutiveWrong++;
    if(this.consecutiveWrong>=WRONG_PENALTY){this.lives--;this.consecutiveWrong=0;return true;}
    return false;
  }
  addWrong(q,qText,myAns,correctAns,explain){
    this.wrongBook.push({timestamp:new Date().toLocaleString(),question:qText,myAnswer:myAns,correctAnswer:correctAns,explanation:explain});
  }
  levelPassed(lid){
    if(!this.completedLevels.includes(lid))this.completedLevels.push(lid);
    if(lid>=this.unlockedLevel)this.unlockedLevel=Math.min(lid+1,TOTAL_LEVELS);
  }
  isGraduated(){return this.completedLevels.length>=TOTAL_LEVELS;}
}

// ==================== 存档 ====================
function saveGame(p){try{localStorage.setItem('bagua_save',JSON.stringify(p.toJSON()));}catch(e){}}
function loadGame(){try{let d=localStorage.getItem('bagua_save');return d?PlayerState.fromJSON(JSON.parse(d)):null;}catch(e){return null;}}
function saveWrongBook(p){try{localStorage.setItem('bagua_wrong',JSON.stringify(p.wrongBook));}catch(e){}}

// ==================== 答案核验 ====================
function normalize(s){
  return s.trim().toLowerCase().replace(/[\s，,、。！!？?；;：:""''「」『』【】\(\)（）\-\—]/g,'');
}
function checkAnswer(q,playerAns){
  let pa=normalize(playerAns),type=q.t||"choice";
  if(type==="choice"){
    let ca=normalize(q.a),paFirst=pa[0]||"";
    return {correct:paFirst===ca,feedback:"正确答案是 "+q.a};
  }else if(type==="fill"){
    let corrects=[normalize(q.a)];
    if(q.ok)q.ok.forEach(x=>corrects.push(normalize(x)));
    let isCorrect=corrects.some(c=>pa===c);
    return {correct:isCorrect,feedback:"参考答案: "+q.a};
  }else if(type==="arrange"){
    let cp=new Set(normalize(q.a).split(",")),pp=new Set(pa.split(","));
    let overlap=0;cp.forEach(v=>{if(pp.has(v))overlap++;});
    let ratio=cp.size?overlap/cp.size:0;
    return {correct:ratio>=0.7,feedback:(ratio>=0.7?"匹配度 ":"匹配度仅 ")+Math.round(ratio*100)+"%，参考答案: "+q.a};
  }else if(type==="case"){
    let cp=new Set(normalize(q.a).split(",")),pp=new Set(pa.split(","));
    let overlap=0;cp.forEach(v=>{if(pp.has(v))overlap++;});
    let total=Math.max(cp.size,1),ratio=overlap/total;
    return {correct:ratio>=0.5,feedback:(ratio>=0.5?"分析匹配度 ":"分析匹配度仅 ")+Math.round(ratio*100)+"%，参考: "+q.a};
  }
  return {correct:false,feedback:"未知题型"};
}

// ==================== UI渲染 ====================
const app=document.getElementById('app');
let player=null;
let currentLevelQuestions=null,currentQIdx=0,currentLevelId=0,levelScore=0;
let pageState='menu'; // menu, level, handbook, wrongbook, levelSelect, ceremony

function render(){
  if(pageState==='menu')renderMenu();
  else if(pageState==='level')renderLevel();
  else if(pageState==='handbook')renderHandbook();
  else if(pageState==='wrongbook')renderWrongBook();
  else if(pageState==='levelSelect')renderLevelSelect();
  else if(pageState==='ceremony')renderCeremony();
  else renderMenu();
}

function h(tag,attrs={},...children){
  let el=document.createElement(tag);
  for(let[k,v]of Object.entries(attrs)){
    if(k==='className')el.className=v;
    else if(k.startsWith('on'))el.addEventListener(k.slice(2).toLowerCase(),v);
    else el.setAttribute(k,v);
  }
  children.forEach(c=>{if(typeof c==='string')el.appendChild(document.createTextNode(c));else if(c)el.appendChild(c);});
  return el;
}

function statusBar(){
  if(!player)return h('div',{className:'msg'},'未开始游戏');
  let pct=player.totalQuestions?Math.round(player.totalCorrect/player.totalQuestions*100):0;
  return h('div',{className:'status-bar'},
    h('span',{},player.playerName),
    h('span',{className:'level-badge'},'第'+player.currentLevel+'关'),
    h('span',{className:'lives'},'❤ '.repeat(player.lives)),
    h('span',{className:'score'},'⭐ '+player.score+'分'),
    h('span',{},'通关'+player.completedLevels.length+'/28'),
    h('span',{},'正确率'+pct+'%')
  );
}

function renderMenu(){
  app.innerHTML='';
  app.appendChild(h('header',{},h('h1',{},'🔮 六爻筑基闯关训练营'),h('div',{className:'sub'},'正统京房纳甲六爻 | 阶梯式28关 | 零基础到初级卦师')));
  if(player)app.appendChild(statusBar());
  let card=h('div',{className:'card'});
  let btns=[
    ['新游戏',startNewGame,'btn-primary'],
    ['继续游戏',continueGame,'btn-gold'],
    ['关卡选择',showLevelSelect,'btn-outline'],
    ['知识速查手册',showHandbook,'btn-outline'],
    ['我的错题本',showWrongBook,'btn-outline'],
  ];
  if(!player){btns=btns.slice(0,2);btns.push(['退出',()=>{},'btn-outline']);}
  btns.forEach(([txt,fn,cls])=>{
    card.appendChild(h('button',{className:'btn btn-block '+(cls||'btn-primary'),onClick:fn},txt));
  });
  app.appendChild(card);
  if(player&&player.isGraduated()){
    app.appendChild(h('div',{className:'card ceremony'},h('h3',{},'🏆 已通关全部28关！「六爻初级卦师」认证达成！')));
  }
}

function startNewGame(){
  let name=prompt('请输入你的卦师称号（留空默认"六爻学徒"）：');
  player=new PlayerState();
  if(name&&name.trim())player.playerName=name.trim();
  saveGame(player);
  startLevel(player.currentLevel);
}

function continueGame(){
  let saved=loadGame();
  if(saved){player=saved;startLevel(player.currentLevel);}
  else{alert('未找到存档，请开始新游戏！');}
}

function showLevelSelect(){
  if(!player){alert('请先开始游戏！');return;}
  pageState='levelSelect';render();
}

function renderLevelSelect(){
  app.innerHTML='';
  app.appendChild(statusBar());
  let hd=h('div',{className:'card'},h('h2',{},'关卡选择'));
  let stages={1:"筑基入门",2:"实操装卦",3:"用神定位",4:"基础断卦逻辑",5:"综合实战毕业"};
  for(let s=1;s<=5;s++){
    hd.appendChild(h('div',{className:'stage-title'},'阶段'+s+'：'+stages[s]));
    let grid=h('div',{className:'level-grid'});
    let startMap={1:1,2:7,3:15,4:21,5:25};
    let endMap={1:6,2:14,3:20,4:24,5:28};
    let start=startMap[s],end=endMap[s];
    for(let lid=start;lid<=end;lid++){
      let info=LEVEL_INFO[lid]||{},done=player.completedLevels.includes(lid);
      let lock=lid>player.unlockedLevel;
      let cur=lid===player.currentLevel;
      let cls='level-card';
      if(done)cls+=' done';
      else if(cur&&!lock)cls+=' current';
      else if(lock)cls+=' locked';
      let status='🔒';
      if(done)status='✅';
      else if(!lock)status=(cur?'🔓⏳':'🔓');
      let cardEl=h('div',{className:cls,onClick:()=>{
        if(!lock||done){player.currentLevel=lid;saveGame(player);startLevel(lid);}
      }},
        h('div',{className:'lv-num'},status+' 第'+lid+'关'),
        h('div',{className:'lv-name'},(info.name||'???'))
      );
      grid.appendChild(cardEl);
    }
    hd.appendChild(grid);
  }
  hd.appendChild(h('button',{className:'btn btn-outline btn-block',onClick:()=>{pageState='menu';render();}},'返回主菜单'));
  app.appendChild(hd);
}

function startLevel(lid){
  if(lid>TOTAL_LEVELS){pageState='ceremony';render();return;}
  if(!QB[lid]||!QB[lid].length){player.levelPassed(lid);player.currentLevel=lid+1;saveGame(player);startLevel(player.currentLevel);return;}
  if(player.completedLevels.includes(lid)&&player.currentLevel===lid&&lid<TOTAL_LEVELS){
    player.currentLevel=lid+1;saveGame(player);startLevel(player.currentLevel);return;
  }
  if(player.completedLevels.includes(lid)){pageState='levelSelect';render();return;}
  currentLevelId=lid;
  currentLevelQuestions=[...QB[lid]];shuffle(currentLevelQuestions);
  currentQIdx=0;levelScore=0;
  pageState='level';render();
}

function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}}

function renderLevel(){
  app.innerHTML='';
  let info=LEVEL_INFO[currentLevelId]||{};
  let freeHints=player.freeHintsLeft(currentLevelId);
  let extraHints=Math.max(0,Math.floor(player.score/HINT_COST));
  app.appendChild(statusBar());
  app.appendChild(h('div',{className:'card'},
    h('h2',{},'第'+currentLevelId+'关 | 阶段'+info.stage+'·'+info.sn),
    h('p',{},'📖 '+info.name),
    h('p',{},'📝 '+info.desc),
    h('p',{},'题目数: '+currentLevelQuestions.length+' | 💡 免费提示: '+freeHints+'次 | 额外可兑: '+extraHints+'次'),
    h('div',{className:'progress-bar'},h('div',{className:'fill',style:'width:'+(currentQIdx/currentLevelQuestions.length*100)+'%'}))
  ));
  if(currentQIdx>=currentLevelQuestions.length){
    finishLevel();return;
  }
  let q=currentLevelQuestions[currentQIdx];
  let typeLabels={choice:"选择题",fill:"填空题",arrange:"排卦题",case:"案例分析"};
  let qBox=h('div',{className:'question-box',id:'qbox'},
    h('p',{},'[题目 '+(currentQIdx+1)+'/'+currentLevelQuestions.length+'] '+typeLabels[q.t]+' ('+q.s+'分)'),
    h('p',{style:'margin-top:8px'},q.q)
  );
  if(q.o){
    let optDiv=h('div',{className:'options'});
    q.o.forEach((opt,i)=>{
      let lbl=h('label',{},h('input',{type:'radio',name:'qopt',value:opt[0]}),opt);
      optDiv.appendChild(lbl);
    });
    qBox.appendChild(optDiv);
    qBox.appendChild(h('input',{type:'text',id:'answerInput',placeholder:'输入选项字母或答案，按回车提交',onKeyDown:(e)=>{
      if(e.key==='Enter')submitAnswer();
    }}));
  }else{
    qBox.appendChild(h('textarea',{id:'answerInput',placeholder:'请输入你的答案...'}));
  }
  qBox.appendChild(h('div',{className:'toolbar'},
    h('button',{className:'btn btn-sm btn-gold',onClick:()=>submitAnswer()},'✓ 提交'),
    h('button',{className:'btn btn-sm btn-outline',onClick:()=>useHint()},'💡 提示 ('+freeHints+'免费)'),
    h('button',{className:'btn btn-sm btn-outline',onClick:()=>skipQuestion()},'⏭ 跳过'),
    h('button',{className:'btn btn-sm btn-outline',onClick:()=>showKnowledge(q.k||'')},'📖 知识点'),
    h('button',{className:'btn btn-sm btn-danger',onClick:()=>quitLevel()},'💾 保存退出')
  ));
  qBox.appendChild(h('div',{id:'feedback'}));
  app.appendChild(qBox);
}

function submitAnswer(){
  let inp=document.getElementById('answerInput'),pa=(inp?inp.value:'').trim();
  if(!pa){alert('请输入答案！');return;}
  let q=currentLevelQuestions[currentQIdx];
  let result=checkAnswer(q,pa);
  let fb=document.getElementById('feedback');fb.innerHTML='';
  if(result.correct){
    player.score+=q.s;levelScore+=q.s;player.recordAnswer(true);
    fb.appendChild(h('div',{className:'feedback success'},'✅ 正确！+'+q.s+'分'));
    if(q.e)fb.appendChild(h('div',{className:'feedback info'},'💡 '+q.e));
    let qbox=document.getElementById('qbox');qbox.className='question-box correct';
  }else{
    let lifeLost=player.recordAnswer(false);
    player.addWrong(currentLevelId,q.q,pa,q.a,q.e||'');
    saveWrongBook(player);
    fb.appendChild(h('div',{className:'feedback error'},'❌ 错误！'+result.feedback));
    if(q.e)fb.appendChild(h('div',{className:'feedback info'},'📚 知识点讲解：'+q.e));
    if(lifeLost)fb.appendChild(h('div',{className:'feedback error'},'💔 连错'+WRONG_PENALTY+'题，生命-1！(剩余❤'+player.lives+')'));
    let qbox=document.getElementById('qbox');qbox.className='question-box wrong';
  }
  saveGame(player);
  if(player.lives<=0){fb.appendChild(h('div',{className:'feedback error'},'💀 生命值归零！退回上一关重学...'));player.lives=INIT_LIVES;player.consecutiveWrong=0;player.currentLevel=Math.max(1,currentLevelId-1);saveGame(player);setTimeout(()=>startLevel(player.currentLevel),1500);return;}
  let nxt=h('button',{className:'btn btn-primary',style:'margin-top:10px;',onClick:nextQuestion},'继续 →');
  fb.appendChild(nxt);
}

function nextQuestion(){
  currentQIdx++;
  if(currentQIdx>=currentLevelQuestions.length)finishLevel();
  else render();
}

function useHint(){
  let result=player.useHint(currentLevelId);
  if(result==='none'){alert('提示次数已用完且积分不足！免费='+FREE_HINTS+'次已用完，需'+HINT_COST+'积分兑换。');return;}
  let label=result==='free'?'免费提示':'积分提示 -15分';
  let q=currentLevelQuestions[currentQIdx];
  let fb=document.getElementById('feedback');fb.innerHTML='';
  fb.appendChild(h('div',{className:'feedback hint'},'💡 ['+label+'] '+ (q.h||'请仔细审题，结合已学知识作答。')));
  saveGame(player);
}

function skipQuestion(){
  currentQIdx++;
  if(currentQIdx>=currentLevelQuestions.length)finishLevel();
  else render();
}

function showKnowledge(keyword){
  let fb=document.getElementById('feedback');fb.innerHTML='';
  fb.appendChild(h('div',{className:'feedback info'},'📖 知识点「'+keyword+'」——请使用知识速查手册（主菜单→知识速查手册）查看详细内容。'));
}

function quitLevel(){
  player.currentLevel=currentLevelId;saveGame(player);
  pageState='menu';render();
}

function finishLevel(){
  app.innerHTML='';
  app.appendChild(statusBar());
  let card=h('div',{className:'card'},
    h('h2',{},'关卡结算 - 第'+currentLevelId+'关'),
    h('p',{},'📊 本关得分: '+levelScore+'分'),
    h('p',{},'⭐ 总积分: '+player.score+'分'),
    h('p',{},'❤ 剩余生命: '+player.lives)
  );
  let answered=currentQIdx;
  let passRate=answered/currentLevelQuestions.length;
  if(player.lives>0&&answered>=currentLevelQuestions.length*0.6){
    player.levelPassed(currentLevelId);
    player.currentLevel=Math.min(currentLevelId+1,TOTAL_LEVELS);
    card.appendChild(h('div',{className:'feedback success'},'🎉 恭喜！第'+currentLevelId+'关通关！'));
    if([6,14,20,24,28].includes(currentLevelId)){player.score+=30;card.appendChild(h('p',{},'🎁 阶段考核通关奖励 +30分！'));}
    saveGame(player);
    if(player.isGraduated()){
      card.appendChild(h('button',{className:'btn btn-gold btn-block',onClick:()=>{pageState='ceremony';render();}},'🏆 参加毕业典礼'));
    }else{
      card.appendChild(h('button',{className:'btn btn-primary btn-block',onClick:()=>startLevel(player.currentLevel)},'进入下一关 →'));
    }
  }else{
    player.consecutiveWrong=0;saveGame(player);
    card.appendChild(h('div',{className:'feedback error'},'📛 本关未通过，请重新挑战！'));
    card.appendChild(h('button',{className:'btn btn-outline btn-block',onClick:()=>startLevel(currentLevelId)},'重新挑战此关'));
  }
  card.appendChild(h('button',{className:'btn btn-outline btn-block',onClick:()=>{pageState='levelSelect';render();}},'关卡选择'));
  card.appendChild(h('button',{className:'btn btn-outline btn-block',onClick:()=>{pageState='menu';render();}},'返回主菜单'));
  app.appendChild(card);
}

function renderCeremony(){
  app.innerHTML='';
  let pct=player.totalQuestions?Math.round(player.totalCorrect/player.totalQuestions*100):0;
  app.appendChild(h('div',{className:'card ceremony'},
    h('h1',{},'🏆 毕业典礼 🏆'),
    h('div',{className:'cert'},
      h('p',{},'━'.repeat(40)),
      h('p',{},player.playerName+'，恭喜你！'),
      h('p',{},'成功通关六爻筑基闯关训练营全部28关'),
      h('p',{},'🔮 授予「六爻初级卦师」电子结业认证 🔮'),
      h('p',{},'━'.repeat(40)),
      h('p',{},'总积分：'+player.score+'分'),
      h('p',{},'总答题：'+player.totalQuestions+'题'),
      h('p',{},'正确率：'+pct+'%'),
      h('p',{},'━'.repeat(40)),
      h('p',{},'体系：正统京房纳甲六爻'),
      h('p',{},'愿你以卦明心，洞察天地人事！')
    ),
    h('button',{className:'btn btn-gold btn-block',onClick:()=>{pageState='menu';render();}},'返回主菜单')
  ));
}

function showHandbook(){pageState='handbook';render();}
function renderHandbook(){
  app.innerHTML='';
  app.appendChild(statusBar());
  let hb=h('div',{className:'card knowledge-page'},h('h2',{},'六爻知识速查手册'));
  let pages=[
    ['阴阳爻与爻位',()=>{
      hb.innerHTML='';hb.appendChild(h('h2',{},'阴阳爻与爻位'));
      ['阳爻 ⚊ = 连线，卦中记"九"(初九、九二...上九)',
       '阴爻 ⚋ = 断线，卦中记"六"(初六、六二...上六)',
       '爻位：初→二→三→四→五→上(从下往上)',
       '下三爻=内卦(下卦)，上三爻=外卦(上卦)',
       '初爻为事物开始，上爻为事物终结'].forEach(l=>hb.appendChild(h('p',{},l)));
      hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));
    }],
    ['八卦基础',()=>{
      hb.innerHTML='';hb.appendChild(h('h2',{},'八卦基础'));
      let t=h('table');t.innerHTML='<tr><th>卦</th><th>符号</th><th>五行</th><th>方位</th><th>身体</th><th>卦德</th></tr>';
      for(let[k,v]of Object.entries(BAGUA))t.innerHTML+='<tr><td>'+k+'</td><td>'+v.sym+'</td><td>'+v.wx+'</td><td>'+v.dir+'</td><td>'+v.body+'</td><td>-</td></tr>';
      hb.appendChild(t);
      hb.appendChild(h('p',{},'口诀：乾三连坤六断震仰盂艮覆碗离中虚坎中满兑上缺巽下断'));
      hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));
    }],
    ['五行生克',()=>{
      hb.innerHTML='';hb.appendChild(h('h2',{},'五行生克'));
      ['五行：木·火·土·金·水','相生：木→火→土→金→水→木',
       '相克：木克土→土克水→水克火→火克金→金克木',
       '口诀：木火土金水顺次生，木土水火金隔一克'].forEach(l=>hb.appendChild(h('p',{},l)));
      hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));
    }],
    ['十二地支',()=>{
      hb.innerHTML='';hb.appendChild(h('h2',{},'十二地支'));
      let t=h('table'),hd='<tr><th>地支</th><th>五行</th><th>生肖</th><th>时辰</th><th>月令</th></tr>';
      DZ.forEach(dz=>{hd+='<tr><td>'+dz+'</td><td>'+DZ_WX[dz]+'</td><td>'+DZ_ZODIAC[dz]+'</td><td>'+({子:'23-1',丑:'1-3',寅:'3-5',卯:'5-7',辰:'7-9',巳:'9-11',午:'11-13',未:'13-15',申:'15-17',酉:'17-19',戌:'19-21',亥:'21-23'})[dz]+'时</td><td>'+({寅:'正月',卯:'二月',辰:'三月',巳:'四月',午:'五月',未:'六月',申:'七月',酉:'八月',戌:'九月',亥:'十月',子:'十一月',丑:'十二月'})[dz]+'</td></tr>';});
      t.innerHTML=hd;hb.appendChild(t);
      hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));
    }],
    ['天干',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'十天干'));['甲乙=木(甲阳乙阴) | 丙丁=火(丙阳丁阴)','戊己=土(戊阳己阴) | 庚辛=金(庚阳辛阴) | 壬癸=水(壬阳癸阴)','纳甲：乾甲壬、坤乙癸、震庚、巽辛、坎戊、离己、艮丙、兑丁'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['地支冲合',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'地支冲合'));['六冲：子午、丑未、寅申、卯酉、辰戌、巳亥(相隔6位)','六合：子丑、寅亥、卯戌、辰酉、巳申、午未','三合局：申子辰=水、巳酉丑=金、寅午戌=火、亥卯未=木','冲=对立冲突快变，合=结合稳定长久'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['纳甲歌诀',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'纳甲装卦歌诀'));['乾(金)甲子外壬午：子寅辰午申戌','坎(水)戊寅外戊申：寅辰午申戌子','艮(土)丙辰外丙戌：辰午申戌子寅','震(木)庚子外庚午：子寅辰午申戌(同乾)','巽(木)辛丑外辛未：丑亥酉未巳卯','离(火)己卯外己酉：卯丑亥酉未巳','坤(土)乙未外癸丑：未巳卯丑亥酉','兑(金)丁巳外丁亥：巳卯丑亥酉未'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['六亲规则',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'六亲排定规则'));['以卦所属八宫五行为"我"：','同我者=兄弟 | 我生者=子孙 | 我克者=妻财','克我者=官鬼 | 生我者=父母','八字：同兄、生子、克财、克我官、生我父','注意：不是本卦五行，而是卦宫五行！'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['世应定位',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'世应定位'));['本宫卦(八纯)：世在上(6)','一世~五世：世在1~5爻','游魂卦(第七卦)：世在4 | 归魂卦(第八卦)：世在3','应爻 = 世爻位置 + 3(超过6减6)','口诀：本六、一二、二三、三三、四四、五五、游四、归三'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['旺相休囚死',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'旺相休囚死判定'));['当令者旺——与月建五行相同，力量最强，大吉','令生者相——月建所生之五行，次旺','生令者休——生月建之五行，力量消减','克令者囚——克月建之五行，被压制','令克者死——被月建所克之五行，力量最弱'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['动变爻规则',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'动变爻规则'));['老阳○(三背)：阳爻变阴爻，为动爻','老阴×(三字)：阴爻变阳爻，为动爻','少阳—(1背2字)：不动 | 少阴- -(1字2背)：不动','回头生=变爻生本爻=吉 | 回头克=变爻克本爻=凶','化进神(寅→卯)=吉 | 化退神(卯→寅)=凶'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['六冲六合卦',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'六冲六合卦'));['六冲卦(10个)：乾坎艮震巽离坤兑+天雷无妄+雷天大壮','六合卦(8个)：地天泰天地否水泽节泽水困山火贲火山旅雷地豫地雷复','六冲=主散快变不稳 | 婚怕冲喜合 | 讼喜冲怕合','六合=主成稳定长久 | 婚喜合怕冲 | 出行怕合'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['各场景用神速查',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'各场景用神速查'));['求财→妻财 | 事业/工作→官鬼 | 考试/学业→父母','感情/婚姻：女测→官鬼 男测→妻财','寻人→按六亲身份 | 自身运势→世爻','出行→世爻+应爻(目的地) | 疾病→官鬼+子孙+世爻'].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
    ['常见易错点',()=>{hb.innerHTML='';hb.appendChild(h('h2',{},'常见易错点汇总'));[
      '1.五行生克方向：木火土金水顺次生，木土水火金隔一克',
      '2.纳甲：震卦和乾卦地支相同(天干不同)，坤卦内乙外癸',
      '3.六亲以卦宫五行为准！不是本卦五行！天风姤属乾宫(金)',
      '4.世应：世+3=应(超6减6)；游魂世四归魂世三',
      '5.旺衰月建为提纲月建权重>日辰',
      '6.六冲忌婚姻合作(主散)，六合忌诉讼出行(主滞)',
      '7.动爻回头生=吉，回头克=凶；化进神=吉，化退神=凶'
    ].forEach(l=>hb.appendChild(h('p',{},l)));hb.appendChild(h('button',{className:'btn btn-outline',onClick:renderHandbook},'← 返回目录'));}],
  ];
  pages.forEach(([name,fn])=>{
    hb.appendChild(h('button',{className:'btn btn-outline btn-block',onClick:fn},name));
  });
  hb.appendChild(h('button',{className:'btn btn-primary btn-block',onClick:()=>{pageState='menu';render();}},'返回主菜单'));
  app.appendChild(hb);
}

function showWrongBook(){
  if(!player){alert('请先开始游戏！');return;}
  pageState='wrongbook';render();
}

function renderWrongBook(){
  app.innerHTML='';
  app.appendChild(statusBar());
  let card=h('div',{className:'card'},h('h2',{},'错题本 - '+player.playerName));
  let wb=player.wrongBook;
  if(!wb||!wb.length){card.appendChild(h('p',{},'🎉 太厉害了，还没有错题！'));}
  else{
    let recent=[...wb].reverse().slice(0,30);
    recent.forEach((w,i)=>{
      card.appendChild(h('div',{className:'question-box',style:'border-left-color:var(--red)'},
        h('p',{},'['+(i+1)+'] '+ (w.timestamp||'')),
        h('p',{},'题目：'+(w.question||'').slice(0,100)),
        h('p',{},'你的答案：'+w.myAnswer),
        h('p',{},'正确答案：'+w.correctAnswer),
        h('p',{},'讲解：'+(w.explanation||'').slice(0,150))
      ));
    });
    card.appendChild(h('p',{},'共 '+wb.length+' 条错题记录'));
  }
  card.appendChild(h('button',{className:'btn btn-outline btn-block',onClick:()=>{pageState='menu';render();}},'返回主菜单'));
  app.appendChild(card);
}

// ==================== 初始化 ====================
// 尝试加载存档
player=loadGame();
pageState='menu';
render();
