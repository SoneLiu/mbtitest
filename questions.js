// MBTI测试题目数据
const mbtiQuestions = [
    // 第1-12题：E/I维度（外倾/内倾）
    {
        id: 1,
        text: "当你遇到新朋友时，你",
        optionA: "说话的时间与聆听的时间相当",
        optionB: "聆听的时间会比说话的时间多",
        dimension: "E/I",
        dimensionA: "E", // A选项对应外倾
        dimensionB: "I"  // B选项对应内倾
    },
    {
        id: 2,
        text: "下列哪一种是你的一般生活取向？",
        optionA: "只管做吧",
        optionB: "找出多种不同选择",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 3,
        text: "你喜欢自己的哪种性格？",
        optionA: "冷静而理性",
        optionB: "热情而体谅",
        dimension: "E/I",
        dimensionA: "I",
        dimensionB: "E"
    },
    {
        id: 4,
        text: "你擅长",
        optionA: "在有需要时间时同时协调进行多项工作",
        optionB: "专注在某一项工作上，直至把它完成为止",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 5,
        text: "你参与社交聚会时",
        optionA: "总是能认识新朋友",
        optionB: "只跟几个亲密挚友呆在一起",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 6,
        text: "当你尝试了解某些事情时，一般你会",
        optionA: "先要了解细节",
        optionB: "先了解整体情况，细节容后再谈",
        dimension: "E/I",
        dimensionA: "S", // 注意：这个维度可能是S/N
        dimensionB: "N"
    },
    {
        id: 7,
        text: "你对下列哪方面较感兴趣？",
        optionA: "知道别人的想法",
        optionB: "知道别人的感受",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 8,
        text: "你较喜欢下列哪个工作？",
        optionA: "能让你迅速和即时做出反应",
        optionB: "能让你定出目标，然后逐步达成目标的工作",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    {
        id: 9,
        text: "当我与友人尽兴后，我会",
        optionA: "感到精力充沛，并会继续追求这种欢娱",
        optionB: "感到疲累，觉得需要一些空间",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 10,
        text: "我较有兴趣知道",
        optionA: "别人的经历，例如他们做过什么？认识什么人？",
        optionB: "别人的计划和梦想，例如他们会往哪里去？憧憬什么？",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 11,
        text: "我擅长",
        optionA: "订出一些可行的计划",
        optionB: "促成别人同意一些计划，并衷力合作",
        dimension: "J/P",
        dimensionA: "J",
        dimensionB: "P"
    },
    {
        id: 12,
        text: "我会",
        optionA: "突然尝试做某些事，看看会有什么事情发生",
        optionB: "尝试做任何事前，都想事先知道可能有什么事情发生",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    // 第13-24题：S/N维度（感觉/直觉）
    {
        id: 13,
        text: "我经常",
        optionA: "边说话，边思考",
        optionB: "在说话前，通常会思考要说的话",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 14,
        text: "四周的实际环境对我很重要，而且会影响我的感受",
        optionA: "是的",
        optionB: "如果我喜欢所做的事情，气氛对我而言并不是那么重要",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 15,
        text: "我喜欢",
        optionA: "分析，心思缜密",
        optionB: "对人感兴趣，关心他们所发生的事",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 16,
        text: "即使已出计划，我也喜欢探讨其他新的方案",
        optionA: "是的",
        optionB: "一旦定出计划，我便希望能依计行事",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    {
        id: 17,
        text: "认识我的人，一般都知道什么对我来说是重要的",
        optionA: "是的",
        optionB: "除了我感觉亲近的人，我不会对人说出什么对我来说是重要的",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 18,
        text: "如果我喜欢某种活动，我会经常进行这种活动",
        optionA: "是的",
        optionB: "我一旦熟悉某种活动后，便希望转而尝试其它新的活动",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 19,
        text: "当我作决定的时候，我更多地考虑正反两面的观点，并且会推理与质证",
        optionA: "是的",
        optionB: "当我作决定的时候，我会更多地了解其他人的想法，并希望能够达成共识",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 20,
        text: "当我专注做某件事情时，需要不时停下来休息",
        optionA: "是的",
        optionB: "当我专注做某件事情时，不希望受到任何干扰",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 21,
        text: "我独处太久，便会感到不安",
        optionA: "是的",
        optionB: "若没有足够的自处时间，我便会感到烦躁不安",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 22,
        text: "我对一些没有实际用途的意念不感兴趣",
        optionA: "是的",
        optionB: "我喜欢意念本身，并享受想象意念的过程",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 23,
        text: "当进行谈判时，我依靠自己的知识和技巧",
        optionA: "是的",
        optionB: "当进行谈判时，我会拉拢其他人至同一阵线",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 24,
        text: "当你放假时，你多数会",
        optionA: "随遇而安，做当时想做的事",
        optionB: "为想做的事情订出时间表",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    // 第25-36题：T/F维度（思维/情感）
    {
        id: 25,
        text: "当你放假时，你多数会",
        optionA: "花多些时间与别人共度",
        optionB: "花多些时间自己阅读、散步或者发白日梦",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 26,
        text: "当你放假时，你多数会",
        optionA: "返回你喜欢的地方度假",
        optionB: "选择前往一些你从未到达的地方",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 27,
        text: "当你放假时，你多数会",
        optionA: "带着一些与工作或学校有关的事情",
        optionB: "处理一些对你重要的人际关系",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 28,
        text: "当你放假时，你多数会",
        optionA: "忘记平时发生的事情，专心享乐",
        optionB: "想着假期过后要准备的事情",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    {
        id: 29,
        text: "当你放假时，你多数会",
        optionA: "参观著名景点",
        optionB: "花时间逛博物馆和一些较为幽静的地方",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 30,
        text: "当你放假时，你多数会",
        optionA: "在喜欢的餐厅用膳",
        optionB: "尝试新的菜式",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 31,
        text: "别人认为我会公正处事，并且尊重他人",
        optionA: "是的",
        optionB: "别人相信在他们有需要时，我会在他们身边",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 32,
        text: "我通常",
        optionA: "随机应变",
        optionB: "按照计划行事",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    {
        id: 33,
        text: "我的性格更倾向于",
        optionA: "坦率",
        optionB: "深沉",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 34,
        text: "我更注重",
        optionA: "留意事实",
        optionB: "注重可能性",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 35,
        text: "我更喜欢被认为是",
        optionA: "知识广博",
        optionB: "善解人意",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 36,
        text: "我更容易",
        optionA: "适应转变",
        optionB: "处事井井有条",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    // 第37-48题：J/P维度（判断/知觉）
    {
        id: 37,
        text: "我的性格更倾向于",
        optionA: "爽朗",
        optionB: "沉稳",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 38,
        text: "我更倾向于",
        optionA: "实事求是",
        optionB: "富想象力",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 39,
        text: "我更喜欢",
        optionA: "询问实情",
        optionB: "探索感受",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 40,
        text: "我更倾向于",
        optionA: "不断接受新意见",
        optionB: "着眼达成目标",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    {
        id: 41,
        text: "我的性格更倾向于",
        optionA: "率直",
        optionB: "内敛",
        dimension: "E/I",
        dimensionA: "E",
        dimensionB: "I"
    },
    {
        id: 42,
        text: "我更注重",
        optionA: "实事求是",
        optionB: "具远大目光",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 43,
        text: "我更希望被认为是",
        optionA: "公正",
        optionB: "宽容",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 44,
        text: "我会倾向",
        optionA: "暂时放下不愉快的事情，直至有心情时才处理",
        optionB: "及时处理不愉快的事情，务求把它们抛诸脑后",
        dimension: "J/P",
        dimensionA: "P",
        dimensionB: "J"
    },
    {
        id: 45,
        text: "我更希望",
        optionA: "自己的工作被欣赏，即使你自己并不满意",
        optionB: "创造一些有长远价值的东西，但不一定需在别人知道是你做的",
        dimension: "T/F",
        dimensionA: "F",
        dimensionB: "T"
    },
    {
        id: 46,
        text: "我更喜欢",
        optionA: "在自己有兴趣的范畴，积累丰富的经验",
        optionB: "有各式各样不同的经验",
        dimension: "S/N",
        dimensionA: "S",
        dimensionB: "N"
    },
    {
        id: 47,
        text: "我认为",
        optionA: "感情用事的人较容易犯错",
        optionB: "逻辑思维会令人自以为是，因而容易犯错",
        dimension: "T/F",
        dimensionA: "T",
        dimensionB: "F"
    },
    {
        id: 48,
        text: "我相信",
        optionA: "犹豫不决必失败",
        optionB: "三思而后行",
        dimension: "J/P",
        dimensionA: "J",
        dimensionB: "P"
    }
];

// 性格类型描述
const personalityDescriptions = {
    "ISTJ": {
        name: "物流师型",
        description: "严肃、安静、通过专注和认真获得成功。实际、有序、注重事实、有逻辑、现实、可信赖。做事负责。"
    },
    "ISFJ": {
        name: "守护者型",
        description: "安静、友善、负责、认真。忠于职守、体贴他人、关心他人感受。努力创造有序和谐的工作和家庭环境。"
    },
    "INFJ": {
        name: "提倡者型",
        description: "寻求思想、关系、物质等之间的意义和联系。希望了解什么能够激励人，对人有很强的洞察力。"
    },
    "INTJ": {
        name: "建筑师型",
        description: "具有原创性的思想和强烈的内驱力，能实现自己的理想。在感兴趣的领域有很强的组织和实践能力。"
    },
    "ISTP": {
        name: "鉴赏家型",
        description: "灵活、忍耐力强，是个安静的观察者。有问题发生时能快速行动，找到实用的解决方法。"
    },
    "ISFP": {
        name: "探险家型",
        description: "安静、友好、敏感、和善。享受当前。喜欢有自己的空间，喜欢能按照自己的时间表工作。"
    },
    "INFP": {
        name: "调停者型",
        description: "理想主义，对于自己的价值观和自己觉得重要的人非常忠诚。希望外部生活和自己内心的价值观是统一的。"
    },
    "INTP": {
        name: "逻辑学家型",
        description: "对于自己感兴趣的任何事物都寻求找到合理的解释。喜欢理论性的和抽象的事物，热衷于思考而非社交活动。"
    },
    "ESTP": {
        name: "企业家型",
        description: "灵活、忍耐力强，实际，注重结果。觉得理论和抽象的解释非常无趣。喜欢积极地采取行动解决问题。"
    },
    "ESFP": {
        name: "表演者型",
        description: "外向、友好、接受力强。热爱生活、人类和物质上的享受。喜欢和别人一起将事情做成功。"
    },
    "ENFP": {
        name: "竞选者型",
        description: "热情洋溢、富有想象力。认为人生有很多的可能性。能很快地将事情和信息联系起来，然后很自信地根据自己的判断解决问题。"
    },
    "ENTP": {
        name: "辩论家型",
        description: "反应快、睿智，有激励别人的能力，警觉性强、直言不讳。在解决新的、具有挑战性的问题时机智而有策略。"
    },
    "ESTJ": {
        name: "总经理型",
        description: "实际、现实主义。果断，一旦下决心就会马上行动。善于将项目和人组织起来将事情完成，并尽可能用最有效率的方法得到结果。"
    },
    "ESFJ": {
        name: "执政官型",
        description: "热心肠、有责任心、合作。希望周边的环境温馨而和谐，并为此果断地执行。喜欢和他人一起精确并及时地完成任务。"
    },
    "ENFJ": {
        name: "主人公型",
        description: "热情、为他人着想、易感应、有责任心。非常注重他人的感情、需求和动机。善于发现他人的潜能，并希望能帮助他们实现。"
    },
    "ENTJ": {
        name: "指挥官型",
        description: "坦诚、果断，有天生的领导能力。能很快看到公司/组织程序和政策中的不合理性和低效能性，发展并实施有效和全面的系统来解决问题。"
    }
};

// 维度解释
const dimensionExplanations = {
    "E": {
        name: "外倾",
        description: "倾向于将注意力和精力投注在外部世界，从与人交往和行动中得到活力"
    },
    "I": {
        name: "内倾", 
        description: "倾向于关注内部世界，从对思想、回忆和情感的反思中得到活力"
    },
    "S": {
        name: "感觉",
        description: "倾向于关注通过感官获取的具体信息，注重细节，喜欢使用已知的技能"
    },
    "N": {
        name: "直觉",
        description: "倾向于关注事物的整体和发展变化趋势，重视想象力和独创力"
    },
    "T": {
        name: "思维",
        description: "倾向于通过逻辑分析和客观考虑做出决策，关注事情的逻辑关系"
    },
    "F": {
        name: "情感",
        description: "倾向于基于价值观做决策，考虑决策对他人的影响，追求和谐"
    },
    "J": {
        name: "判断",
        description: "倾向于喜欢有计划、有条理的生活方式，喜欢事情井然有序"
    },
    "P": {
        name: "知觉",
        description: "倾向于灵活、自发的生活方式，乐于保持开放性，适应变化"
    }
};