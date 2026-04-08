var WidgetMetadata = {
    id: "hanime1_me_daily", 
    title: "Hanime1-日常精选",
    description: "高频模块：搜索、排行榜、新番",
    author: "网络/TaYhu", 
    site: "https://hanime1.me",
    version: "1.0.0",
    requiredVersion: "0.0.2",
    detailCacheDuration: 300,
    modules: [
        {
            title: "搜索",
            description: "高级搜索：支持关键词与精细标签筛选",
            requiresWebView: false,
            functionName: "searchVideos",
            cacheDuration: 600, 
            params: [
                { name: "keyword", title: "搜索关键词", type: "input", description: "输入关键词", value: "" },
                {
                    name: "sort_by", 
                    title: "排序方式",
                    type: "enumeration",
                    description: "排序规则",
                    value: "all",
                    enumOptions: [
                        { title: "全部", value: "all" },
                        { title: "最新上市", value: "new_release" },
                        { title: "最新上传", value: "latest_upload" },
                        { title: "本日排行", value: "daily_rank" },
                        { title: "本周排行", value: "weekly_rank" },
                        { title: "本月排行", value: "monthly_rank" },
                        { title: "观看次数", value: "views" },
                        { title: "点赞比例", value: "likes" },
                        { title: "时长最长", value: "duration" },
                        { title: "他们在看", value: "watching" }
                    ]
                },
                {
                    name: "upload_time",
                    title: "发布日期",
                    type: "enumeration",
                    description: "筛选发布时间",
                    value: "all",
                    enumOptions: [
                        { title: "全部", value: "all" },
                        { title: "过去 24 小时", value: "24h" },
                        { title: "过去 2 天", value: "2d" },
                        { title: "过去 1 周", value: "1w" },
                        { title: "过去 1 个月", value: "1m" },
                        { title: "过去 3 个月", value: "3m" },
                        { title: "过去 1 年", value: "1y" }
                    ]
                },
                {
                    name: "duration_filter",
                    title: "时长范围",
                    type: "enumeration",
                    description: "筛选影片时长",
                    value: "all",
                    enumOptions: [
                        { title: "全部", value: "all" },
                        { title: "1 分钟 +", value: "1m_plus" },
                        { title: "5 分钟 +", value: "5m_plus" },
                        { title: "10 分钟 +", value: "10m_plus" },
                        { title: "20 分钟 +", value: "20m_plus" },
                        { title: "30 分钟 +", value: "30m_plus" },
                        { title: "60 分钟 +", value: "60m_plus" },
                        { title: "0 - 10 分钟", value: "0_10m" },
                        { title: "0 - 20 分钟", value: "0_20m" }
                    ]
                },
                { name: "page", title: "页码", type: "page", description: "页码", value: "1" }
            ]
        },
        {
            title: "排行榜",
            description: "热门与最新影片榜单聚合",
            requiresWebView: false,
            functionName: "loadHotRankings",
            cacheDuration: 300, 
            params: [
                {
                    name: "list_type",
                    title: "榜单类型",
                    type: "enumeration",
                    description: "选择你想看的榜单",
                    value: "watching",
                    enumOptions: [
                        { title: "他们在看", value: "watching" },
                        { title: "最新上传", value: "latest_upload" },
                        { title: "本日排行", value: "daily_rank" },
                        { title: "本周排行", value: "weekly_rank" },
                        { title: "本月排行", value: "monthly_rank" },
                        { title: "最新上市", value: "new_release" }
                    ]
                },
                {
                    name: "sort_by",
                    title: "翻页",
                    type: "enumeration",
                    description: "安全手动下拉翻页 (1-294页)",
                    value: "1",
                    enumOptions: [
                        {title:"第 1 页",value:"1"},{title:"第 2 页",value:"2"},{title:"第 3 页",value:"3"},{title:"第 4 页",value:"4"},{title:"第 5 页",value:"5"},{title:"第 6 页",value:"6"},{title:"第 7 页",value:"7"},{title:"第 8 页",value:"8"},{title:"第 9 页",value:"9"},{title:"第 10 页",value:"10"},
                        {title:"第 11 页",value:"11"},{title:"第 12 页",value:"12"},{title:"第 13 页",value:"13"},{title:"第 14 页",value:"14"},{title:"第 15 页",value:"15"},{title:"第 16 页",value:"16"},{title:"第 17 页",value:"17"},{title:"第 18 页",value:"18"},{title:"第 19 页",value:"19"},{title:"第 20 页",value:"20"},
                        {title:"第 21 页",value:"21"},{title:"第 22 页",value:"22"},{title:"第 23 页",value:"23"},{title:"第 24 页",value:"24"},{title:"第 25 页",value:"25"},{title:"第 26 页",value:"26"},{title:"第 27 页",value:"27"},{title:"第 28 页",value:"28"},{title:"第 29 页",value:"29"},{title:"第 30 页",value:"30"},
                        {title:"第 31 页",value:"31"},{title:"第 32 页",value:"32"},{title:"第 33 页",value:"33"},{title:"第 34 页",value:"34"},{title:"第 35 页",value:"35"},{title:"第 36 页",value:"36"},{title:"第 37 页",value:"37"},{title:"第 38 页",value:"38"},{title:"第 39 页",value:"39"},{title:"第 40 页",value:"40"},
                        {title:"第 41 页",value:"41"},{title:"第 42 页",value:"42"},{title:"第 43 页",value:"43"},{title:"第 44 页",value:"44"},{title:"第 45 页",value:"45"},{title:"第 46 页",value:"46"},{title:"第 47 页",value:"47"},{title:"第 48 页",value:"48"},{title:"第 49 页",value:"49"},{title:"第 50 页",value:"50"},
                        {title:"第 51 页",value:"51"},{title:"第 52 页",value:"52"},{title:"第 53 页",value:"53"},{title:"第 54 页",value:"54"},{title:"第 55 页",value:"55"},{title:"第 56 页",value:"56"},{title:"第 57 页",value:"57"},{title:"第 58 页",value:"58"},{title:"第 59 页",value:"59"},{title:"第 60 页",value:"60"},
                        {title:"第 61 页",value:"61"},{title:"第 62 页",value:"62"},{title:"第 63 页",value:"63"},{title:"第 64 页",value:"64"},{title:"第 65 页",value:"65"},{title:"第 66 页",value:"66"},{title:"第 67 页",value:"67"},{title:"第 68 页",value:"68"},{title:"第 69 页",value:"69"},{title:"第 70 页",value:"70"},
                        {title:"第 71 页",value:"71"},{title:"第 72 页",value:"72"},{title:"第 73 页",value:"73"},{title:"第 74 页",value:"74"},{title:"第 75 页",value:"75"},{title:"第 76 页",value:"76"},{title:"第 77 页",value:"77"},{title:"第 78 页",value:"78"},{title:"第 79 页",value:"79"},{title:"第 80 页",value:"80"},
                        {title:"第 81 页",value:"81"},{title:"第 82 页",value:"82"},{title:"第 83 页",value:"83"},{title:"第 84 页",value:"84"},{title:"第 85 页",value:"85"},{title:"第 86 页",value:"86"},{title:"第 87 页",value:"87"},{title:"第 88 页",value:"88"},{title:"第 89 页",value:"89"},{title:"第 90 页",value:"90"},
                        {title:"第 91 页",value:"91"},{title:"第 92 页",value:"92"},{title:"第 93 页",value:"93"},{title:"第 94 页",value:"94"},{title:"第 95 页",value:"95"},{title:"第 96 页",value:"96"},{title:"第 97 页",value:"97"},{title:"第 98 页",value:"98"},{title:"第 99 页",value:"99"},{title:"第 100 页",value:"100"},
                        {title:"第 101 页",value:"101"},{title:"第 102 页",value:"102"},{title:"第 103 页",value:"103"},{title:"第 104 页",value:"104"},{title:"第 105 页",value:"105"},{title:"第 106 页",value:"106"},{title:"第 107 页",value:"107"},{title:"第 108 页",value:"108"},{title:"第 109 页",value:"109"},{title:"第 110 页",value:"110"},
                        {title:"第 111 页",value:"111"},{title:"第 112 页",value:"112"},{title:"第 113 页",value:"113"},{title:"第 114 页",value:"114"},{title:"第 115 页",value:"115"},{title:"第 116 页",value:"116"},{title:"第 117 页",value:"117"},{title:"第 118 页",value:"118"},{title:"第 119 页",value:"119"},{title:"第 120 页",value:"120"},
                        {title:"第 121 页",value:"121"},{title:"第 122 页",value:"122"},{title:"第 123 页",value:"123"},{title:"第 124 页",value:"124"},{title:"第 125 页",value:"125"},{title:"第 126 页",value:"126"},{title:"第 127 页",value:"127"},{title:"第 128 页",value:"128"},{title:"第 129 页",value:"129"},{title:"第 130 页",value:"130"},
                        {title:"第 131 页",value:"131"},{title:"第 132 页",value:"132"},{title:"第 133 页",value:"133"},{title:"第 134 页",value:"134"},{title:"第 135 页",value:"135"},{title:"第 136 页",value:"136"},{title:"第 137 页",value:"137"},{title:"第 138 页",value:"138"},{title:"第 139 页",value:"139"},{title:"第 140 页",value:"140"},
                        {title:"第 141 页",value:"141"},{title:"第 142 页",value:"142"},{title:"第 143 页",value:"143"},{title:"第 144 页",value:"144"},{title:"第 145 页",value:"145"},{title:"第 146 页",value:"146"},{title:"第 147 页",value:"147"},{title:"第 148 页",value:"148"},{title:"第 149 页",value:"149"},{title:"第 150 页",value:"150"},
                        {title:"第 151 页",value:"151"},{title:"第 152 页",value:"152"},{title:"第 153 页",value:"153"},{title:"第 154 页",value:"154"},{title:"第 155 页",value:"155"},{title:"第 156 页",value:"156"},{title:"第 157 页",value:"157"},{title:"第 158 页",value:"158"},{title:"第 159 页",value:"159"},{title:"第 160 页",value:"160"},
                        {title:"第 161 页",value:"161"},{title:"第 162 页",value:"162"},{title:"第 163 页",value:"163"},{title:"第 164 页",value:"164"},{title:"第 165 页",value:"165"},{title:"第 166 页",value:"166"},{title:"第 167 页",value:"167"},{title:"第 168 页",value:"168"},{title:"第 169 页",value:"169"},{title:"第 170 页",value:"170"},
                        {title:"第 171 页",value:"171"},{title:"第 172 页",value:"172"},{title:"第 173 页",value:"173"},{title:"第 174 页",value:"174"},{title:"第 175 页",value:"175"},{title:"第 176 页",value:"176"},{title:"第 177 页",value:"177"},{title:"第 178 页",value:"178"},{title:"第 179 页",value:"179"},{title:"第 180 页",value:"180"},
                        {title:"第 181 页",value:"181"},{title:"第 182 页",value:"182"},{title:"第 183 页",value:"183"},{title:"第 184 页",value:"184"},{title:"第 185 页",value:"185"},{title:"第 186 页",value:"186"},{title:"第 187 页",value:"187"},{title:"第 188 页",value:"188"},{title:"第 189 页",value:"189"},{title:"第 190 页",value:"190"},
                        {title:"第 191 页",value:"191"},{title:"第 192 页",value:"192"},{title:"第 193 页",value:"193"},{title:"第 194 页",value:"194"},{title:"第 195 页",value:"195"},{title:"第 196 页",value:"196"},{title:"第 197 页",value:"197"},{title:"第 198 页",value:"198"},{title:"第 199 页",value:"199"},{title:"第 200 页",value:"200"},
                        {title:"第 201 页",value:"201"},{title:"第 202 页",value:"202"},{title:"第 203 页",value:"203"},{title:"第 204 页",value:"204"},{title:"第 205 页",value:"205"},{title:"第 206 页",value:"206"},{title:"第 207 页",value:"207"},{title:"第 208 页",value:"208"},{title:"第 209 页",value:"209"},{title:"第 210 页",value:"210"},
                        {title:"第 211 页",value:"211"},{title:"第 212 页",value:"212"},{title:"第 213 页",value:"213"},{title:"第 214 页",value:"214"},{title:"第 215 页",value:"215"},{title:"第 216 页",value:"216"},{title:"第 217 页",value:"217"},{title:"第 218 页",value:"218"},{title:"第 219 页",value:"219"},{title:"第 220 页",value:"220"},
                        {title:"第 221 页",value:"221"},{title:"第 222 页",value:"222"},{title:"第 223 页",value:"223"},{title:"第 224 页",value:"224"},{title:"第 225 页",value:"225"},{title:"第 226 页",value:"226"},{title:"第 227 页",value:"227"},{title:"第 228 页",value:"228"},{title:"第 229 页",value:"229"},{title:"第 230 页",value:"230"},
                        {title:"第 231 页",value:"231"},{title:"第 232 页",value:"232"},{title:"第 233 页",value:"233"},{title:"第 234 页",value:"234"},{title:"第 235 页",value:"235"},{title:"第 236 页",value:"236"},{title:"第 237 页",value:"237"},{title:"第 238 页",value:"238"},{title:"第 239 页",value:"239"},{title:"第 240 页",value:"240"},
                        {title:"第 241 页",value:"241"},{title:"第 242 页",value:"242"},{title:"第 243 页",value:"243"},{title:"第 244 页",value:"244"},{title:"第 245 页",value:"245"},{title:"第 246 页",value:"246"},{title:"第 247 页",value:"247"},{title:"第 248 页",value:"248"},{title:"第 249 页",value:"249"},{title:"第 250 页",value:"250"},
                        {title:"第 251 页",value:"251"},{title:"第 252 页",value:"252"},{title:"第 253 页",value:"253"},{title:"第 254 页",value:"254"},{title:"第 255 页",value:"255"},{title:"第 256 页",value:"256"},{title:"第 257 页",value:"257"},{title:"第 258 页",value:"258"},{title:"第 259 页",value:"259"},{title:"第 260 页",value:"260"},
                        {title:"第 261 页",value:"261"},{title:"第 262 页",value:"262"},{title:"第 263 页",value:"263"},{title:"第 264 页",value:"264"},{title:"第 265 页",value:"265"},{title:"第 266 页",value:"266"},{title:"第 267 页",value:"267"},{title:"第 268 页",value:"268"},{title:"第 269 页",value:"269"},{title:"第 270 页",value:"270"},
                        {title:"第 271 页",value:"271"},{title:"第 272 页",value:"272"},{title:"第 273 页",value:"273"},{title:"第 274 页",value:"274"},{title:"第 275 页",value:"275"},{title:"第 276 页",value:"276"},{title:"第 277 页",value:"277"},{title:"第 278 页",value:"278"},{title:"第 279 页",value:"279"},{title:"第 280 页",value:"280"},
                        {title:"第 281 页",value:"281"},{title:"第 282 页",value:"282"},{title:"第 283 页",value:"283"},{title:"第 284 页",value:"284"},{title:"第 285 页",value:"285"},{title:"第 286 页",value:"286"},{title:"第 287 页",value:"287"},{title:"第 288 页",value:"288"},{title:"第 289 页",value:"289"},{title:"第 290 页",value:"290"},
                        {title:"第 291 页",value:"291"},{title:"第 292 页",value:"292"},{title:"第 293 页",value:"293"},{title:"第 294 页",value:"294"}
                    ]
                },
                { name: "page", title: "页码", type: "page", description: "隐藏原生页码", value: "1" }
            ]
        },
        {
            title: "新番预告",
            description: "查看即将上映的新番",
            requiresWebView: false,
            functionName: "loadPreviews",
            cacheDuration: 3600,
            params: []
        }
    ]
};

const BASE_URL = "https://hanime1.me";
const REQUEST_TIMEOUT = 10000;

function getCommonHeaders() {
    return {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": BASE_URL,
        "Accept-Language": "zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7"
    };
}

async function httpGetWithTimeout(url) {
    return Widget.http.get(url, {
        headers: getCommonHeaders(),
        timeout: REQUEST_TIMEOUT
    });
}

function normalizeImageUrl(src) {
    if (!src) return "";
    if (src.startsWith("//")) return "https:" + src;
    if (src.startsWith("/")) return BASE_URL + src;
    if (!src.startsWith("http")) return BASE_URL + "/" + src;
    return src;
}

async function fetchAndParse(url) {
    try {
        const response = await httpGetWithTimeout(url);
        const $ = Widget.html.load(response.data);
        const items = [];

        $('a[href*="/watch?v="]').each((i, el) => {
            const $a = $(el);
            const href = $a.attr('href');
            if (!href) return;

            let link = href;
            if (!link.startsWith('http')) {
                link = BASE_URL + (link.startsWith('/') ? '' : '/') + link;
            }

            if (items.some(it => it.link === link)) return;

            let poster = "";
            const $img = $a.find('img').first();
            if ($img.length) {
                poster = $img.attr('data-src') || $img.attr('src') || "";
                if (poster.includes('background.jpg')) poster = "";
            }
            if (!poster) {
                const $cardImg = $a.closest('.search-doujin-videos, .home-rows-videos-div, .video-card').find('img').first();
                if ($cardImg.length) {
                    poster = $cardImg.attr('data-src') || $cardImg.attr('src') || "";
                    if (poster.includes('background.jpg')) poster = "";
                }
            }
            poster = normalizeImageUrl(poster);

            let title = $a.find('.card-mobile-title, .home-rows-videos-title, [class*="title"]').first().text().trim();
            if (!title) {
                title = $img.attr('alt') || $a.attr('title') || "";
            }
            if (!title) {
                const $header = $a.closest('div').prevAll('h3, h4, h5').first();
                if ($header.length) title = $header.text().trim();
            }
            if (!title) return; 

            const duration = $a.find('.card-mobile-duration, .duration, [class*="time"]').first().text().trim();
            const author = $a.find('.card-mobile-user, .author, [class*="user"]').first().text().trim();

            items.push({
                id: link,
                type: "url",
                title: title,
                posterPath: poster,
                backdropPath: poster,
                mediaType: "movie",
                durationText: duration,
                description: author || "新番预告",
                link: link
            });
        });

        if (items.length > 0) return items;

        $('.preview-image-modal-trigger, .hidden-sm.hidden-md.hidden-lg .preview-image-modal-trigger').each((i, el) => {
            const $img = $(el);
            let poster = $img.attr('src') || $img.attr('data-src');
            if (!poster) return;
            poster = normalizeImageUrl(poster);

            let title = $img.attr('alt') || "";
            if (!title) {
                const $caption = $img.closest('div').find('h5.caption, h4, h3');
                if ($caption.length) {
                    title = $caption.text().trim().split('\n')[0];
                }
            }
            if (!title) title = "新番预告";
            if (title.length > 40) title = title.substring(0, 40) + "...";

            const link = pageUrl; 

            items.push({
                id: poster,
                type: "url",
                title: title,
                posterPath: poster,
                backdropPath: poster,
                mediaType: "movie",
                description: "静态预告 (无播放源)",
                link: link 
            });
        });

        return items;
    } catch (e) {
        return [];
    }
}

function mapSortToApi(sortValue) {
    const map = {
        "new_release": "最新上市",
        "latest_upload": "最新上傳",
        "daily_rank": "本日排行",
        "weekly_rank": "本週排行",
        "monthly_rank": "本月排行",
        "views": "觀看次數",
        "likes": "點讚比例",
        "duration": "時長最長",
        "watching": "他們在看"
    };
    return map[sortValue] || "";
}

function mapGenreToApi(genreValue) {
    const map = {
        "rifan": "裏番",           
        "paomian": "泡麵番",         
        "motion": "Motion Anime",
        "3dcg": "3DCG",
        "2d": "2D動畫",             
        "2_5d": "2.5D",         
        "ai": "AI生成",
        "mmd": "MMD",
        "cosplay": "Cosplay"
    };
    return map[genreValue] || "";
}

function mapTimeToApi(val) {
    const map = {
        "24h": "過去 24 小時",
        "2d": "過去 2 天",
        "1w": "過去 1 週",
        "1m": "過去 1 個月",
        "3m": "過去 3 個月",
        "1y": "過去 1 年"
    };
    return map[val] || "";
}

function mapDurationToApi(val) {
    const map = {
        "1m_plus": "1 分鐘 +",
        "5m_plus": "5 分鐘 +",
        "10m_plus": "10 分鐘 +",
        "20m_plus": "20 分鐘 +",
        "30m_plus": "30 分鐘 +",
        "60m_plus": "60 分鐘 +",
        "0_10m": "0 - 10 分鐘",
        "0_20m": "0 - 20 分鐘"
    };
    return map[val] || "";
}

const S2T_MAP = {
    "无码": "無碼", "AI解码": "AI解碼", "中文字幕": "中文字幕", "中文配音": "中文配音", "同人作品": "同人作品", "断面图": "斷面圖", 
    "近亲": "近親", "女儿": "女兒", "师生": "师生", "情侣": "情侶", "青梅竹马": "青梅竹馬", 
    "处女": "處女", "御姐": "御姐", "熟女": "熟女", "女教师": "女教師", "男教师": "男教师", "女医生": "女醫生", "女病人": "女病人", "护士": "護士", "女警": "女警", "大小姐": "大小姐", "女仆": "女僕", "魔女": "魔女", "修女": "修女", "风俗娘": "風俗娘", "女忍者": "女忍者", "女战士": "女戰士", "女骑士": "女騎士", "魔法少女": "魔法少女", "异种族": "異種族", "妖精": "妖精", "魔物娘": "魔物娘", "魅魔": "魅魔", "吸血鬼": "吸血鬼", "女鬼": "女鬼", "兽娘": "獸娘", "乳牛": "乳牛", "机械娘": "機械娘", "痴女": "痴女", "雌小鬼": "雌小鬼", "不良少女": "不良少女", "傲娇": "傲嬌", "病娇": "病嬌", "无表情": "無表情", "伪娘": "偽娘", "扶他": "扶他",
    "短发": "短髮", "马尾": "馬尾", "双马尾": "雙馬尾", "丸子头": "丸子頭", "乳环": "乳環", "舌环": "舌环", "贫乳": "貧乳", "黑皮肤": "黑皮膚", "晒痕": "曬痕", "眼镜娘": "眼鏡娘", "兽耳": "獸耳", "尖耳朵": "尖耳朵", "异色瞳": "異色瞳", "美人痣": "美人痣", "肌肉女": "肌肉女", "阴毛": "陰毛", "腋毛": "腋毛", "大屌": "大屌", "着衣": "著衣", "体操服": "體操服", "兔女郎": "兔女郎", "围裙": "圍裙", "啦啦队": "啦啦隊", "丝袜": "絲襪", "吊袜带": "吊襪帶", "热裤": "熱裤", "迷你裙": "迷你裙", "性感内衣": "性感內衣", "紧身衣": "緊身衣", "丁字裤": "丁字褲", "高跟鞋": "高跟鞋", "睡衣": "睡衣", "婚纱": "婚紗", "旗袍": "旗袍", "古装": "古装", "哥德": "哥德", "口罩": "口罩", "刺青": "刺青", "淫纹": "淫紋", "身体写字": "身體寫字",
    "校园": "校園", "图书馆": "圖書館", "游泳池": "游泳池", "爱情宾馆": "愛情賓館", "医院": "醫院", "办公室": "辦公室", "窗边": "窗邊", "公共厕所": "公共厕所", "公众场合": "公眾场合", "户外野战": "戶外野戰", "电车": "電車", "车震": "車震", "游艇": "遊艇", "露营帐篷": "露營帳篷", "电影院": "電影院", "健身房": "健身房", "沙滩": "沙灘", "夜店": "夜店", "监狱": "監獄", 
    "纯爱": "純愛", "恋爱喜剧": "戀愛喜劇", "后宫": "後宮", "十指紧扣": "十指緊扣", "开大车": "開大車", "精神控制": "精神控制", "药物": "藥物", "痴汉": "痴漢", "阿嘿颜": "阿嘿顏", "精神崩溃": "精神崩潰", "猎奇": "獵奇", "捆绑": "綑綁", "项圈": "項圈", "调教": "調教", "异物插入": "异物插入", "寻欢洞": "尋歡洞", "肉便器": "肉便器", "性奴隶": "性奴隸", "胃凸": "胃凸", "强制": "強制", "轮奸": "輪姦", "凌辱": "凌辱", "性暴力": "性暴力", "逆强制": "逆強制", "女王样": "女王樣", "榨精": "榨精", "母女丼": "母女丼", "姐妹丼": "姐妹丼", "出轨": "出軌", "醉酒": "醉酒", "睡眠奸": "睡眠姦", "机械奸": "機械姦", "虫奸": "蟲姦", "性转换": "性轉換", "时间停止": "时间停止", "异世界": "異世界", "怪兽": "怪獸", "哥布林": "哥布林", "世界末日": "世界末日",
    "手交": "手交", "指交": "指交", "乳交": "乳交", "乳头交": "乳頭交", "肛交": "肛交", "双洞齐下": "雙洞齊下", "脚交": "腳交", "素股": "素股", "拳交": "拳交", "群交": "群交", "口交": "口交", "跪舔": "跪舔", "深喉咙": "深喉嚨", "吞精": "吞精", "舔蛋蛋": "舔蛋蛋", "舔穴": "舔穴", "自慰": "自慰", "腋交": "腋交", "舔腋下": "舔腋下", "发交": "髮交", "舔耳朵": "舔耳朵", "舔脚": "舔腳", "内射": "內射", "颜射": "顏射", "怀孕": "懷孕", "喷奶": "噴奶", "骑乘位": "騎乘位", "背后位": "背後位", "颜面骑乘": "顏面騎乘", "火车便当": "火車便當", "一字马": "一字馬", "性玩具": "性玩具", "飞机杯": "飛機杯", "跳蛋": "跳蛋", "毒龙钻": "毒龍鑽", "触手": "觸手", "兽交": "獸交", "颈手枷": "頸手枷", "扯头发": "扯頭髮", "掐脖子": "掐脖子", "打屁股": "打屁股", "肉棒打脸": "肉棒打臉", "阴道外翻": "阴道外翻", "男乳首责": "男乳首責", "接吻": "接吻", "舌吻": "舌吻",
    "动态": "動態", "动画": "動畫", "里番": "裏番", "泡面番": "泡麵番"
};

function convertToTraditional(text) {
    if (!text) return "";
    let result = text;
    for (const [simp, trad] of Object.entries(S2T_MAP)) {
        result = result.split(simp).join(trad);
    }
    return result;
}

function appendTagsToQuery(params, queryParts) {
    const fields = ['tag_attr', 'tag_rel', 'tag_role', 'tag_body', 'tag_plot', 'tag_loc', 'tag_pos'];
    fields.forEach(field => {
        if (params[field] && params[field].trim() && params[field] !== 'all') {
            const tagsList = params[field].split(/[\s,，]+/); 
            for (let tag of tagsList) {
                if (tag && tag !== 'all') {
                    const apiTag = convertToTraditional(tag);
                    queryParts.push(`tags%5B%5D=${encodeURIComponent(apiTag)}`);
                }
            }
        }
    });

    if (params.tags && params.tags.trim()) {
        const tagsList = params.tags.split(/[\s,，]+/); 
        for (let tag of tagsList) {
            if (tag && tag !== 'all') {
                const apiTag = convertToTraditional(tag);
                queryParts.push(`tags%5B%5D=${encodeURIComponent(apiTag)}`);
            }
        }
    }
}

function getTargetPageFromDropdown(params) {
    if (params.sort_by && !isNaN(parseInt(params.sort_by))) {
        return parseInt(params.sort_by);
    }
    return 1;
}

async function searchVideos(params) {
    const page = parseInt(params.page) || 1;
    const rawKeyword = params.keyword || "";
    const sort = mapSortToApi(params.sort_by);
    const time = mapTimeToApi(params.upload_time);
    const duration = mapDurationToApi(params.duration_filter);

    let url = `${BASE_URL}/search`;
    const queryParts = [];
    
    if (rawKeyword) {
        const processedKeyword = convertToTraditional(rawKeyword);
        queryParts.push(`query=${encodeURIComponent(processedKeyword)}`);
    }

    if (sort) queryParts.push(`sort=${encodeURIComponent(sort)}`);
    if (time) queryParts.push(`time=${encodeURIComponent(time)}`);
    if (duration) queryParts.push(`duration=${encodeURIComponent(duration)}`);
    
    appendTagsToQuery(params, queryParts);

    if (page > 1) queryParts.push(`page=${page}`);

    if (queryParts.length > 0) {
        url += '?' + queryParts.join('&');
    }
    
    return fetchAndParse(url);
}

async function loadHotRankings(params) {
    if (params.page && parseInt(params.page) > 1) return [];
    const page = getTargetPageFromDropdown(params);
    
    const typeMap = {
        "watching": "他們在看",
        "latest_upload": "最新上傳",
        "daily_rank": "本日排行",
        "weekly_rank": "本週排行",
        "monthly_rank": "本月排行",
        "new_release": "最新上市"
    };
    
    const sortVal = typeMap[params.list_type || "watching"];
    let url = `${BASE_URL}/search?sort=${encodeURIComponent(sortVal)}`;
    if (page > 1) url += `&page=${page}`;
    
    return fetchAndParse(url);
}

function parsePreviewsHtml(html, pageUrl) {
    const $ = Widget.html.load(html);
    const items = [];

    $('a[href*="/watch?v="]').each((i, el) => {
        const $a = $(el);
        const href = $a.attr('href');
        if (!href) return;

        let link = href;
        if (!link.startsWith('http')) {
            link = BASE_URL + (link.startsWith('/') ? '' : '/') + link;
        }

        if (items.some(it => it.link === link)) return;

        let poster = "";
        const $img = $a.find('img').first();
        if ($img.length) {
            poster = $img.attr('data-src') || $img.attr('src') || "";
            if (poster.includes('background.jpg')) poster = "";
        }
        if (!poster) {
            const $cardImg = $a.closest('.search-doujin-videos, .home-rows-videos-div, .video-card').find('img').first();
            if ($cardImg.length) {
                poster = $cardImg.attr('data-src') || $cardImg.attr('src') || "";
                if (poster.includes('background.jpg')) poster = "";
            }
        }
        poster = normalizeImageUrl(poster);

        let title = $a.find('.card-mobile-title, .home-rows-videos-title, [class*="title"]').first().text().trim();
        if (!title) {
            title = $img.attr('alt') || $a.attr('title') || "";
        }
        if (!title) {
            const $header = $a.closest('div').prevAll('h3, h4, h5').first();
            if ($header.length) title = $header.text().trim();
        }
        if (!title) return; 

        const duration = $a.find('.card-mobile-duration, .duration, [class*="time"]').first().text().trim();
        const author = $a.find('.card-mobile-user, .author, [class*="user"]').first().text().trim();

        items.push({
            id: link,
            type: "url",
            title: title,
            posterPath: poster,
            backdropPath: poster,
            mediaType: "movie",
            durationText: duration,
            description: author || "新番预告",
            link: link
        });
    });

    if (items.length > 0) return items;

    $('.preview-image-modal-trigger, .hidden-sm.hidden-md.hidden-lg .preview-image-modal-trigger').each((i, el) => {
        const $img = $(el);
        let poster = $img.attr('src') || $img.attr('data-src');
        if (!poster) return;
        poster = normalizeImageUrl(poster);

        let title = $img.attr('alt') || "";
        if (!title) {
            const $caption = $img.closest('div').find('h5.caption, h4, h3');
            if ($caption.length) {
                title = $caption.text().trim().split('\n')[0];
            }
        }
        if (!title) title = "新番预告";
        if (title.length > 40) title = title.substring(0, 40) + "...";

        const link = pageUrl; 

        items.push({
            id: poster,
            type: "url",
            title: title,
            posterPath: poster,
            backdropPath: poster,
            mediaType: "movie",
            description: "静态预告 (无播放源)",
            link: link 
        });
    });

    return items;
}

async function loadPreviews(params) {
    const d = new Date();
    const year = d.getFullYear();
    let month = d.getMonth() + 1;
    let paddedMonth = month < 10 ? '0' + month : month;

    const url1 = `${BASE_URL}/previews/${year}${paddedMonth}`;
    const url2 = `${BASE_URL}/previews/${year}-${paddedMonth}`;
    
    let html = "";
    let finalUrl = url1;

    try {
        const response = await httpGetWithTimeout(url1);
        html = response.data;
    } catch (e) {
        try {
            const response2 = await httpGetWithTimeout(url2);
            html = response2.data;
            finalUrl = url2;
        } catch (e2) {
            return [];
        }
    }

    try {
        return parsePreviewsHtml(html, finalUrl); 
    } catch (parseError) {
        return [];
    }
}

async function loadDetail(link) {
    try {
        const response = await httpGetWithTimeout(link);
        const $ = Widget.html.load(response.data);

        let videoUrl = "";
        const qualityIds = ['#video-sd', '#video-hd', '#video-720p', '#video-1080p'];
        for (const id of qualityIds) {
            const val = $(id).val();
            if (val) {
                videoUrl = val;
                break;
            }
        }

        if (!videoUrl) {
            const match = response.data.match(/source\s*=\s*['"](https:\/\/[^'"]+)['"]/);
            if (match) videoUrl = match[1];
        }

        if (!videoUrl) {
            videoUrl = $('video source').attr('src');
        }

        if (!videoUrl) {
            throw new Error("video_url_not_found");
        }

        videoUrl = videoUrl.replace(/&amp;/g, '&');

        const title = $('meta[property="og:title"]').attr('content') || "标题未知";
        const desc = $('meta[property="og:description"]').attr('content') || "";
        const cover = $('meta[property="og:image"]').attr('content') || "";

        const childItems = [];
        $('.home-rows-videos-div a[href*="/watch?v="]').each((i, el) => {
            if (i >= 10) return false;

            const $a = $(el);
            let recLink = $a.attr('href');
            if (!recLink) return;
            if (!recLink.startsWith('http')) {
                recLink = BASE_URL + (recLink.startsWith('/') ? '' : '/') + recLink;
            }

            const $img = $a.find('img').first();
            let recPoster = $img.attr('data-src') || $img.attr('src') || "";
            recPoster = normalizeImageUrl(recPoster);

            let recTitle = $a.find('.home-rows-videos-title, [class*="title"]').first().text().trim();
            if (!recTitle) recTitle = $img.attr('alt') || "相关视频";

            childItems.push({
                id: recLink,
                type: "url",
                title: recTitle,
                posterPath: recPoster,
                backdropPath: recPoster,
                mediaType: "movie",
                link: recLink
            });
        });

        return {
            id: link,
            type: "detail",
            videoUrl: videoUrl,
            title: title,
            description: desc,
            posterPath: normalizeImageUrl(cover),
            backdropPath: normalizeImageUrl(cover),
            mediaType: "movie",
            link: link,
            childItems: childItems,
            headers: getCommonHeaders()
        };

    } catch (error) {
        let errorMsg = "无法加载视频，请重试。";
        if (error.message === "video_url_not_found") {
            errorMsg = "未找到视频地址，可能需登录或该视频已失效。";
        }
        return {
            id: link,
            type: "detail",
            videoUrl: link, 
            title: "加载失败",
            description: errorMsg,
            posterPath: "",
            mediaType: "movie",
            link: link
        };
    }
}