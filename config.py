# -*- coding: utf-8 -*-
"""六爻筑基闯关训练营 - 配置文件"""
import os
import json

SAVE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "save")
SAVE_FILE = os.path.join(SAVE_DIR, "progress.json")
WRONG_BOOK_FILE = os.path.join(SAVE_DIR, "wrong_book.json")

INITIAL_LIVES = 3
FREE_HINTS_PER_LEVEL = 2
HINT_COST = 15
CONSECUTIVE_WRONG_PENALTY = 2  # 连错2题扣1命

LEVEL_INFO = {
    1:  {"stage": 1, "stage_name": "筑基入门", "name": "阴阳爻识别", "desc": "认识六爻最基本单元——阴爻和阳爻，了解爻位的命名规则"},
    2:  {"stage": 1, "stage_name": "筑基入门", "name": "基础八卦", "desc": "学习八卦的名称、符号、五行属性及自然象征"},
    3:  {"stage": 1, "stage_name": "筑基入门", "name": "五行生克", "desc": "掌握五行相生相克的核心规律，这是六爻断卦的基石"},
    4:  {"stage": 1, "stage_name": "筑基入门", "name": "十二地支", "desc": "熟记十二地支及其五行属性、方位、生肖对应关系"},
    5:  {"stage": 1, "stage_name": "筑基入门", "name": "天干基础", "desc": "学习十天干的阴阳属性与五行分类"},
    6:  {"stage": 1, "stage_name": "筑基入门", "name": "地支冲合+阶段考核", "desc": "掌握地支六冲六合关系，综合复习第一阶段的全部知识"},
    7:  {"stage": 2, "stage_name": "实操装卦", "name": "模拟铜钱起卦", "desc": "学习铜钱摇卦法，掌握记录爻象的标准方法"},
    8:  {"stage": 2, "stage_name": "实操装卦", "name": "纳甲排地支", "desc": "学习纳甲歌诀，掌握六十四卦六爻排地支的方法"},
    9:  {"stage": 2, "stage_name": "实操装卦", "name": "定位世爻应爻", "desc": "学会在六十四卦中准确定位世爻和应爻的位置"},
    10: {"stage": 2, "stage_name": "实操装卦", "name": "排布六亲", "desc": "掌握六亲(兄弟/子孙/妻财/官鬼/父母)的排定规则"},
    11: {"stage": 2, "stage_name": "实操装卦", "name": "装配日月建旺衰", "desc": "学会确定月建日辰，判断各爻旺衰状态"},
    12: {"stage": 2, "stage_name": "实操装卦", "name": "旺衰判断进阶", "desc": "深入练习旺相休囚死的判定及其对断卦的影响"},
    13: {"stage": 2, "stage_name": "实操装卦", "name": "综合排卦练习", "desc": "综合运用纳甲、世应、六亲进行完整排卦练习"},
    14: {"stage": 2, "stage_name": "实操装卦", "name": "全流程排卦大考", "desc": "阶段大考：完整排出一个卦象全部元素(纳甲/世应/六亲/旺衰)"},
    15: {"stage": 3, "stage_name": "用神定位", "name": "求财用神定位", "desc": "学习求财占卜时如何准确定位用神(妻财爻)"},
    16: {"stage": 3, "stage_name": "用神定位", "name": "事业用神定位", "desc": "掌握事业/工作占卜的用神选取方法(官鬼爻)"},
    17: {"stage": 3, "stage_name": "用神定位", "name": "考试用神定位", "desc": "学习考试/学业占卜的用神选取(父母爻)"},
    18: {"stage": 3, "stage_name": "用神定位", "name": "感情用神定位", "desc": "感情婚姻占卜的用神选取，注意男女有别"},
    19: {"stage": 3, "stage_name": "用神定位", "name": "寻人用神定位", "desc": "寻人占卜时根据所寻人的身份选取对应六亲用神"},
    20: {"stage": 3, "stage_name": "用神定位", "name": "多用神分辨专项", "desc": "综合练习：同一个卦中识别多个不同场景的用神"},
    21: {"stage": 4, "stage_name": "基础断卦逻辑", "name": "旺相休囚判定", "desc": "根据不同月建判断用神的旺相休囚死状态"},
    22: {"stage": 4, "stage_name": "基础断卦逻辑", "name": "动爻生克优先级", "desc": "学习动爻之间的生克关系和判断优先级"},
    23: {"stage": 4, "stage_name": "基础断卦逻辑", "name": "变爻回头生克", "desc": "掌握动爻变化后，变爻对本爻的生克作用"},
    24: {"stage": 4, "stage_name": "基础断卦逻辑", "name": "六冲六合吉凶", "desc": "学会识别六冲卦和六合卦，理解其对吉凶的基本影响"},
    25: {"stage": 5, "stage_name": "综合实战毕业", "name": "寻人出行专项", "desc": "实际案例：运用六爻断卦分析寻人和出行的吉凶"},
    26: {"stage": 5, "stage_name": "综合实战毕业", "name": "财运专项案例", "desc": "实际案例：通过卦象分析财运走势和求财时机"},
    27: {"stage": 5, "stage_name": "综合实战毕业", "name": "事业考试专项", "desc": "实际案例：断卦分析事业发展和考试运势"},
    28: {"stage": 5, "stage_name": "综合实战毕业", "name": "终极综合卦例考核", "desc": "毕业大考：完整卦例全流程断卦，通过授予「六爻初级卦师」认证"},
}

TOTAL_LEVELS = 28
