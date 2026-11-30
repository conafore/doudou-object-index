const studioTemplates = [
  {
    "id": "P01",
    "name": "随身极简自带线移动电源",
    "image": "assets/studio-p01.webp",
    "zone": {
      "x": 40,
      "y": 52,
      "scale": 16,
      "rotate": -6
    }
  },
  {
    "id": "P03",
    "name": "搪胶毛绒声光互动包挂",
    "image": "assets/studio-p03.webp",
    "zone": {
      "x": 50,
      "y": 69,
      "scale": 18,
      "rotate": 0
    }
  },
  {
    "id": "P02",
    "name": "电子动态屏吧唧（赛博徽章）",
    "image": "assets/studio-p02.webp",
    "zone": {
      "x": 42,
      "y": 49,
      "scale": 30,
      "rotate": 0
    }
  },
  {
    "id": "P04",
    "name": "3D 多层立体 AR 金属冰箱贴",
    "image": "assets/studio-p04.webp",
    "zone": {
      "x": 50,
      "y": 50,
      "scale": 20,
      "rotate": 0
    }
  },
  {
    "id": "P05",
    "name": "3D 微缩造景贴纸书（立体叠叠乐）",
    "image": "assets/studio-p05.webp",
    "zone": {
      "x": 55,
      "y": 38,
      "scale": 20,
      "rotate": 12
    }
  },
  {
    "id": "P06",
    "name": "新中式青瓷香插与东方线香礼盒",
    "image": "assets/studio-p06.webp",
    "zone": {
      "x": 68,
      "y": 55,
      "scale": 16,
      "rotate": 0
    }
  },
  {
    "id": "P07",
    "name": "3D 立体纸雕光影文创夜灯",
    "image": "assets/studio-p07.webp",
    "zone": {
      "x": 50,
      "y": 48,
      "scale": 22,
      "rotate": 0
    }
  },
  {
    "id": "P08",
    "name": "极简透明开窗轻痛包（通勤托特）",
    "image": "assets/studio-p08.webp",
    "zone": {
      "x": 52,
      "y": 68,
      "scale": 24,
      "rotate": 0
    }
  },
  {
    "id": "P09",
    "name": "非遗景德镇珐琅彩极简主人杯",
    "image": "assets/studio-p09.webp",
    "zone": {
      "x": 50,
      "y": 54,
      "scale": 20,
      "rotate": 0
    }
  },
  {
    "id": "P10",
    "name": "非遗大漆漂漆团扇 DIY 体验盒",
    "image": "assets/studio-p10.webp",
    "zone": {
      "x": 50,
      "y": 38,
      "scale": 22,
      "rotate": 0
    }
  },
  {
    "id": "P11",
    "name": "原创 IP 搪胶植绒桌面盲盒摆件",
    "image": "assets/studio-p11.webp",
    "zone": {
      "x": 50,
      "y": 63,
      "scale": 18,
      "rotate": 0
    }
  },
  {
    "id": "P12",
    "name": "博物馆镂空黄铜珐琅文创书签",
    "image": "assets/studio-p12.webp",
    "zone": {
      "x": 44,
      "y": 50,
      "scale": 18,
      "rotate": -38
    }
  },
  {
    "id": "P13",
    "name": "博物馆山水重磅文创帆布包",
    "image": "assets/studio-p13.webp",
    "zone": {
      "x": 50,
      "y": 58,
      "scale": 24,
      "rotate": 0
    }
  },
  {
    "id": "P14",
    "name": "拼贴手账礼盒与套色印章",
    "image": "assets/studio-p14.webp",
    "zone": {
      "x": 45,
      "y": 45,
      "scale": 22,
      "rotate": -26
    }
  },
  {
    "id": "P15",
    "name": "城市地标高清透明打卡透卡",
    "image": "assets/studio-p15.webp",
    "zone": {
      "x": 52,
      "y": 48,
      "scale": 20,
      "rotate": -18
    }
  },
  {
    "id": "P16",
    "name": "国风青瓷文创随行保温杯",
    "image": "assets/studio-p16.webp",
    "zone": {
      "x": 49,
      "y": 52,
      "scale": 20,
      "rotate": 0
    }
  },
  {
    "id": "P17",
    "name": "3D 立体手撕纸雕日历便签",
    "image": "assets/studio-p17.webp",
    "zone": {
      "x": 50,
      "y": 24,
      "scale": 22,
      "rotate": 0
    }
  },
  {
    "id": "P18",
    "name": "非遗宋锦极简香囊挂件",
    "image": "assets/studio-p18.webp",
    "zone": {
      "x": 47,
      "y": 48,
      "scale": 18,
      "rotate": -18
    }
  },
  {
    "id": "P19",
    "name": "亚克力流沙流麻谷美展示砖",
    "image": "assets/studio-p19.webp",
    "zone": {
      "x": 50,
      "y": 50,
      "scale": 22,
      "rotate": 0
    }
  },
  {
    "id": "P20",
    "name": "NFC 碰一碰迷你黑胶唱片挂件",
    "image": "assets/studio-p20.webp",
    "zone": {
      "x": 47,
      "y": 51,
      "scale": 22,
      "rotate": 14
    }
  }
];
const studioStamps = [
  {
    "id": "eyes",
    "name": "眨眼双眸",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"160\" viewBox=\"0 0 120 80\" fill=\"none\"><path d=\"M16 26L38 35L18 45\" stroke=\"#111111\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"76\" cy=\"34\" r=\"22\" stroke=\"#111111\" stroke-width=\"6.5\" fill=\"#FFFFFF\"/><circle cx=\"71\" cy=\"34\" r=\"8.5\" fill=\"#111111\"/><path d=\"M34 58C45 68 63 68 74 57\" stroke=\"#111111\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "bolt",
    "name": "涂鸦闪电",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"240\" viewBox=\"0 0 100 120\" fill=\"none\"><path d=\"M58 8L18 62H48L38 112L82 54H52L58 8Z\" fill=\"#FFD000\" stroke=\"#111111\" stroke-width=\"5.5\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "wordmark",
    "name": "Dou&Dou",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"150\" viewBox=\"0 0 240 150\" fill=\"none\"><rect x=\"8\" y=\"16\" width=\"224\" height=\"118\" rx=\"22\" fill=\"#111111\"/><text x=\"120\" y=\"76\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"800\" font-size=\"44\" letter-spacing=\"-1\">Dou</text><text x=\"120\" y=\"114\" text-anchor=\"middle\" fill=\"#66C7E0\" font-family=\"Inter, Arial, sans-serif\" font-weight=\"700\" font-size=\"24\" letter-spacing=\"3\">&amp; DOU</text></svg>"
  },
  {
    "id": "heart",
    "name": "手绘爱心",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"0 0 100 100\" fill=\"none\"><path d=\"M50 86C50 86 14 62 14 35C14 21 24 12 36 12C43 12 48 16 50 21C52 16 57 12 64 12C76 12 86 21 86 35C86 62 50 86 50 86Z\" fill=\"#FE2C55\" stroke=\"#111111\" stroke-width=\"5.5\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "bag",
    "name": "文创袋标",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"0 0 100 100\" fill=\"none\"><path d=\"M24 34H76L82 86H18L24 34Z\" fill=\"#FFFFFF\" stroke=\"#111111\" stroke-width=\"5.5\" stroke-linejoin=\"round\"/><path d=\"M36 34V24C36 16 42 10 50 10C58 10 64 16 64 24V34\" stroke=\"#111111\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><path d=\"M40 52L60 72M60 52L40 72\" stroke=\"#66C7E0\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "bulb",
    "name": "灵感灯泡",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"220\" viewBox=\"0 0 100 110\" fill=\"none\"><path d=\"M50 22C33 22 23 34 25 50C26 60 34 65 36 74H64C66 65 74 60 75 50C77 34 67 22 50 22Z\" fill=\"#FFD000\" stroke=\"#111111\" stroke-width=\"5.2\" stroke-linejoin=\"round\"/><path d=\"M39 84H61M43 94H57\" stroke=\"#111111\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M50 6V13M16 24L22 29M84 24L78 29\" stroke=\"#111111\" stroke-width=\"4.8\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "crown",
    "name": "手绘王冠",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"220\" height=\"170\" viewBox=\"0 0 110 85\" fill=\"none\"><path d=\"M14 66L10 24L35 42L55 14L75 42L100 24L96 66C70 72 40 72 14 66Z\" fill=\"#FFD000\" stroke=\"#111111\" stroke-width=\"5.4\" stroke-linejoin=\"round\"/><circle cx=\"55\" cy=\"52\" r=\"5\" fill=\"#FE2C55\"/></svg>"
  },
  {
    "id": "camera",
    "name": "涂鸦相机",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"220\" height=\"180\" viewBox=\"0 0 110 90\" fill=\"none\"><path d=\"M14 30C14 24 19 20 25 20H35L41 10H69L75 20H85C91 20 96 24 96 30V72C96 78 91 82 85 82H25C19 82 14 78 14 72V30Z\" fill=\"#FFFFFF\" stroke=\"#111111\" stroke-width=\"5.2\" stroke-linejoin=\"round\"/><circle cx=\"55\" cy=\"51\" r=\"18\" fill=\"#66C7E0\" stroke=\"#111111\" stroke-width=\"5.2\"/><circle cx=\"82\" cy=\"32\" r=\"4.5\" fill=\"#FFD000\"/></svg>"
  },
  {
    "id": "sparkle",
    "name": "手绘星芒",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"0 0 100 100\" fill=\"none\"><path d=\"M44 10C46 34 58 46 82 48C58 50 46 62 44 86C42 62 30 50 6 48C30 46 42 34 44 10Z\" fill=\"#FFD000\" stroke=\"#111111\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M78 14C79 22 83 26 91 27C83 28 79 32 78 40C77 32 73 28 65 27C73 26 77 22 78 14Z\" fill=\"#66C7E0\" stroke=\"#111111\" stroke-width=\"4\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "smiley",
    "name": "治愈笑脸",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" viewBox=\"0 0 100 100\" fill=\"none\"><circle cx=\"50\" cy=\"50\" r=\"38\" fill=\"#FFFFFF\" stroke=\"#111111\" stroke-width=\"5.5\"/><circle cx=\"37\" cy=\"43\" r=\"5\" fill=\"#111111\"/><path d=\"M56 42C60 36 67 36 70 42\" stroke=\"#111111\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M35 60C42 70 58 70 65 60\" stroke=\"#111111\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><circle cx=\"27\" cy=\"54\" r=\"5\" fill=\"#FE2C55\" opacity=\"0.45\"/><circle cx=\"73\" cy=\"54\" r=\"5\" fill=\"#FE2C55\" opacity=\"0.45\"/></svg>"
  }
];
