const SOURCES={
A:["用户提供原文（第01—13节）","https://mp.weixin.qq.com/s/CwueVCCv2JdkiBQfJ2wlJQ","原文线索"],
AR:["澎湃号转载｜周迅离婚了，我想聊聊她的5个摇滚情人","https://m.thepaper.cn/newsDetail_forward_10510776","转载文章"],
Z:["1905电影网｜周迅","https://m.1905.com/m/star/info/244/","人物资料"],
ZX:["南都周刊｜周迅专访：我用十年学会了爱","https://eladies.sina.com.cn/news/p/2008/1010/1534775761.shtml","人物访谈"],
BX:["新京报｜周迅又成“恋爱中的宝贝”","https://m.bjnews.com.cn/detail/155147703214112.html","媒体报道"],
DP:["1905电影网｜窦鹏","https://m.1905.com/m/star/info/1488/","人物资料"],
DC:["搜狐娱乐｜王菲献声《致青春》","https://yule.sohu.com/20130328/n370708183.shtml","作品报道"],
DW:["百度百科｜窦唯","https://bkso.baidu.com/item/%E7%AA%A6%E5%94%AF/0","人物资料"],
DF:["乐队网｜窦唯及做梦乐队","https://bandchina.com/portal/article/index.html?cid=9&id=1370","行业资料"],
F:["百度百科｜王菲","https://bkso.baidu.com/item/%E7%8E%8B%E8%8F%B2/11029","人物资料"],
FM:["南方都市报｜王菲与窦唯的婚姻档案","https://eladies.sina.com.cn/amusement/news/acternews/2000-03-28/22729.shtml","媒体报道"],
YA:["1905电影网｜张亚东","https://www.1905.com/mdb/star/345/","人物资料"],
YB:["新浪｜张亚东作品资料","https://ent.sina.com.cn/y/2008-11-28/11072270849.shtml","作品资料"],
YI:["新浪｜音乐制作人张亚东访谈","https://ent.sina.cn/zy/2019-06-17/detail-ihvhiqay6203871.d.html","当事人访谈"],
YF:["音乐生活报｜张亚东与王菲合作","https://ent.sina.com.cn/p/i/2004-03-04/1754321110.html","当事人访谈"],
YQ:["新浪/天府早报｜瞿颖经纪人证实恋情","https://ent.sina.com.cn/s/m/2006-08-17/06001204033.html","媒体报道"],
YD:["澎湃号媒体｜张亚东、窦唯与朴树的音乐往来","https://www.thepaper.cn/newsDetail_forward_3762371","媒体报道"],
P:["太合音乐｜朴树","https://music.taihe.com/artist/A10047859","官方艺人资料"],
PD:["豆瓣音乐｜《我去2000年》唱片信息","https://music.douban.com/subject/35549284/","唱片资料"],
PI:["凤凰网｜朴树、高晓松、张亚东的故事","https://ishare.ifeng.com/c/s/7o2TMxfXiic","媒体报道"],
J:["1905电影网｜贾宏声","https://m.1905.com/m/star/1469","人物资料"],
JI:["搜狐娱乐｜贾宏声生平","https://yule.sohu.com/20100705/n273299573.shtml","人物报道"],
JT:["1905电影网｜《昨天》","https://www.1905.com/mdb/film/304330/","电影资料"],
L:["搜狐娱乐｜李亚鹏履历","https://yule.sohu.com/20080910/n259492412.shtml","人物资料"],
LR:["南方周末｜李亚鹏：关于成长的故事","https://www.dzwww.com/yule/yulexinwen/200104060192.htm","当事人访谈"],
G:["新民周刊｜高原：返回青春现场","https://www.xinminweekly.com.cn/fengmian/2025/07/16/32869.html","当事人访谈"],
GR:["搜狐｜《红磡1994》高原专访","https://www.sohu.com/a/378345893_486930","当事人访谈"],
GP:["文汇报｜《返场》里的90年代","https://wenhui.whb.cn/third/jinri/202010/15/374908.html","作品报道"],
GS:["新浪｜高原的摄影创作","https://ent.sina.com.cn/y/2015-04-27/16074321710.shtml","媒体报道"],
Q:["长沙晚报｜瞿颖访谈","https://www.icswb.com/h/100991/20161212/454607.html","人物资料"],
S:["1905电影网｜宋宁峰","https://www.1905.com/mdb/star/3124299/","人物资料"],
SQ:["新浪｜齐溪公开宣布与宋宁峰离婚","https://ent.sina.com.cn/s/m/2019-09-16/doc-iicezzrq6272767.shtml","当事人公开消息"],
QI:["1905电影网｜齐溪","https://www.1905.com/mdb/star/1545/","人物资料"],
X:["星外星音乐｜姜昕","https://www.xwx.cn/stars/gvAzQNlb","官方艺人资料"],
XI:["京华时报｜姜昕与窦唯、高原","https://music.yule.sohu.com/20070128/n247889729.shtml","当事人访谈"],
YG:["澎湃新闻｜鼓三儿张永光","https://m.thepaper.cn/newsDetail_forward_1288821","媒体报道"],
YGP:["维基百科｜张永光","https://zh.wikipedia.org/wiki/%E5%BC%A0%E6%B0%B8%E5%85%89","百科资料"],
ML:["新浪｜张炬纪念专辑《礼物》","https://ent.sina.com.cn/x/2005-05-18/0417726420.html","作品报道"],
ST:["新浪｜栾树新歌《礼物》","https://ent.sina.cn/music/yneidi/2016-11-25/detail-ifxyawmp0090409.d.html","作品报道"],
YM:["凤凰网｜咏梅访谈","https://culture.ifeng.com/c/7nc3ig1bibo","当事人访谈"],
HX:["新浪｜中国摇滚档案解封","https://ent.sina.com.cn/y/2006-07-25/10301171348.html","音乐报道"],
RC:["新京报｜中国摇滚三十年","https://m.bjnews.com.cn/detail/155143583214258.html","历史报道"],
R3:["中国新闻周刊｜魔岩三杰，熄灭一颗星","https://news.inewsweek.cn/people/2026-09-07/31920.shtml","历史报道"],
CZ:["维基百科｜崔健","https://zh.wikipedia.org/wiki/%E5%B4%94%E5%81%A5","百科资料"],
ZC:["维基百科｜张楚","https://zh.wikipedia.org/wiki/%E5%BC%A0%E6%A5%9A_%28%E6%AD%8C%E6%89%8B%29","百科资料"],
HY:["维基百科｜何勇","https://zh.wikipedia.org/wiki/%E4%BD%95%E5%8B%87_%28%E6%AD%8C%E6%89%8B%29","百科资料"],
DING:["维基百科｜丁武","https://zh.wikipedia.org/wiki/%E4%B8%81%E6%AD%A6","百科资料"],
ZJ:["维基百科｜张炬","https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%82%AC_%28%E9%9F%B3%E4%B9%90%E4%BA%BA%29","百科资料"],
GQ:["新浪｜高旗与超载乐队","https://ent.sina.com.cn/y/2013-07-31/12363976761.shtml","艺人报道"],
XW:["维基百科｜许巍","https://zh.wikipedia.org/wiki/%E8%AE%B8%E5%B7%8D","百科资料"],
ZQ:["新浪｜郑钧访谈","https://ent.sina.com.cn/y/2013-05-31/15533933658.shtml","当事人访谈"],
ZH:["哔哩哔哩｜《赤裸裸》MV资料","https://www.bilibili.com/video/BV1tF411a7Vv/","作品页面"],
LU:["1905电影网｜路学长","https://m.1905.com/m/star/5334/","人物资料"],
LO:["1905电影网｜娄烨","https://m.1905.com/m/star/2995899/","人物资料"],
ZY:["1905电影网｜张杨","https://www.1905.com/mdb/star/357507","人物资料"],
HJ:["1905电影网｜黄觉","https://m.1905.com/m/star/info/667/","人物资料"],
GX:["百度百科｜高晓松","https://bkso.baidu.com/item/%E9%AB%98%E6%99%93%E6%9D%BE/431523","人物资料"],
LL:["维基百科｜老狼","https://zh.wikipedia.org/wiki/%E8%80%81%E7%8B%BC","百科资料"],
SK:["清华校友总会｜宋柯访谈","https://www.tsinghua.org.cn/info/1014/11220.htm","当事人访谈"],
W:["1905电影网｜吴晓敏","https://www.1905.com/mdb/star/797/","人物资料"],
WM:["新浪｜吴晓敏档案","https://ent.sina.com.cn/ku/star_detail_index.d.html?id=fyhvyie0195343&type=base","人物资料"],
GY:["1905电影网｜高圆圆","https://m.1905.com/m/star/info/205/","人物资料"],
WX:["1905电影网｜王学兵","https://www.1905.com/mdb/star/511/","人物资料"],
CWB:["爱奇艺｜王学兵作品资料","https://www.iq.com/actor-info/%E7%8E%8B%E5%AD%A6%E5%85%B5-wang-xue-bing-215128105?lang=zh_cn","作品资料"],
XT:["1905电影网｜《古墓荒斋》","https://www.1905.com/mdb/film/2208052/","电影资料"],
H3:["凤凰网｜红磡摇滚中国乐势力","https://news.ifeng.com/mainland/200906/0617_17_1206551_3.shtml","历史报道"]
};
const GROUPS={rock:{name:"摇滚音乐人",color:"#F0B45B"},film:{name:"影视创作者",color:"#F38D91"},prod:{name:"制作与摄影",color:"#85D7BA"},pop:{name:"流行与民谣",color:"#A9A4F2"},event:{name:"乐队 / 事件",color:"#9CA6B9"}};
const TYPES={love:{name:"公开婚恋",color:"#F07894"},family:{name:"亲属",color:"#AE99F5"},music:{name:"音乐合作",color:"#F3B757"},film:{name:"影视合作",color:"#6ABEDC"},friend:{name:"友谊 / 同窗",color:"#83D2AF"},event:{name:"演出 / 乐队",color:"#A8AFBF"}};
let NODES=[],EDGES=[];
function p(id,name,group,dob,role,bio,works,src,x,y,opts={}){NODES.push({id,name,group,dob,role,bio,works,src,x,y,...opts})}
function e(a,b,type,label,period,detail,src,level="公开资料"){EDGES.push({a,b,type,label,period,detail,src,level})}
p("zx","周迅","film","1974-10-18","演员 / 歌手","从1991年《古墓荒斋》进入电影行业，90年代在北京从事歌唱和表演。她的音乐与电影合作将多条摇滚圈人物故事交织起来。",["苏州河","那时花开","如果·爱","夏天"],["Z","ZX","BX"],630,480,{core:true});
p("dp","窦鹏","prod","","音乐人 / 影视作曲","由歌唱与键盘演奏走向电影音乐创作，为《苏州河》《孔雀》《老炮儿》等影片提供音乐。与窦唯为堂兄弟。",["恍惚的眼前","致青春","孔雀","大鱼海棠"],["DP","DC","ZX","A"],475,420,{core:true});
p("dw","窦唯","rock","1969-10-14","摇滚 / 实验音乐人","曾任黑豹主唱，随后组建做梦乐队。1994年以《黑梦》确立个人风格，此后逐步走向器乐与实验音乐。",["无地自容","黑梦","艳阳天","山河水"],["DW","DF","HX"],515,245,{core:true});
p("wf","王菲","pop","1969-08-08","歌手 / 词曲作者","华语流行音乐代表歌手，作品融入另类摇滚、电子和梦幻流行元素，90年代与北京音乐人有长期创作交集。",["天空","浮躁","寓言","红豆"],["F","YF","FM"],710,225,{core:true});
p("yd","张亚东","prod","1969-03-11","制作人 / 音乐人","山西大同人，90年代赴北京发展，参与窦唯、王菲、朴树、许巍等音乐人的唱片制作，是贯穿多个创作圈层的重要节点。",["浮躁（制作）","我去2000年（制作）","生如夏花（制作）","艳阳天（乐手）"],["YA","YB","YI"],920,300,{core:true});
p("ps","朴树","pop","1973-11-08","歌手 / 创作人","本名濮树，1996年签约麦田音乐，1999年推出首张专辑，后来与张亚东继续合作，创作音乐与电影主题曲。",["白桦林","New Boy","那些花儿","生如夏花","平凡之路"],["P","PD","YI"],790,470,{core:true});
p("jh","贾宏声","film","1967-03-19","演员","1985年进入中央戏剧学院，参与第五、六代导演的诸多电影，与周迅合作《苏州河》，并在张杨电影《昨天》中演出。",["银蛇谋杀案","周末情人","苏州河","昨天"],["J","JI","JT"],460,650,{death:"2010-07-05",core:true});
p("ly","李亚鹏","film","1971-09-27","演员 / 公益人士","中央戏剧学院表演系毕业，1993年曾在乌鲁木齐组织摇滚音乐会，后来凭电视剧进入公众视野。",["将爱情进行到底","笑傲江湖","射雕英雄传"],["L","LR","F"],745,665,{core:true});
p("sn","宋宁峰","film","1981-03-07","演员 / 模特","原名宋宁，曾做DJ、玩朋克乐队，后来从模特转入影视表演。",["阿司匹林","相爱相亲","烟火人家"],["S","SQ","A"],590,835,{core:true});
p("gy","高原","prod","","摄影师","以影像记录1990年代北京音乐现场，参与红磡演出拍摄，曾为多张摇滚唱片提供封面摄影，出版影像及口述史作品。",["把青春唱完","红磡1994","返场","艳阳天（封面）"],["G","GR","GP"],315,445,{core:true});
p("jx","姜昕","rock","1971-10-26","摇滚歌手","90年代进入北京摇滚圈，1996年发行首张专辑，后以《纯粹》等作品获关注，并出版个人文字作品。",["花开不败","纯粹","我不是随便的花朵","长发飞扬的日子"],["X","XI"],310,235);
p("ls","栾树","rock","","音乐人 / 制作人","曾任黑豹键盘手及主唱，后来担任音乐制作人，策划纪念张炬的《礼物》。",["礼物","栾树·之礼"],["ST","YM","ML"],395,80);
p("dy","窦颖","pop","","歌手 / 和声","窦唯的妹妹，曾参与王菲演出和声。与窦唯、张亚东等有音乐工作交集。",["王菲1999武道馆演出（和声）"],["YD","A"],785,85);
p("qy","瞿颖","film","1971-07-02","演员 / 模特 / 歌手","模特出身，出演多部电影电视剧，也录制过音乐作品。",["有话好好说","真情告白","加速度"],["Q","YQ"],1010,520);
p("yy","高圆圆","film","1979-10-05","演员","从广告、电影走入大众视野，参演《爱情麻辣烫》《青红》等作品。",["青红","开往春天的地铁","单身男女"],["GY","A"],1105,175);
p("wxm","吴晓敏","film","1981-12-27","演员","又名吴岱凝，毕业于上海戏剧学院。2005年与朴树举行婚礼。",["褡裢王爷"],["W","WM"],875,680);
p("qx","齐溪","film","1984-09-16","演员","舞台剧出身，出演《恋爱的犀牛》，后来凭《浮城谜事》等电影受到关注。",["浮城谜事","地久天长","恋爱的犀牛"],["QI","SQ"],740,870);
p("yh","咏梅","film","","演员","为黑豹早期MV出镜。凭《地久天长》获柏林电影节最佳女演员银熊奖。",["地久天长","小欢喜"],["YM","QI"],205,90);
p("zg","张永光","rock","1961-10-29","鼓手（鼓三儿）","从民乐转向打击乐，与崔健及ADO乐队合作，是中国摇滚早期重要鼓手。",["新长征路上的摇滚（鼓）","礼物（鼓）"],["YG","YGP","ML"],110,235,{death:"2014-12-23"});
p("cj","崔健","rock","1961-08-02","摇滚歌手 / 创作人","中国摇滚先驱，1986年演唱《一无所有》，与ADO等乐手合作推出多张专辑。",["一无所有","新长征路上的摇滚","解决","飞狗"],["CZ","RC"],70,420);
p("zc","张楚","rock","1968-11-17","摇滚歌手","原名张红兵，魔岩三杰之一，以诗性表达和音乐创作受到关注。",["姐姐","孤独的人是可耻的","造飞机的工厂"],["ZC","HX","R3"],185,590);
p("hy","何勇","rock","1969-02-15","摇滚歌手","魔岩三杰之一，1994年发行《垃圾场》并参加红磡演出。",["垃圾场","钟鼓楼","姑娘漂亮"],["HY","R3"],95,690,{death:"2026-09-01"});
p("zju","张炬","rock","1970-05-17","贝斯手","唐朝乐队创始成员之一，1995年离世。1997年与2005年，音乐伙伴相继推出纪念作品。",["梦回唐朝（贝斯）","唐朝（专辑）"],["ZJ","ML"],185,360,{death:"1995-05-11"});
p("ding","丁武","rock","1962-12-30","唐朝主唱 / 吉他手","曾担任黑豹主唱，后共同创建唐朝乐队，以高亢嗓音与重金属音乐闻名。",["梦回唐朝","演义"],["DING","RC","ML"],80,90);
p("zheng","郑钧","rock","","摇滚歌手","1990年代凭借首张专辑《赤裸裸》受到关注；曾与朱洪茂等乐手合作。",["赤裸裸","回到拉萨","灰姑娘"],["ZQ","ZH","A"],240,810);
p("zhu","朱洪茂","rock","","吉他手 / 编曲 / 演员","参与郑钧早期唱片编曲，与路学长、张杨的电影创作发生交集；可靠公开生平资料较少。",["赤裸裸（编曲）","长大成人","昨天"],["ZH","JT","A"],360,840);
p("lux","路学长","film","1964-06-25","导演 / 编剧","毕业于北京电影学院，处女作《长大成人》关注青年及摇滚文化，之后执导多部电影。",["长大成人","卡拉是条狗","非常夏日"],["LU","ZH"],425,980,{death:"2014-02-20"});
p("zy","张杨","film","1967-03-28","导演 / 编剧","中央戏剧学院导演系毕业，执导电影《昨天》，在影片中呈现贾宏声的经历与音乐背景。",["昨天","洗澡","爱情麻辣烫"],["ZY","JT"],300,1000);
p("lou","娄烨","film","1965","导演 / 编剧","第六代电影导演代表，作品常在现实观察与个体情感之间展开。",["苏州河","浮城谜事","风中有朵雨做的云"],["LO"],530,1000);
p("gx","高晓松","prod","1969-11-14","词曲作者 / 导演","校园民谣创作代表，参与创立麦田音乐，执导《那时花开》，连接音乐与影视领域。",["同桌的你","青春无悔","那时花开"],["GX","A","LL"],1050,805);
p("ll","老狼","pop","1968-12-03","歌手","本名王阳，早期青铜器乐队主唱，校园民谣代表，与高晓松合作多首作品。",["同桌的你","睡在我上铺的兄弟","恋恋风尘"],["LL","GP"],1190,660);
p("sk","宋柯","prod","1965","音乐产业 / 制作","麦田音乐创始人之一，参与推出朴树、叶蓓、老狼等歌手。",["麦田音乐","我去2000年（发行相关）"],["SK","P"],1200,445);
p("hj","黄觉","film","1974-08-07","演员 / 音乐人","原名黄珏，舞蹈专业出身，凭《恋爱中的宝贝》进入影视圈，与周迅同台合作。",["恋爱中的宝贝","地球最后的夜晚","开端"],["HJ","A"],525,530);
p("wang","王学兵","film","1971-09-06","演员","中央戏剧学院毕业，与李亚鹏、陈建斌是同一时期的中戏学生；涉及影视及摇滚MV故事。",["将爱情进行到底","不要和陌生人说话","一个勺子"],["WX","CWB","A"],855,910);
p("cb","陈建斌","film","","演员 / 导演","中戏表演系出身，与王学兵同学并有影视合作。",["一个勺子","甄嬛传"],["CWB","A"],1030,990);
p("xie","谢铁骊","film","","导演","执导《古墓荒斋》，是周迅早期电影生涯的重要合作对象。",["古墓荒斋"],["XT","A"],620,660);
p("xw","许巍","rock","1968-07-21","创作歌手","西安音乐人，曾组成飞乐队，发行个人专辑《在别处》《那一年》等。",["在别处","时光·漫步","蓝莲花"],["XW","YB","ML"],1180,75);
p("gq","高旗","rock","1968-02-26","超载主唱","1991年组建超载乐队，从重金属向更多风格拓展。",["超载","魔幻蓝天","生命是一次奇遇"],["GQ","ML"],1250,280);
p("hong","红磡1994","event","","演出事件","1994年12月，窦唯、张楚、何勇与唐朝乐队在香港红磡共同演出，摄影师高原记录现场。",["摇滚中国乐势力"],["R3","H3","GR"],155,500);
p("black","黑豹乐队","event","","乐队","1987年成立，中国摇滚早期代表乐队，曾有丁武、窦唯、栾树等成员。",["无地自容","Don't Break My Heart"],["RC","DF","YM"],430,145);
p("tang","唐朝乐队","event","","乐队","中国早期重金属乐队，丁武、张炬为重要成员，曾参与1994年红磡演出。",["梦回唐朝"],["RC","DING","ZJ","H3"],65,335);
p("gift","礼物","event","","2005纪念唱片","由栾树等音乐人发起的纪念唱片，以音乐怀念张炬。",["礼物"],["ML","ST"],235,155);
p("bud","武道馆1999","event","","王菲演唱会","王菲日本武道馆演唱会，原文记述窦唯、张亚东、窦颖同场参与音乐工作。",["Don't Break My Heart（现场）"],["A","YD"],870,150);
p("dream","做梦乐队","event","","乐队","窦唯离开黑豹后组建的乐队，为其后续个人创作提供基础。",["希望之光"],["DF","A"],640,88);
p("gyy","高圆圆与张亚东相关作品","event","","作品线索","作为原文涉及的电影与音乐交集，高圆圆出演《开往春天的地铁》，张亚东负责该片配乐。",["开往春天的地铁"],["GY","YA"],1200,170);
p("wuy","伍宇娟","film","","演员","中央戏剧学院出身，原文记述她与贾宏声为同学。",["疯狂的代价","雪山飞狐"],["A"],415,760);
p("xu","徐静蕾","film","","演员 / 导演","原文提及其影视创作与张亚东的工作交集。",["将爱情进行到底","我和爸爸"],["A","L"],1130,935);
p("hb","胡兵","film","","演员 / 模特","与瞿颖合作电视剧《真情告白》。",["真情告白"],["A","Q"],1170,570);
p("hd","胡东","film","","演员 / 模特","原文中周迅杭州演出时期的认识对象；与胡兵为兄弟（原文线索）。",[],["A"],1260,750);
p("huang","黄磊","film","","演员 / 导演","与周迅在电视剧《人间四月天》《橘子红了》中合作；原文称他向高晓松推荐周迅。",["人间四月天","橘子红了"],["A"],940,840);
p("zhang","张培仁","prod","","唱片策划人","魔岩文化相关音乐产业推动者，与90年代大陆摇滚的推广密切相关。",["中国火（合辑项目）"],["H3","G"],85,840);
p("wu","王勇","rock","","音乐人","曾参加1993年李亚鹏在乌鲁木齐组织的摇滚音乐会。",["安魂曲"],["LR","A"],930,1000);
p("eyes","眼镜蛇乐队","event","","女子摇滚乐队","参与1993年乌鲁木齐摇滚音乐会。",[],["LR","A"],775,1000);

e("zx","dp","love","曾交往","约1993—1998","周迅在专访中回顾与窦鹏交往五年及赴北京的经历。",["ZX","BX"]);
e("zx","jh","film","联合主演","2000上映","娄烨电影《苏州河》中的主要演员。",["J","Z","LO"]);
e("zx","jh","love","曾交往（媒体报道）","约1998","新京报回顾两人因《苏州河》结缘的关系；不推断分手原因。",["BX","ZX"]);
e("zx","ps","film","共同出演","2002上映","共同出演高晓松执导的电影《那时花开》。",["P","GX","A"]);
e("zx","ps","love","曾交往（媒体报道）","约1999","多家媒体记述二人在《那时花开》拍摄时期相识；不推断私人细节。",["BX","ZX"]);
e("zx","sn","love","曾交往（媒体报道）","约2000","新京报、南都周刊的人物回顾提及二人曾交往。",["BX","ZX"]);
e("zx","ly","love","曾交往（媒体报道）","约2001—2003","媒体回顾周、李因《射雕英雄传》结缘的关系。",["BX","ZX"]);
e("zx","ly","film","联合主演","2003","两人分别饰演黄蓉、郭靖。",["A","L"]);
e("zx","hj","film","共同出演 / 旧识","2000年代","两人出演《恋爱中的宝贝》；原文记述早年认识。",["HJ","A"]);
e("zx","xie","film","早期电影合作","1991","谢铁骊执导《古墓荒斋》，周迅参与出演。",["XT","Z"]);
e("zx","lou","film","导演与演员","2000上映","《苏州河》是娄烨与周迅的电影合作。",["LO","Z"]);
e("zx","gy","film","摄影合作","2000年代","高原曾为周迅拍摄照片。",["GS","A"]);
e("zx","huang","film","影视合作","2000年代","《人间四月天》《橘子红了》合作线索。",["A"],"原文线索");
e("dp","dw","family","堂兄弟","—","周迅的人物访谈提及窦鹏的堂哥是窦唯。",["ZX"]);
e("dp","wf","music","作曲与演唱","2013","窦鹏作曲、王菲演唱电影主题曲《致青春》。",["DC","DP"]);
e("dp","zc","music","键盘合作","1994","原文记述窦鹏作为张楚键盘手参加红磡演出。",["A"],"原文线索");
e("dp","lou","film","电影音乐合作","2000上映","窦鹏为娄烨《苏州河》创作片尾曲《恍惚的眼前》。",["DP","LO"]);
e("dw","wf","love","曾为夫妻","1996—1999","公开婚姻经历，1996年结婚、1999年离婚。",["FM","F"]);
e("dw","wf","music","唱片合作","1996","共同参与王菲专辑《浮躁》的创作录制。",["YI","YF"]);
e("dw","gy","love","曾为夫妻","2000年代","公开报道记载二人曾有婚姻关系。",["GS","A"]);
e("dw","gy","music","唱片封面摄影","1990年代","高原拍摄了《艳阳天》《山河水》等唱片封面。",["GP","GS"]);
e("dw","jx","love","曾交往","1990年代初","姜昕在采访中回顾与窦唯的旧日关系。",["XI"]);
e("dw","yd","music","共同创作","1990年代","《艳阳天》《山河水》等音乐项目的合作。",["YA","YB","YI"]);
e("dw","dy","family","兄妹","—","公开报道记述窦颖为窦唯妹妹。",["YD"]);
e("dw","ps","music","唱片乐手","1999","窦唯参与朴树《我去2000年》的录音。",["PD","PI"]);
e("dw","black","event","曾任主唱","1980年代末—1991","黑豹时期担任主唱与词曲创作。",["DF","RC"]);
e("dw","dream","event","组建乐队","1991","离开黑豹后组建做梦乐队。",["DF"]);
e("wf","ly","love","曾为夫妻","2005—2013","公开婚姻经历。",["F"]);
e("wf","yd","music","长期制作合作","1993起","《浮躁》《唱游》《寓言》《将爱》等多张唱片合作。",["YF","YB"]);
e("wf","dy","music","演出和声","1999","原文记述窦颖为王菲武道馆演出担任和声。",["A","YD"],"原文线索");
e("wf","bud","event","主唱","1999","王菲日本武道馆演唱会（原文第11节）。",["A"]);
e("dw","bud","event","演出乐手","1999","原文记述现场鼓手为窦唯。",["A"],"原文线索");
e("yd","bud","event","演出乐手","1999","原文记述现场吉他为张亚东。",["A"],"原文线索");
e("dy","bud","event","演出和声","1999","原文记述现场和声为窦颖。",["A"],"原文线索");
e("yd","dy","music","常有同场创作","1990年代","报道记述两人有共同演出经历。",["YD","A"]);
e("yd","dy","love","曾交往（媒体报道）","1990年代","媒体描述二人曾交往；婚姻说法不一致，未标注为婚姻。",["YD"],"媒体报道");
e("yd","ps","music","专辑制作","1999、2003","制作《我去2000年》《生如夏花》。",["YI","PD"]);
e("yd","qy","love","曾有公开恋情","2006报道","瞿颖经纪人于2006年证实恋情；不推定当前状态。",["YQ"]);
e("yd","gyy","film","电影配乐","2002","参与《开往春天的地铁》配乐。",["YA"]);
e("yy","gyy","film","电影出演","2002","高圆圆出演该片。",["GY"]);
e("yd","xw","music","专辑制作","1997","参与许巍《在别处》制作。",["YB","YF"]);
e("yd","zy","film","电影配乐","2001","为张杨执导的《昨天》配乐。",["YA","JT"]);
e("ps","gx","music","麦田音乐合作 / 签约","1996起","朴树签约麦田，高晓松参与早期创作发行网络。",["P","GX","PI"]);
e("ps","gx","film","导演与演员","2002上映","高晓松执导《那时花开》，朴树出演。",["GX","P"]);
e("gx","zx","film","导演与演员","2002上映","周迅出演高晓松的《那时花开》。",["GX","A"]);
e("ps","sk","music","唱片发行","1996起","宋柯参与推出朴树，麦田音乐支持其唱片制作。",["SK","P"]);
e("ps","wxm","love","公开婚姻","2005","2005年举行婚礼；仅陈述该公开事实。",["WM","W"]);
e("gy","ps","music","人物摄影","1998","原文记述高原曾为朴树拍摄照片。",["A"],"原文线索");
e("gy","zc","music","影像记录","1990年代","高原记录张楚等音乐人的演出生活，后采访收入《返场》。",["G","GR"]);
e("gy","hy","music","影像记录","1994","高原拍摄红磡演出及何勇等音乐人。",["GR","G"]);
e("gy","ll","music","摄影 / MV出镜","1990年代","高原参与老狼《恋恋风尘》MV并记录其影像。",["GP","G"]);
e("gy","zheng","music","影像与口述","1990年代及后","《返场》包含郑钧口述与高原的照片。",["G","GP"]);
e("gy","sn","family","表姐弟（原文）","—","原文将二人描述为表亲，待独立来源核对。",["A"],"原文线索");
e("gy","hong","event","现场摄影","1994","专访记录她受邀拍摄红磡演出。",["GR"]);
e("gy","zju","friend","音乐圈相识","1990年代","原文描述高原在乐手圈活动中结识张炬。",["A"],"原文线索");
e("gy","jx","friend","曾为密友","1990年代","姜昕在公开采访中称两人本就是好友。",["XI"]);
e("jx","zg","love","婚姻","2000年代","有关张永光的公开报道确认姜昕为其妻子。",["YG","XI"]);
e("jx","gift","event","参与录制","2005","参加《礼物》纪念张炬的唱片项目。",["ML"]);
e("zg","cj","music","乐队与演出合作","1980—90年代","张永光与崔健开展长期音乐及现场合作。",["YG","YGP"]);
e("cj","hong","event","同代摇滚历史","1986—1994","崔健的《一无所有》开启摇滚历史线；此边表示历史背景，并非红磡演出参与者。",["RC","H3"]);
e("dw","hong","event","演出者","1994","以魔岩三杰身份参加香港演唱会。",["R3","DF"]);
e("zc","hong","event","演出者","1994","以魔岩三杰身份参加香港演唱会。",["R3","HX"]);
e("hy","hong","event","演出者","1994","以魔岩三杰身份参加香港演唱会。",["R3","HX"]);
e("tang","hong","event","演出乐队","1994","唐朝乐队与魔岩三杰同台。",["H3","R3"]);
e("ding","tang","event","组建 / 主唱","1988起","唐朝早期核心成员，主唱和节奏吉他。",["DING","RC"]);
e("ding","black","event","早期主唱","1987—1988","黑豹早期成员后转向唐朝。",["RC","DING"]);
e("zju","tang","event","创始贝斯手","1988—1995","与丁武等组建唐朝乐队。",["ZJ","DING"]);
e("ls","black","event","曾任键盘 / 主唱","1990年代","曾为黑豹键盘手、其后担任主唱。",["YM","ST"]);
e("ls","yh","love","公开夫妻","—","咏梅本人在公开访谈谈及栾树，电影获奖时栾树到场。",["YM"]);
e("yh","black","music","MV出镜","1990年代","在黑豹《Don't Break My Heart》MV出镜。",["YM"]);
e("zju","gift","event","纪念对象","2005","唱片为张炬创作。",["ML","ST"]);
e("ls","gift","music","发起 / 谱曲","2005","栾树发起并制作纪念项目。",["ST","ML"]);
e("ding","gift","event","参与录制","2005","丁武及唐朝乐队参与。",["ML","ST"]);
e("zc","gift","event","参与录制","2005","张楚参加纪念唱片。",["ML"]);
e("xw","gift","event","参与录制","2005","许巍参加纪念唱片。",["ML","ST"]);
e("gq","gift","event","参与录制","2005","高旗参加纪念唱片。",["ML","ST"]);
e("zheng","zhu","music","《赤裸裸》编曲","1994","唱片及MV资料标注朱洪茂参与编曲。",["ZH","A"]);
e("zheng","lux","film","MV导演","1994","《赤裸裸》MV导演为路学长。",["ZH"]);
e("zhu","lux","film","电影合作","1990年代","朱洪茂出演路学长《长大成人》的线索。",["A","LU"],"原文线索");
e("zhu","zy","film","出演电影","2001","朱洪茂参与张杨电影《昨天》。",["JT"]);
e("jh","zy","film","主演 / 导演合作","1992、2001","戏剧及电影《昨天》创作交集。",["JI","JT"]);
e("jh","lou","film","电影合作","1990年代、2000","出演娄烨《周末情人》《苏州河》。",["J","LO","A"]);
e("jh","wuy","friend","中戏同学（原文）","1980年代","原文记述二人为中戏同学。",["A"],"原文线索");
e("qh","qx","film","—","—","—",["A"],"原文线索");
EDGES.pop();
e("sn","qx","love","曾为夫妻","2012—2019","2012年举行婚礼，2019年齐溪公开宣布离婚。",["SQ"]);
e("qx","lou","film","电影合作","2012","齐溪出演娄烨执导《浮城谜事》。",["LO","QI"]);
e("qx","yh","film","共同出演","2019","共同参演电影《地久天长》。",["QI","YM"]);
e("ly","tang","event","演出主办 / 邀请","1993","李亚鹏在乌鲁木齐组织摇滚音乐会，邀请唐朝演出。",["LR"]);
e("ly","eyes","event","演出邀请","1993","邀请女子眼镜蛇乐队。",["LR"]);
e("ly","wu","event","演出邀请","1993","邀请王勇参加乌鲁木齐演出。",["LR"]);
e("ly","wang","friend","中戏同学","1990年代","原文描述两人为中央戏剧学院同班同学。",["A","WX"],"原文线索");
e("wang","cb","film","电影合作","2014","王学兵出演陈建斌执导的《一个勺子》。",["CWB"]);
e("ly","cb","friend","中戏同学","1990年代","原文称三人同在新疆定向班。",["A"],"原文线索");
e("ly","xu","film","电视剧合作","1998","共同出演《将爱情进行到底》。",["L","A"]);
e("ly","qy","love","曾交往（媒体回顾）","约1998—2001","原文记载二人曾公开恋爱；不推断分手过程。",["A","AR"],"原文线索");
e("qy","hb","film","共同出演","1999","合作电视剧《真情告白》。",["Q","A"]);
e("hb","hd","family","兄弟（原文）","—","原文指出胡东为胡兵哥哥。",["A"],"原文线索");
e("zx","hd","friend","杭州演出时期旧识","1990年代初","原文记述早期相识。",["A"],"原文线索");
e("gx","ll","music","校园民谣创作伙伴","1990年代","共同参与校园民谣创作与青铜器乐队。",["GX","LL"]);
e("ll","sk","music","唱片发行","1990年代","麦田音乐曾推出老狼。",["SK"]);
e("gx","sk","music","麦田音乐","1996起","麦田音乐共同创立及唱片项目网络。",["GX","SK"]);
e("huang","gx","friend","电影选角介绍（原文）","1999","原文记述黄磊向高晓松推荐周迅。",["A"],"原文线索");
e("zhang","hong","event","音乐产业 / 推广","1990年代","魔岩文化推广大陆摇滚，红磡成为历史节点。",["H3","G"]);
e("zhang","dw","music","唱片推广关系","1990年代","魔岩推出窦唯唱片与演出。",["R3","G"]);
e("zhang","zc","music","唱片推广关系","1990年代","魔岩推出张楚唱片与演出。",["R3","G"]);
e("zhang","hy","music","唱片推广关系","1990年代","魔岩推出何勇唱片与演出。",["R3","G"]);
e("xu","yd","film","电影客串（原文）","2003","原文记述张亚东客串《我和爸爸》；未将绯闻设为恋情。",["A"],"原文线索");
const STORIES=[
{year:"1986",title:"《一无所有》唱响",desc:"崔健在百名歌星演唱会上演唱《一无所有》，成为理解后续摇滚故事的背景。",ids:["cj"],src:["RC","CZ"]},
{year:"1991",title:"周迅初入电影；窦唯组建做梦",desc:"《古墓荒斋》上映；同年窦唯离开黑豹并组建做梦乐队，两条不同的艺术轨迹开始延展。",ids:["zx","xie","dw","black","dream"],src:["XT","DF"]},
{year:"1993—1994",title:"杭州至北京：周迅与窦鹏",desc:"两人在杭州演出期间相识，周迅随后赴北京。李亚鹏于1993年在乌鲁木齐举办摇滚音乐会。",ids:["zx","dp","ly","tang","eyes","wu"],src:["ZX","LR"]},
{year:"1994",title:"红磡之夜与魔岩三杰",desc:"窦唯、张楚、何勇及唐朝同台，高原留下照片；原文还提到窦鹏参与张楚的键盘演奏。",ids:["hong","dw","zc","hy","gy","tang","dp"],src:["R3","GR","H3","A"]},
{year:"1994",title:"《赤裸裸》的制作网络",desc:"郑钧的首张专辑涉及朱洪茂编曲，路学长参与相关MV，音乐与电影创作出现连接。",ids:["zheng","zhu","lux"],src:["ZH","A"]},
{year:"1995—1996",title:"《艳阳天》与《浮躁》",desc:"张亚东参与窦唯、王菲的作品制作。王菲与窦唯于1996年结婚。",ids:["dw","wf","yd","dy","gy"],src:["YI","YF","FM"]},
{year:"1998—2000",title:"《苏州河》与电影配乐",desc:"周迅与贾宏声联合出演娄烨电影，窦鹏为其创作片尾曲。",ids:["zx","jh","dp","lou"],src:["J","DP","LO"]},
{year:"1999",title:"《我去2000年》",desc:"朴树在麦田音乐发行首张唱片，张亚东担纲制作，窦唯参与录音。",ids:["ps","yd","dw","gx","sk"],src:["PD","P","PI"]},
{year:"1999",title:"王菲武道馆演出",desc:"原文记录窦唯、张亚东、窦颖同台的音乐分工，也记述王菲与窦唯在当年结束婚姻。",ids:["wf","dw","yd","dy","bud"],src:["A","FM","YD"]},
{year:"1999—2002",title:"《那时花开》与银幕上的青春",desc:"高晓松执导周迅、朴树出演的电影，两人的关系在媒体报道中与电影拍摄时期联系。",ids:["zx","ps","gx","huang"],src:["P","BX","A"]},
{year:"2001",title:"《昨天》：电影与摇滚",desc:"张杨的电影连接贾宏声、朱洪茂与配乐音乐人张亚东。",ids:["jh","zy","zhu","yd"],src:["JT","YA","JI"]},
{year:"2003",title:"《生如夏花》与《射雕英雄传》",desc:"朴树、张亚东继续唱片合作；周迅、李亚鹏的武侠剧合作播出。",ids:["ps","yd","zx","ly"],src:["P","YI","L","A"]},
{year:"2005",title:"《礼物》纪念张炬",desc:"栾树参与发起纪念唱片，多位音乐人再次聚集合作。",ids:["gift","zju","ls","ding","zc","jx","xw","gq"],src:["ML","ST"]},
{year:"2005—2006",title:"婚姻与媒体公开关系",desc:"王菲与李亚鹏结婚、朴树与吴晓敏举行婚礼；2006年瞿颖方面确认与张亚东的恋情。",ids:["wf","ly","ps","wxm","qy","yd"],src:["F","WM","YQ"]},
{year:"2012—2019",title:"《浮城谜事》到《地久天长》",desc:"齐溪与娄烨、咏梅分别有电影合作；齐溪与宋宁峰2012年举办婚礼，2019年公开离婚。",ids:["qx","lou","yh","sn"],src:["QI","LO","SQ"]},
{year:"2013",title:"《致青春》再次连接音乐人",desc:"窦鹏作曲、王菲演唱电影主题曲《致青春》。",ids:["dp","wf"],src:["DC"]},
{year:"2020—2025",title:"《返场》：高原镜头下的回忆",desc:"高原以影像、访谈和文字整理1990年代音乐现场，见证那个时代的艺术网络。",ids:["gy","ll","zc","zheng","gq"],src:["G","GP"]}
];
Object.assign(SOURCES,{
FR:["中新网｜王菲与谢霆锋复合获经纪人确认","https://www.chinanews.com/yl/2014/09-23/6622199.shtml","媒体报道"],
RE:["新浪娱乐｜王菲与周迅关系专题","https://ent.sina.com.cn/music/zy/2018-10-06/doc-ifxeuwws1333497.shtml","媒体报道"],
YR:["新浪娱乐｜高圆圆采访","https://ent.sina.com.cn/m/c/2006-08-18/08551205572.html","当事人采访"],
EY:["新浪｜《在这个世界相遇》发布会","https://ent.sina.com.cn/y/ygangtai/2016-06-15/doc-ifxszmaa2047108.shtml","作品报道"],
ZS:["新浪｜周深《蓝色降落伞》","https://ent.sina.cn/music/yneidi/2017-10-27/detail-ifynhhay6226258.d.html","作品报道"],
LT:["百度百科｜李彤","https://bkso.baidu.com/item/%E6%9D%8E%E5%BD%A4/40431","人物资料"],
OG:["新浪｜红磡现场回顾","https://news.sina.cn/2021-10-14/detail-iktzqtyu1459664.d.html","演出报道"],
OG2:["高晓松公开发文｜邓讴歌作何勇吉他手","https://sina.cn/news/detail/5341660779121506.html","当事人公开消息"]
});
NODES.find(p=>p.id==="gyy").name="开往春天的地铁";
NODES.find(p=>p.id==="gyy").role="电影作品";
NODES.find(p=>p.id==="gyy").bio="2002年电影，演员高圆圆与配乐音乐人张亚东的影视工作交集。";
p("xf","谢霆锋","pop","","歌手 / 演员","华语歌手、创作人及演员。原文提及其与王菲的公开感情关系。",["因为爱所以爱","活着VIVA","怒火·重案"],["FR","A"],845,45);
p("ey","陈奕迅","pop","","歌手","华语歌手，2016年演唱由窦鹏作曲的电影《大鱼海棠》主题曲。",["在这个世界相遇"],["EY"],380,565);
p("zs","周深","pop","","歌手","2017年发行高晓松作曲的《蓝色降落伞》，创作灵感部分源自电影《孔雀》。",["蓝色降落伞","大鱼"],["ZS","A"],1225,880);
p("lt","李彤","rock","1964-11-28","黑豹吉他手 / 作曲","黑豹乐队创始成员之一，担任主音吉他；参与乐队代表性作品创作。",["无地自容","别去糟蹋"],["LT","RC"],500,70);
p("og","邓讴歌","rock","","吉他手 / 音乐人","何勇的现场吉他手，亲历1994年红磡演出，亦参与高原《返场》口述。",["红磡1994（现场）"],["OG2","OG","G"],60,590);
p("liliang","李延亮","rock","","吉他手","参与朴树唱片与超载乐队音乐项目，也参与纪念张炬唱片。",["我去2000年（乐手）","礼物（乐手）"],["PD","ML","GQ"],1090,80);
e("wf","xf","love","公开恋情","2014复合","中新网报道双方经纪人确认复合；不推定其后任何私生活。",["FR"]);
e("wf","ls","love","曾交往（媒体报道）","约1990","新浪娱乐专题回顾二人早期交往；不推断此后感情纠纷。",["RE"],"媒体报道");
e("yd","yy","love","曾交往（媒体报道）","2000年代初","2006年新浪采访把张亚东称作高圆圆的前男友，高圆圆拒绝讨论私人细节。",["YR"],"媒体报道");
e("wf","zx","event","节目同台","2018","两人在《幻乐之城》节目同框。",["RE"]);
e("dp","ey","music","作曲与演唱","2016","窦鹏作曲、陈奕迅演唱《在这个世界相遇》。",["EY"]);
e("gx","zs","music","作曲与演唱","2017","高晓松为周深《蓝色降落伞》作曲。",["ZS"]);
e("lt","black","event","创始吉他手","1987起","李彤参与组建黑豹并担任主音吉他。",["LT"]);
e("lt","dw","music","黑豹合作","1980年代末—1991","李彤与窦唯在黑豹音乐项目共同工作。",["LT","DF"]);
e("og","hy","music","现场吉他手","1994","邓讴歌担任何勇吉他手。",["OG2"]);
e("og","hong","event","现场乐手","1994","参与何勇红磡演出。",["OG2","OG"]);
e("gy","og","music","影像与口述","1994及后","高原记录邓讴歌并将其口述收入《返场》。",["G","OG"]);
e("liliang","ps","music","专辑乐手","1999","李延亮参与《我去2000年》录音。",["PD"]);
e("liliang","gq","music","乐队合作","2000年代","超载乐队阵容中担任吉他。",["GQ"]);
e("liliang","gift","event","参与录制","2005","参与纪念张炬的音乐作品。",["ML"]);
STORIES.push({year:"2016—2017",title:"从电影配乐延伸到新世代",desc:"窦鹏为陈奕迅献唱的《在这个世界相遇》作曲，高晓松为周深的《蓝色降落伞》作曲。",ids:["dp","ey","gx","zs"],src:["EY","ZS"]});
Object.assign(SOURCES,{
DPP:["百度百科｜窦鹏","https://bkso.baidu.com/item/%E7%AA%A6%E9%B9%8F/6795","人物资料"],
GPP:["百度百科｜高原","https://bkso.baidu.com/item/%E9%AB%98%E5%8E%9F/7044873","人物资料"],
DYP:["猫眼电影｜窦颖","https://i.maoyan.com/asgard/celebrity/2823954","人物资料"],
LSP:["百度百科｜栾树","https://wapbaike.baidu.com/item/%E6%A0%BE%E6%A0%91/1737450","人物资料"],
ZQP:["杭州电子科技大学｜郑钧校友资料","https://zhaosheng.hdu.edu.cn/art.php?aid=843","高校资料"],
YMP:["1905电影网｜咏梅","https://m.1905.com/m/star/info/2995136/","人物资料"],
CBP:["1905电影网｜陈建斌","https://www.1905.com/mdb/star/487/","人物资料"],
HLP:["1905电影网｜黄磊","https://www.1905.com/mdb/star/651/","人物资料"],
XLP:["1905电影网｜徐静蕾","https://m.1905.com/m/star/435","人物资料"],
XFP:["1905电影网｜谢霆锋","https://m.1905.com/m/star/info/258/","人物资料"],
WYP:["1905电影网｜伍宇娟","https://www.1905.com/mdb/star/1760/","人物资料"],
HBP:["维基百科｜胡兵","https://zh.wikipedia.org/wiki/%E8%83%A1%E5%85%B5","百科资料"]
});
for(const [id,dob,src] of [
["gy","1969-10-14","GPP"],["zheng","1967-11-06","ZQP"],["yh","1970-02-14","YMP"],["cb","1970-06-27","CBP"],["huang","1971-12-06","HLP"],["xu","1974-04-16","XLP"],["xf","1980-08-29","XFP"],["wuy","1965-10-03","WYP"],["hb","1971-02-14","HBP"]
]){const n=NODES.find(n=>n.id===id);n.dob=dob;n.src.push(src)}
NODES.find(n=>n.id==="dp").src.push("DPP");
NODES.find(n=>n.id==="dp").birthday="08-21（年份未核实）";
NODES.find(n=>n.id==="dy").src.push("DYP");
NODES.find(n=>n.id==="dy").works.push("王菲2010巡演（和声）");
NODES.find(n=>n.id==="ls").src.push("LSP");
e("dp","dy","family","堂兄妹","—","猫眼人物资料记述窦颖是窦鹏的堂妹。",["DYP"]);
e("dp","zc","music","唱片键盘乐手","1994","人物资料记述窦鹏参与张楚的专辑录制。",["DPP"]);
e("xu","gyy","film","电影出演","2002","徐静蕾出演电影《开往春天的地铁》。",["XLP"]);
e("wf","dy","music","巡演和声","2010","窦颖在2010年王菲巡演中担任和声。",["DYP"]);

/* 第二版：代际档案扩展，引用均为公开作品和报道。 */
Object.assign(SOURCES,{
  DTBIO:["猫眼｜窦靖童艺人资料","https://piaofang.maoyan.com/i/celebrity/2803102/intro","人物资料"],
  DTINT:["新浪娱乐｜窦靖童首张专辑访谈","https://ent.sina.com.cn/y/yneidi/2016-04-25/doc-ifxrpvcy4443785.shtml","当事人访谈"],
  DTFAM:["人民网转载广州日报｜祖孙三代首合作","https://edu.people.com.cn/n/2014/1025/c1053-25906333.html","媒体报道"],
  DTMOM:["南方+｜王菲、窦靖童合唱OST","https://static.nfnews.com/content/202507/11/c11497562.html?enterColumnId=14","作品报道"],
  DTCOVER:["QQ音乐｜窦靖童翻唱父亲的代表作","https://finance.sina.com.cn/wm/2026-05-26/doc-inhzfwqh8895792.shtml","节目报道"],
  DTFILM:["中新网｜《第十一回》首映礼","https://www.chinanews.com/yl/2021/03-29/9442642.shtml","作品报道"],
  DTFILM2:["凤凰网｜窦靖童谈《第十一回》试戏经过","https://i.ifeng.com/c/8507qf4rAxX","当事人访谈"],
  DJYBIO:["百度百科｜窦佳嫄","https://bkso.baidu.com/item/%E7%AA%A6%E4%BD%B3%E5%AB%84/22238766?fromModule=lemma_inlink","人物资料"],
  DJYTIM:["南方都市报｜窦佳嫄的首支作品《幻》","https://ent.sina.com.cn/zz/2017-12-05/doc-ifyphkhm0587922.shtml","作品报道"],
  TIMREC:["豆瓣音乐｜Timers《Wrong Time》","https://music.douban.com/subject/27602770/","唱片资料"],
  LYBIO:["新浪娱乐｜李嫣公开资料与家庭关系","https://ent.sina.com.cn/s/2013-09-13/22064008551.shtml","人物资料"],
  QYAS:["1905电影网｜《七月与安生》影片资料","https://m.1905.com/m/film/info/2233017.shtml","电影资料"],
  QYASM:["北京晨报/央广网｜窦靖童为《七月与安生》创作主题曲","https://ent.cnr.cn/gd/20160901/t20160901_523104130.shtml","作品报道"],
  MSCBIO:["1905电影网｜马思纯","https://m.1905.com/m/star/info/2941711/","人物资料"],
  ZDYBIO:["1905电影网｜周冬雨","https://m.1905.com/m/star/info/391290/","人物资料"],
  WCJBIO:["1905电影网｜王传君","https://m.1905.com/m/star/info/2992778/","人物资料"],
  WAABIO:["猫眼｜魏如萱","https://piaofang.maoyan.com/i/celebrity/365618/intro","人物资料"],
  DTSTREET:["街声｜窦靖童《空中飞人》创作访谈","https://dashi.streetvoice.cn/article/20250108/001/","当事人访谈"],
  XHZBIO:["百度百科｜夏侯哲音乐制作资料","https://bkso.baidu.com/item/%E5%A4%8F%E4%BE%AF%E5%93%B2/15462257?fromModule=lemma_inlink","人物资料"]
});
GROUPS.young={name:"后辈 / 新世代",color:"#A8C3A4"};
p("djt","窦靖童","young","1997-01-03","唱作人 / 演员 · Leah Dou","窦唯与王菲之女，以独立创作起步。2016年发行英文专辑《Stone Café》，2023年推出普通话专辑《春游》，又在电影《第十一回》中出演。她的作品将两代音乐人及新一代影视创作者连接起来。",["Stone Café","Kids Only","春游","空中飞人","你也在这里","第十一回"],["DTBIO","DTINT","DTFAM","DTMOM","DTSTREET"],1200,365,{core:true});
p("djy","窦佳嫄","young","2002-08-18","创作歌手 · 小院儿","窦唯与高原之女，窦靖童同父异母的妹妹。2017年参与Timers乐队EP《Wrong Time》的人声录制，之后继续创作、演唱，并参加《明日创作计划》。",["幻","Treasure","门","白夜","小愿望"],["DJYBIO","DJYTIM","TIMREC"],1150,70,{core:true});
p("liyan","李嫣","young","2006-05-27","王菲、李亚鹏之女","与窦靖童是同母异父的姐妹。公开资料记载她曾举办个人绘画展；此节点仅用于呈现已经公开的家庭关系与艺术活动，不将她归为职业摇滚音乐人。",["秋天里的童画（画展）"],["LYBIO"],1070,780,{core:true});
p("msc","马思纯","young","1988-03-14","演员","在《七月与安生》中饰演七月。影片由窦靖童创作并演唱主题曲，体现影视与新生代独立音乐的跨界合作。",["七月与安生","左耳","断·桥"],["MSCBIO","QYASM"],1430,650);
p("zdy","周冬雨","young","1992-01-31","演员","以《山楂树之恋》进入影坛，在《七月与安生》中饰演安生，与马思纯共同出演电影。",["山楂树之恋","七月与安生","少年的你"],["ZDYBIO","QYASM"],1575,470);
p("wcj","王传君","young","1985-10-18","演员 / 歌手","影视演员，与窦靖童共同主演剧集《她的生存之道》，亦出演娄烨导演的《兰心大剧院》。",["我不是药神","兰心大剧院","她的生存之道"],["WCJBIO","DTMOM"],1375,835);
p("waa","魏如萱","young","1982-10-10","独立流行歌手 / 电台DJ","自然卷乐团前主唱，后开展个人音乐创作。2024年参与窦靖童专辑《空中飞人》，共同演唱《可怜的东西》。",["甜蜜生活","你啊你啊","藏着并不等于遗忘","可怜的东西"],["WAABIO","DTSTREET"],1550,270);
p("xhz","夏侯哲","prod","","独立音乐制作人 / Timers成员","独立音乐制作人，参与组建Timers，并与窦佳嫄等音乐人共同完成2017年EP《Wrong Time》。公开资料未核实出生日期。",["Wrong Time","少年游","废柴兄弟（配乐）"],["XHZBIO","TIMREC","DJYTIM"],1490,80);
p("timers","Timers","event","","制作人乐队","由孙凌生、夏侯哲、周骏组成的音乐项目，与窦佳嫄合作推出《幻》。",["Wrong Time","幻"],["TIMREC","DJYTIM"],1320,105);
p("qiyue","七月与安生","event","","2016年电影","周冬雨、马思纯主演，窦靖童创作并演唱主题歌。",["(It's not a crime) It's just what we do"],["QYAS","QYASM"],1425,460);
e("djt","dw","family","父女","1997—","窦靖童是窦唯的女儿。两人也曾共同参与唱片制作。",["DTINT","DTFAM"]);
e("djt","wf","family","母女","1997—","窦靖童是王菲的女儿。",["DTINT"]);
e("djy","dw","family","父女","2002—","窦佳嫄是窦唯与高原的女儿。",["DJYTIM","DJYBIO"]);
e("djy","gy","family","母女","2002—","高原与窦佳嫄的亲缘关系见公开报道。",["DJYTIM"]);
e("djt","djy","family","同父异母姐妹","2002—","窦靖童和窦佳嫄是同父异母的姐妹；2017年姐姐转发妹妹的出道作品。",["DJYTIM"]);
e("djt","liyan","family","同母异父姐妹","2006—","两人同为王菲的女儿。",["LYBIO"]);
e("liyan","wf","family","母女","2006—","李嫣是王菲与李亚鹏的女儿。",["LYBIO"]);
e("liyan","ly","family","父女","2006—","李嫣是李亚鹏与王菲的女儿。",["LYBIO"]);
e("dy","djt","family","姑侄","—","窦颖是窦唯的妹妹、窦靖童的姑姑。",["DYP","DTSTREET"]);
e("dy","djy","family","姑侄","—","窦颖是窦唯的妹妹，窦佳嫄是窦唯之女。",["DYP","DJYTIM"]);
e("djt","dw","music","《潸何吊》录音","2014","窦靖童参与人声，窦唯参与器乐，祖父窦绍儒也参与演奏。",["DTFAM"]);
e("djt","dw","music","翻唱父亲作品","2026","窦靖童在《歌手2026》演唱《Don't Break My Heart》并融入自己创作的《同一片天空下》。",["DTCOVER"]);
e("djt","wf","music","合唱《你也在这里》","2025","窦靖童参与作词作曲和制作，王菲与她共同演唱剧集《她的生存之道》的主题曲。",["DTMOM"]);
e("djt","zx","film","《第十一回》饰演母女","2019—2021","陈建斌导演的影片中两人合作；窦靖童在公映礼谈到周迅向导演提议邀请她试戏。",["DTFILM2","DTFILM"]);
e("djt","cb","film","导演与演员","2019—2021","陈建斌自导自演《第十一回》，窦靖童饰演多多。",["DTFILM"]);
e("djy","timers","music","人声合作《幻》","2017","窦佳嫄在Timers EP中参与歌曲《幻》的人声录制。",["DJYTIM","TIMREC"]);
e("xhz","timers","event","乐队成员","2017","夏侯哲与孙凌生、周骏构成Timers制作人乐队。",["TIMREC","XHZBIO"]);
e("djy","xhz","music","《Wrong Time》共同制作项目","2017","两人同属此EP的公开制作与演唱网络。",["TIMREC","DJYTIM"]);
e("djt","qiyue","music","创作电影主题歌","2016","窦靖童为电影创作并演唱主题曲。",["QYASM","QYAS"]);
e("msc","qiyue","film","主演七月","2016","马思纯是《七月与安生》主演之一。",["QYASM","MSCBIO"]);
e("zdy","qiyue","film","主演安生","2016","周冬雨是《七月与安生》主演之一。",["QYASM","ZDYBIO"]);
e("msc","zdy","film","共同主演","2016","两人合作演出《七月与安生》。",["QYASM","QYAS"]);
e("djt","msc","music","电影主题歌与主演","2016","窦靖童为马思纯主演的《七月与安生》创作主题曲；并非私人关系。",["QYASM"]);
e("djt","zdy","music","电影主题歌与主演","2016","窦靖童为周冬雨主演的《七月与安生》创作主题曲；并非私人关系。",["QYASM"]);
e("djt","wcj","film","剧集合作","2025","两人共同主演《她的生存之道》。",["DTMOM"]);
e("wcj","lou","film","《兰心大剧院》","2019","王传君出演娄烨执导的《兰心大剧院》。",["WCJBIO"]);
e("djt","waa","music","对唱《可怜的东西》","2024","魏如萱与窦靖童在《空中飞人》专辑中共同演唱歌曲。",["DTSTREET"]);
STORIES.push(
 {year:"2014",title:"三代人同录《潸何吊》",desc:"窦靖童和父亲窦唯、祖父窦绍儒参与唱片录音，将两代摇滚史延伸到更广的家族音乐脉络。",ids:["djt","dw"],src:["DTFAM"]},
 {year:"2016",title:"从《Stone Café》走进银幕",desc:"窦靖童发表首张英文创作专辑并为马思纯、周冬雨主演的《七月与安生》创作主题歌。",ids:["djt","qiyue","msc","zdy"],src:["DTBIO","QYASM"]},
 {year:"2017",title:"窦佳嫄的第一首《幻》",desc:"窦佳嫄与Timers合作录制《幻》，姐姐窦靖童为新作宣传。",ids:["djy","djt","timers","xhz"],src:["DJYTIM","TIMREC"]},
 {year:"2019—2021",title:"《第十一回》，周迅与窦靖童同台",desc:"在陈建斌的影片里，周迅与窦靖童饰演母女；窦靖童由此进入电影表演领域。",ids:["djt","zx","cb"],src:["DTFILM","DTFILM2"]},
 {year:"2024",title:"《空中飞人》与当代独立音乐",desc:"窦靖童发行第五张专辑，并与魏如萱合作《可怜的东西》。",ids:["djt","waa"],src:["DTSTREET","DTBIO"]},
 {year:"2025",title:"王菲与女儿合唱《你也在这里》",desc:"窦靖童与王菲合作剧集主题曲，其主演剧集与王传君发生跨界连接。",ids:["djt","wf","wcj"],src:["DTMOM"]},
 {year:"2026",title:"新一代重唱老一代摇滚",desc:"窦靖童在节目中翻唱父亲作品《Don't Break My Heart》，与1990年代的黑豹音乐重新相连。",ids:["djt","dw","black"],src:["DTCOVER"]}
);
const PHOTOS={
  "周迅": {
    "url": "https://kimzolciakwedding.com/wp-content/uploads/2024/11/149da09e32.jpg",
    "page": "https://kimzolciakwedding.com/zhou-xun-the-ethereal-beauty-of-chinese-cinema/",
    "title": "Zhou Xun: Ethereal Elegance"
  },
  "王菲": {
    "url": "https://media.fstatic.com/NBE7q28QLwybNX_fN-p2m3JAnw8%3D/full-fit-in/290x478/media/artists/avatar/2017/11/faye-wong_a93381.jpg",
    "page": "https://filmow.com/faye-wong-a93381/",
    "title": "Faye Wong Portrait"
  },
  "贾宏声": {
    "url": "https://media.bjnews.com.cn/image/2020/07/05/4943765903985684205.jpg",
    "page": "https://m.bjnews.com.cn/detail/159390888115857.html",
    "title": "Portrait of Jia Hongsheng"
  },
  "张亚东": {
    "url": "https://is1-ssl.mzstatic.com/image/thumb/Features116/v4/1d/79/c1/1d79c127-2889-a0ea-fbb6-452b736be83d/mza_6362418365267660696.png/486x486bb.png",
    "page": "https://music.apple.com/hk/artist/%E5%BC%B5%E4%BA%9E%E6%9D%B1/202416030",
    "title": "Zhang Yadong Portrait"
  },
  "窦唯": {
    "url": "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/97/35/6e/97356e61-1ca9-e61e-c2b9-b306c9af4728/mzl.orafmhqs.jpg/2400x2400bb.jpg",
    "page": "https://www.shazam.com/artist/dou-wei/368659167",
    "title": "Dou Wei Profile Portrait"
  },
  "窦鹏": {
    "url": "https://p3-sdbk2-media.byteimg.com/tos-cn-i-xv4ileqgde/e83fa27b23494d20a8765aa6abb1b998~tplv-xv4ileqgde-resize-w%3A750.image",
    "page": "https://m.baike.com/wikiid/7349895525464779212",
    "title": "Dou Peng at the Piano"
  },
  "朴树": {
    "url": "https://bkimg.cdn.bcebos.com/pic/faf2b2119313b07eabf29d0a01d7912397dd8c61",
    "page": "https://wapbaike.baidu.com/tashuo/browse/content?id=6937242836c80f08a1384780",
    "title": "Portrait of a Smiling Man"
  },
  "宋宁峰": {
    "url": "https://image.tmdb.org/t/p/w500/nkp3NF3Skmw65K2DoB844WamOpm.jpg",
    "page": "https://www.themoviedb.org/person/4811252",
    "title": "Song Ningfeng Portrait"
  },
  "瞿颖": {
    "url": "https://pix2.tvzhe.com/thumb/star/0/695/405x540.jpg",
    "page": "https://www.tvmao.com/star/VyQ1",
    "title": "Qu Ying Portrait"
  },
  "姜昕": {
    "url": "https://imagepphcloud.thepaper.cn/pph/image/179/402/186.jpg",
    "page": "https://m.thepaper.cn/baijiahao_16693907",
    "title": "Jiang Xin in Studio"
  },
  "李亚鹏": {
    "url": "https://bkimg.cdn.bcebos.com/smart/7af40ad162d9f2d3572c32f343bc9d13632762d066d4-bkimg-process%2Cv_1%2Crw_1%2Crh_1%2Cpad_1%2Ccolor_ffffff?x-bce-process=image%2Fformat%2Cf_auto",
    "page": "https://wapbaike.baidu.com/item/%E6%9D%8E%E4%BA%9A%E9%B9%8F/335118",
    "title": "Portrait of Li Yapeng"
  },
  "高原": {
    "url": "https://imagepphcloud.thepaper.cn/pph/image/95/80/471.jpg",
    "page": "https://www.thepaper.cn/newsDetail_forward_9685725",
    "title": "Portrait of Gao Yuan"
  },
  "高圆圆": {
    "url": "https://q4.itc.cn/images01/20240104/11627ecc464b4fd3b0b2ded649f348f6.jpeg",
    "page": "https://www.sohu.com/a/749482473_121407863",
    "title": "Portrait of Gao Yuanyuan"
  },
  "咏梅": {
    "url": "https://p1.ifengimg.com/2019_24/A07D1813DAB63D0C8ABFE3332DCD7E887BE8C6DF_w600_h780.jpg",
    "page": "https://culture.ifeng.com/c/7nRu7lxDL6G",
    "title": "Yong Mei’s Journey from Supporting Roles to Silver Bear Winner"
  },
  "崔健": {
    "url": "https://singerimg.kugou.com/uploadpic/softhead/400/20150122/20150122171107472268.jpg",
    "page": "https://www.wenxuecity.com/blog/201808/38115/4773.html",
    "title": "Cui Jian in White Cap"
  },
  "齐溪": {
    "url": "https://www.iqilin.com/wp-content/uploads/2024/05/%E9%BD%8A%E6%BA%AA-Qi-Xi.webp",
    "page": "https://www.iqilin.com/en/name-item/qi-xi/",
    "title": "Qi Xi: Award-Winning Chinese Actress"
  },
  "吴晓敏": {
    "url": "https://i0.sinaimg.cn/ent/v/m/2010-05-05/U2389P28T3D2948854F326DT20100505162701.jpg",
    "page": "https://ent.sina.com.cn/v/m/2010-05-05/16272948854.shtml",
    "title": "Promotional Portrait of Wu Xiaomin"
  },
  "张楚": {
    "url": "https://p3-sdbk2-media.byteimg.com/tos-cn-i-xv4ileqgde/9a9bbcaa28814b918f0e26e8a1c49bae~tplv-xv4ileqgde-resize-w%3A750.image",
    "page": "https://m.baike.com/wikiid/5761371444509481623",
    "title": "Zhang Chu Portrait"
  },
  "张永光": {
    "url": "https://p3-sdbk2-media.byteimg.com/tos-cn-i-xv4ileqgde/507385a18455437bb861ff4ef89db9fd~tplv-xv4ileqgde-resize-w%3A750.image",
    "page": "https://m.baike.com/wikiid/1111723601924386864",
    "title": "张永光现场打鼓"
  },
  "何勇": {
    "url": "https://q1.itc.cn/q_70/images03/20260904/5a4ac91b179b412ba3f7022d121d2fca.png",
    "page": "https://www.sohu.com/a/1071859885_115635",
    "title": "He Yong’s Intense Stage Presence"
  },
  "郑钧": {
    "url": "https://bkimg.cdn.bcebos.com/smart/024f78f0f736afc379313e081856fcc4b74543a9b405-bkimg-process%2Cv_1%2Crw_1%2Crh_1%2Cpad_1%2Ccolor_ffffff?x-bce-process=image%2Fformat%2Cf_auto",
    "page": "https://wapbaike.baidu.com/item/%E9%83%91%E9%92%A7/245263",
    "title": "Portrait of Zheng Jun"
  },
  "丁武": {
    "url": "https://p7.itc.cn/images01/20211206/6c254cd6dfca43dd8ecc3af396971697.jpeg",
    "page": "https://www.sohu.com/a/505866748_622291",
    "title": "丁武新专辑视觉形象"
  },
  "朱洪茂": {
    "url": "https://p2.itc.cn/q_70/images03/20210809/951dfc319be14a38b22fd3ec4e106bd4.png",
    "page": "https://www.sohu.com/a/482366808_121119372",
    "title": "原文明确标注朱洪茂的资料图"
  },
  "张炬": {
    "url": "https://k.sinaimg.cn/n/translate/578/w830h548/20190304/N0ci-htwhfzr9302631.jpg/w700d1q75cms.jpg",
    "page": "https://k.sina.cn/article_1991318581_76b11c3501900hexn.html?from=ent&subch=oent",
    "title": "Tang Dynasty Bassist Zhang Ju"
  },
  "高晓松": {
    "url": "https://p1-tt.byteimg.com/origin/tos-cn-i-qvj2lq49k0/c7aed367204646ef88f30e4a3caa4aff.jpg",
    "page": "https://min.news/en/entertainment/42ed23dd93749190838ecf914418c6d9.html",
    "title": "Portrait of Gao Xiaosong"
  },
  "黄觉": {
    "url": "https://pic6.iqiyipic.com/image/20250912/c8/49/p_214552705_m_601_m1_1080_608.jpg",
    "page": "https://www.iq.com/actor-info/huang-jue-214552705?lang=en_us",
    "title": "Portrait of Huang Jue"
  },
  "陈建斌": {
    "url": "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61ee820aa475634970a314eece2?x-bce-process=image%2Fresize%2Cm_lfit%2Cw_525%2Ch_700%2Climit_0%2Fquality%2CQ_90",
    "page": "https://wapbaike.baidu.com/tashuolist/%E9%99%88%E5%BB%BA%E6%96%8C/11640",
    "title": "Chen Jianbin Portrait"
  },
  "老狼": {
    "url": "https://lineimg.omusic.com.tw/img/artist/69381.jpg?v=20260224163957",
    "page": "https://music-tw.line.me/artist/69381",
    "title": "Lao Lang Promotional Portrait"
  },
  "娄烨": {
    "url": "https://storage.googleapis.com/tghff_outland/image/photo/2024/GHFF/huge/photo_abc1e751aeefd1abbf3dfc0dc06859b0.jpeg",
    "page": "https://www.goldenhorse.org.tw/news/detail/2262",
    "title": "Lou Ye Portrait"
  },
  "王学兵": {
    "url": "https://image.moviecool.asia/person/m1j8X_-p19RV/photo.png",
    "page": "https://moviecool.asia/person/m1j8X_-p19RV",
    "title": "Wang Xue-Bing Professional Portrait"
  },
  "胡兵": {
    "url": "https://image.tmdb.org/t/p/w600_and_h900_bestv2/fRA80ZETo1l7d6nUcIoNq90PxtF.jpg",
    "page": "https://www.themoviedb.org/person/1198949-hu-bing",
    "title": "Hu Bing Professional Portrait"
  },
  "许巍": {
    "url": "https://lastfm.freetls.fastly.net/i/u/ar0/d4c792eecc994aa01eaf454fd1fc29e6.jpg",
    "page": "https://www.last.fm/zh/music/%E8%AE%B8%E5%B7%8D",
    "title": "许巍肖像照"
  },
  "徐静蕾": {
    "url": "https://images.plex.tv/photo?scale=2&size=large-480&url=https%3A%2F%2Fmetadata-static.plex.tv%2F1%2Fpeople%2F111ff7aa2c9dc06227c1409994408035.jpg",
    "page": "https://watch.plex.tv/movie/shinjuku-incident",
    "title": "Xu Jinglei Portrait"
  },
  "伍宇娟": {
    "url": "https://p1-tt.byteimg.com/origin/tos-cn-i-qvj2lq49k0/a003594b05c042cbb652fe842f3eefc7.jpg",
    "page": "https://min.news/en/entertainment/b6b5e50706fd77983ae79822191c12a5.html",
    "title": "Wu Yujuan’s Enduring Dedication to Art"
  },
  "高旗": {
    "url": "https://p3-sdbk2-media.byteimg.com/tos-cn-i-xv4ileqgde/1e3e48f923614c77af2b80028b660374~tplv-xv4ileqgde-resize-w%3A750.image",
    "page": "https://m.baike.com/wikiid/7218806238485200956",
    "title": "Gao Qi: Chinese Rock Frontman"
  },
  "胡东": {
    "url": "https://pix2.tvzhe.com/thumb/star/1/207/405x540.jpg",
    "page": "https://www.tvmao.com/star/UC5pWA%3D%3D",
    "title": "胡东正式肖像照"
  },
  "周深": {
    "url": "https://pbs.twimg.com/media/G5ZiUfvbwAAYkM1.jpg",
    "page": "https://x.com/ZHOUSHEN_INTL/status/1987884395097960599",
    "title": "Zhou Shen Promotional Portrait"
  },
  "陈奕迅": {
    "url": "https://is1-ssl.mzstatic.com/image/thumb/Features126/v4/75/18/cc/7518ccc2-97be-ccc7-6a31-6bde42af81fb/mzl.yfyaenpa.jpg/2400x2400bb.jpg",
    "page": "https://www.shazam.com/artist/eason-chan/137938148",
    "title": "Eason Chan Promotional Portrait"
  },
  "谢霆锋": {
    "url": "https://i.scdn.co/image/ffbc9c4fb9af4636f814f35db48739d2f69d663a",
    "page": "https://open.spotify.com/artist/5icAICPWHiBMzTJl7nUPMP",
    "title": "Nicholas Tse Spotify Portrait"
  },
  "黄磊": {
    "url": "https://img.piaowutong.com/ckfinder/userfiles/images/2025/0710/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20250710101901.jpg",
    "page": "https://www.fsdjy.com.cn/piao/4/22023.html?v=0716115533",
    "title": "Promotional Portrait of Huang Lei"
  },
  "李彤": {
    "url": "https://pic.baike.soso.com/ugc/baikepic2/1284/20221112101525-1505026792_jpeg_745_496_153665.jpg/1284",
    "page": "https://baike.sogou.com/m/fullLemma?g_ut=3&lid=65019445",
    "title": "Li Tong, Black Panther Guitarist"
  },
  "张培仁": {
    "url": "https://pgw.udn.com.tw/gw/photo.php?exp=3600&sh=0&sw=0&u=https%3A%2F%2Fuc.udn.com.tw%2Fphoto%2F2021%2F01%2F05%2F1%2F10769247.jpg&x=0&y=0",
    "page": "https://500times.udn.com/wtimes/story/12670/5149728",
    "title": "Zhang Pei-ren in Conversation"
  },
  "窦靖童": {
    "url": "https://images.mubicdn.net/images/cast_member/871528/cache-990518-1723524013/image-w856.jpg",
    "page": "https://mubi.com/en/cast/leah-dou",
    "title": "Portrait of Leah Dou"
  },
  "马思纯": {
    "url": "https://images.mubicdn.net/images/cast_member/526453/cache-211204-1494456950/image-w856.jpg",
    "page": "https://mubi.com/en/cast/ma-sichun",
    "title": "Ma Sichun Portrait"
  },
  "李延亮": {
    "url": "https://p1-tt.byteimg.com/origin/tos-cn-i-qvj2lq49k0/19457c86a1e5473d857435f33b0446ba.jpg",
    "page": "https://inf.news/en/entertainment/954f83c8effbf7cddb2e266f2a4dbe02.html",
    "title": "Li Yenliang on Stage"
  },
  "李嫣": {
    "url": "https://cacnews.ca/data/attachment/portal/202508/09/gv1ok4mr0lx.webp",
    "page": "https://cacnews.ca/177314.html",
    "title": "Li Yian’s Poised Return"
  },
  "窦佳嫄": {
    "url": "https://d.ifengimg.com/q100/img1.ugc.ifeng.com/newugc/20200804/0/wemedia/f810924447a6a32bdfca42741e47e10846502265_size40_w546_h678.jpg",
    "page": "https://ent.ifeng.com/c/7ydh0je0PLS",
    "title": "窦佳嫄舞台演出特写"
  },
  "栾树": {
    "url": "https://y2.ifengimg.com/975fec2b0e59ec37/2014/0102/rdn_52c528401f386.jpg",
    "page": "https://ent.ifeng.com/fcd/special/luanshu/article/detail_2014_01/02/32671553_0.shtml",
    "title": "Luan Shu Remembers Black Panther"
  },
  "路学长": {
    "url": "https://image2.sina.com.cn/ent/m/2006-07-28/U1388P28T3D1175722F358DT20060728043622.jpg",
    "page": "https://ent.sina.com.cn/m/2006-07-28/00481175722.html",
    "title": "Lu Xuechang Celebrates Best Film Win in Tokyo"
  },
  "张杨": {
    "url": "https://n.sinaimg.cn/spider20240917/273/w1080h1593/20240917/2530-d4e68805e73f820d0302eaccc02ba762.jpg",
    "page": "https://finance.sina.com.cn/jjxw/2024-09-17/doc-incpnmte5838882.shtml",
    "title": "Zhang Yang at the Silk Road International Film Festival"
  },
  "宋柯": {
    "url": "https://image.ku.lifeweek.com.cn/content/1/668/1512730957530299.jpg?x-oss-process=image%2Fresize%2Cw_800",
    "page": "https://www.lifeweek.com.cn/h5/article/detail?artId=27329",
    "title": "Portrait of Song Ke"
  },
  "谢铁骊": {
    "url": "https://fujian.artnchina.com/clfac/upload/36904f79ebc94757f8a8b08660253ae5.jpg",
    "page": "https://ku.artnchina.com/news/af/48/471ece058031421196d1ff2ff1efd4b4.html",
    "title": "Xie Tieli Reviewing a Document"
  },
  "夏侯哲": {
    "url": "https://p3-sdbk2-media.byteimg.com/tos-cn-i-xv4ileqgde/61fdbb545c674405b8b62288f9d88261~tplv-xv4ileqgde-image.image",
    "page": "https://m.baike.com/wikiid/4761802791121120702",
    "title": "Portrait in a Recording Studio"
  },
  "周冬雨": {
    "url": "https://image.tmdb.org/t/p/w600_and_h900_bestv2/5s9e0RtLDRg8adKPvIbYuXwvq8v.jpg",
    "page": "https://www.themoviedb.org/person/145092",
    "title": "Zhou Dongyu Portrait"
  },
  "王传君": {
    "url": "https://image.tmdb.org/t/p/w600_and_h900_face/ilFW1ONI5UILya7nC1SuqZtkGRG.jpg",
    "page": "https://www.themoviedb.org/person/1329842",
    "title": "Eric Wang Chuanjun Portrait"
  },
  "魏如萱": {
    "url": "https://forgoodmusic.com.tw/upload/music/artists/66c44965e92f1.jpg",
    "page": "https://forgoodmusic.com.tw/music/discography/waa_wei",
    "title": "Waa Wei in Floral Embroidery"
  },
  "窦颖": {
    "url": "https://www.ofaye.com/attachment/3/d0/a3d4208b9ac5b49a/800.jpg",
    "page": "https://www.ofaye.com/news/iIhMLI.html",
    "title": "新浪娱乐旧闻转载：窦颖资料图片"
  },
  "邓讴歌": {
    "url": "https://i.typlog.com/keychangefm/8210122054_630244.jpg",
    "page": "https://www.xiaoyuzhoufm.com/episode/6aaf10016ff98691131a8d78",
    "title": "现场合影：从左至右第二位为邓讴歌",
    "groupPhoto": true
  },
  "王勇": {
    "url": "https://img.jiemian.com/jiemian/original/20161230/148309194086266800.jpg",
    "page": "https://m.jiemian.com/article/1045857.html",
    "title": "王勇在1993年柏林现代艺术展现场"
  }
};
for(const n of NODES){if(PHOTOS[n.name])n.photo=PHOTOS[n.name]}
Object.assign(GROUPS,{
 rock:{name:"摇滚音乐人",color:"#E8B76A"},film:{name:"影视创作者",color:"#CC8E79"},prod:{name:"制作与摄影",color:"#B4B68C"},pop:{name:"流行与民谣",color:"#D6ABAC"},young:{name:"后辈 / 新世代",color:"#A9D0B1"},event:{name:"乐队 / 事件",color:"#D0B894"}
});
Object.assign(TYPES,{
 love:{name:"公开婚恋",color:"#D4817B"},family:{name:"亲属",color:"#C7A5D6"},music:{name:"音乐合作",color:"#EDBC6D"},film:{name:"影视合作",color:"#93B6C3"},friend:{name:"友谊 / 同窗",color:"#A7BD91"},event:{name:"演出 / 乐队",color:"#B8A38B"}
});


Object.assign(PHOTOS,{"朴树":{"url":"https://k.sinaimg.cn/n/fashion/transform/445/w630h615/20200716/54d8-iwpcxkr2746946.jpg/w700d1q75cms.jpg?by=cms_fixed_width","page":"https://fashion.sina.cn/2020-07-20/detail-iivhuipn3382272.d.html?vt=4","title":"Pu Shu’s Reflective Portrait"},"王菲":{"url":"https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/d9/da/f5/d9daf550-3c5f-0c1b-9d75-0b69daa7db33/pr_source.png/800x800cc.jpg","page":"https://www.shazam.com/song/1442936958/e5a4a2e4b8ade4baba-live-in-hong-kong-1995","title":"Faye Wong Live in Hong Kong 1995"},"周迅":{"url":"https://www.hytvb.cn/uploadfile/202305/2e975ce47cb0bb2.jpg","page":"https://www.hytvb.cn/articlepage/1716.html","title":"Zhou Xun Professional Portrait"}});
for(const n of NODES){if(PHOTOS[n.name])n.photo=PHOTOS[n.name]}

