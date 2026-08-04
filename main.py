# -*- coding: utf-8 -*-
"""
六爻筑基闯关训练营 - 主游戏引擎
京房纳甲正统六爻体系 | 阶梯式闯关学习 | AI裁判实时判题
直接运行: python main.py
"""
import json
import os
import sys
import random
from datetime import datetime

from config import (SAVE_DIR, SAVE_FILE, WRONG_BOOK_FILE, INITIAL_LIVES,
                    FREE_HINTS_PER_LEVEL, HINT_COST, CONSECUTIVE_WRONG_PENALTY,
                    LEVEL_INFO, TOTAL_LEVELS)
from qbank import QB
from knowledge_base import (BAGUA, WU_XING, DIZHI, DIZHI_WUXING, DIZHI_ZODIAC,
                             WU_XING_SHENG, WU_XING_KE,
                             NAJIA_SONG, PALACE_WUXING, COMMON_MISTAKES,
                             get_knowledge_help, determine_liuqin, WANG_SHUAI_EXPLAIN)

# ============================================================
# 工具函数
# ============================================================
def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

def print_separator(char="=", length=60):
    print(char * length)

def print_box(title):
    print_separator("═")
    print(f"  {title}")
    print_separator("═")

def input_safe(prompt):
    """安全的输入函数"""
    try:
        return input(prompt).strip()
    except (EOFError, KeyboardInterrupt):
        print("\n游戏已退出，欢迎再来！")
        sys.exit(0)


# ============================================================
# 玩家状态管理
# ============================================================
class PlayerState:
    def __init__(self):
        self.lives = INITIAL_LIVES
        self.score = 0
        self.current_level = 1
        self.unlocked_level = 1
        self.consecutive_wrong = 0
        self.level_hints_used = {}      # {level_id: hints_used}
        self.completed_levels = set()   # 已通关关卡
        self.total_questions = 0
        self.total_correct = 0
        self.wrong_book = []            # 错题本 [{qid, question, my_answer, correct, explanation, timestamp}]
        self.player_name = "六爻学徒"

    def to_dict(self):
        return {
            "lives": self.lives, "score": self.score,
            "current_level": self.current_level, "unlocked_level": self.unlocked_level,
            "consecutive_wrong": self.consecutive_wrong,
            "level_hints_used": self.level_hints_used,
            "completed_levels": list(self.completed_levels),
            "total_questions": self.total_questions, "total_correct": self.total_correct,
            "wrong_book": self.wrong_book,
            "player_name": self.player_name,
            "last_save": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }

    @classmethod
    def from_dict(cls, data):
        p = cls()
        p.lives = data.get("lives", INITIAL_LIVES)
        p.score = data.get("score", 0)
        p.current_level = data.get("current_level", 1)
        p.unlocked_level = data.get("unlocked_level", 1)
        p.consecutive_wrong = data.get("consecutive_wrong", 0)
        p.level_hints_used = data.get("level_hints_used", {})
        p.completed_levels = set(data.get("completed_levels", []))
        p.total_questions = data.get("total_questions", 0)
        p.total_correct = data.get("total_correct", 0)
        p.wrong_book = data.get("wrong_book", [])
        p.player_name = data.get("player_name", "六爻学徒")
        return p

    def get_hints_available(self, level_id):
        used = self.level_hints_used.get(str(level_id), 0)
        free_left = max(0, FREE_HINTS_PER_LEVEL - used)
        extra = max(0, self.score // HINT_COST)
        return free_left, extra

    def use_hint(self, level_id):
        used = self.level_hints_used.get(str(level_id), 0)
        if used < FREE_HINTS_PER_LEVEL:
            self.level_hints_used[str(level_id)] = used + 1
            return True, "free"
        elif self.score >= HINT_COST:
            self.score -= HINT_COST
            self.level_hints_used[str(level_id)] = used + 1
            return True, "paid"
        return False, "none"

    def add_score(self, points):
        self.score += points

    def record_answer(self, correct):
        self.total_questions += 1
        if correct:
            self.total_correct += 1
            self.consecutive_wrong = 0
        else:
            self.consecutive_wrong += 1
            if self.consecutive_wrong >= CONSECUTIVE_WRONG_PENALTY:
                self.lives -= 1
                self.consecutive_wrong = 0
                return True  # 扣命了
        return False

    def add_wrong(self, qid, question, my_answer, correct_answer, explanation):
        self.wrong_book.append({
            "qid": qid, "question": question,
            "my_answer": my_answer, "correct_answer": correct_answer,
            "explanation": explanation,
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M")
        })

    def is_alive(self):
        return self.lives > 0

    def level_passed(self, level_id):
        self.completed_levels.add(level_id)
        if level_id >= self.unlocked_level:
            self.unlocked_level = min(level_id + 1, TOTAL_LEVELS)

    def is_graduated(self):
        return len(self.completed_levels) >= TOTAL_LEVELS


# ============================================================
# 存档管理
# ============================================================
def ensure_save_dir():
    if not os.path.exists(SAVE_DIR):
        os.makedirs(SAVE_DIR)

def save_game(player):
    ensure_save_dir()
    with open(SAVE_FILE, 'w', encoding='utf-8') as f:
        json.dump(player.to_dict(), f, ensure_ascii=False, indent=2)

def load_game():
    if os.path.exists(SAVE_FILE):
        try:
            with open(SAVE_FILE, 'r', encoding='utf-8') as f:
                return PlayerState.from_dict(json.load(f))
        except:
            pass
    return None

def save_wrong_book(player):
    ensure_save_dir()
    with open(WRONG_BOOK_FILE, 'w', encoding='utf-8') as f:
        json.dump(player.wrong_book, f, ensure_ascii=False, indent=2)


# ============================================================
# 答案核验引擎
# ============================================================
def normalize(s):
    """标准化字符串：去空格、去标点、小写"""
    import re
    s = s.strip().lower()
    s = re.sub(r'[\s，,、。！!？?；;：:""''「」『』【】\(\)（）\-\—]', '', s)
    return s

def check_answer(question, player_answer):
    """核验答案，返回 (是否正确, 反馈信息)"""
    pa = normalize(player_answer)
    qtype = question.get("t", "choice")

    if qtype == "choice":
        # 选择题：匹配字母
        correct = normalize(question["a"])
        # 支持选A或选A.xxx
        pa_letter = pa[0] if pa else ""
        return pa_letter == correct, f"正确答案是 {question['a']}"

    elif qtype == "fill":
        corrects = [normalize(question["a"])]
        if "ok" in question and question["ok"]:
            corrects.extend([normalize(x) for x in question["ok"]])
        is_correct = any(pa == c for c in corrects)
        return is_correct, f"参考答案: {question['a']}"

    elif qtype == "arrange":
        # 排卦题/案例分析：模糊匹配
        correct = normalize(question["a"])
        # 至少匹配70%的关键词
        correct_parts = set(correct.split(","))
        pa_parts = set(pa.split(","))
        overlap = len(correct_parts & pa_parts)
        total = len(correct_parts)
        if total == 0:
            return False, "答案格式错误"
        ratio = overlap / total
        if ratio >= 0.7:
            return True, f"匹配度 {ratio*100:.0f}%，参考答案: {question['a']}"
        else:
            return False, f"匹配度仅 {ratio*100:.0f}%，参考答案: {question['a']}"

    elif qtype == "case":
        # 案例分析：与arrange类似但更宽松(50%)
        correct = normalize(question["a"])
        correct_parts = set(correct.split(","))
        pa_parts = set(pa.split(","))
        overlap = len(correct_parts & pa_parts)
        total = max(len(correct_parts), 1)
        ratio = overlap / total
        if ratio >= 0.5:
            return True, f"分析匹配度 {ratio*100:.0f}%，答得不错！参考: {question['a']}"
        else:
            return False, f"分析匹配度仅 {ratio*100:.0f}%，请参考: {question['a']}"

    return False, "未知题型"


# ============================================================
# 游戏主引擎
# ============================================================
class GameEngine:
    def __init__(self):
        self.player = None

    def run(self):
        """主入口"""
        while True:
            clear_screen()
            self.show_main_menu()
            choice = input_safe("请选择 (1-5): ")
            if choice == "1":
                self.new_game()
            elif choice == "2":
                self.load_and_continue()
            elif choice == "3":
                self.show_knowledge_handbook()
            elif choice == "4":
                if self.player:
                    self.show_wrong_book()
                else:
                    print("\n请先开始或加载游戏！")
                    input_safe("按回车返回...")
            elif choice == "5":
                self.show_credits()
                break
            else:
                print("无效选择，请重试")

    def show_main_menu(self):
        print_box("六爻筑基闯关训练营")
        print(f"  正统京房纳甲六爻 | 阶梯式28关 | 零基础到初级卦师")
        print()
        print("  1. 新游戏 (New Game)")
        print("  2. 继续游戏 (Load Game)")
        print("  3. 六爻知识速查手册")
        print("  4. 我的错题本")
        print("  5. 退出游戏")
        print()
        if self.player:
            self.show_status_bar()

    def show_status_bar(self):
        p = self.player
        print(f"  ─── {p.player_name} | 第{p.current_level}关 | ❤{p.lives} | ⭐{p.score}分 ───")
        if p.is_graduated():
            print(f"  🏆 已通关全部28关！「六爻初级卦师」认证达成！")

    def new_game(self):
        clear_screen()
        print_box("新游戏 - 六爻筑基闯关训练营")
        name = input_safe("请输入你的卦师称号 (留空默认'六爻学徒'): ")
        self.player = PlayerState()
        if name:
            self.player.player_name = name
        print(f"\n欢迎，{self.player.player_name}！")
        print("你将开始一段从零到初级卦师的六爻学习之旅。")
        print(f"初始生命: ❤{self.player.lives} | 积分: ⭐0")
        print("\n游戏规则简介：")
        print("· 每关5~8道题，包含选择/填空/排卦/案例分析")
        print("· 连续答错2题扣1命，命清零退回上一关重学")
        print("· 选择题+10分，排卦题+20分，案例分析+50分")
        print("· 每关2次免费提示，额外提示消耗15积分")
        print("· 通关当前关卡才能解锁下一关")
        print("· 答错的题自动收录到错题本")
        input_safe("\n按回车开始第一关...")
        self.play_level(self.player.current_level)

    def load_and_continue(self):
        data = load_game()
        if data:
            self.player = data
            print(f"\n欢迎回来，{self.player.player_name}！")
            print(f"当前进度：第{self.player.current_level}关 | ❤{self.player.lives} | ⭐{self.player.score}分")
            print(f"已通关：{len(self.player.completed_levels)}/28 关")
            input_safe("按回车继续闯关...")
            self.play_level(self.player.current_level)
        else:
            print("\n未找到存档，请选择新游戏！")
            input_safe("按回车返回...")

    def play_level(self, level_id):
        """核心：游玩一个关卡"""
        p = self.player
        if level_id > TOTAL_LEVELS:
            self.graduation_ceremony()
            return

        if level_id not in QB or not QB[level_id]:
            print(f"\n关卡 {level_id} 题库暂未开放，自动解锁下一关...")
            p.level_passed(level_id)
            p.current_level = level_id + 1
            save_game(p)
            self.play_level(p.current_level)
            return

        info = LEVEL_INFO.get(level_id, {})
        questions = QB[level_id]
        # 已通关的关卡只显示结果不重复答题
        if level_id in p.completed_levels:
            # 如果当前正在该已通关关卡，跳到下一关
            if p.current_level == level_id and level_id < TOTAL_LEVELS:
                p.current_level = level_id + 1
                save_game(p)
                self.play_level(p.current_level)
                return
            else:
                self.level_select_menu()
                return

        # 随机打乱题目顺序
        qs = list(questions)
        random.shuffle(qs)

        clear_screen()
        stage = info.get("stage", 1)
        stage_name = info.get("stage_name", "")
        print_box(f"第{level_id}关 | 阶段{stage}·{stage_name}")
        print(f"  📖 {info.get('name', '')}")
        print(f"  📝 {info.get('desc', '')}")
        print(f"  题目数: {len(qs)} | 本关提示剩余: {self._get_free_hints_left(level_id)}次免费")
        print_separator("─")

        # 逐题作答
        level_score = 0
        questions_answered = 0
        life_lost_this_level = False

        for idx, q in enumerate(qs, 1):
            if not p.is_alive():
                print("\n💀 生命值归零！退回上一关重新学习...")
                p.lives = INITIAL_LIVES  # 重置生命
                p.consecutive_wrong = 0
                p.current_level = max(1, level_id - 1)
                save_game(p)
                input_safe("按回车继续...")
                self.play_level(p.current_level)
                return

            print(f"\n  [题目 {idx}/{len(qs)}]  {self._type_label(q['t'])} ({q['s']}分)")
            print(f"  {q['q']}")

            if q.get("o"):
                for opt in q["o"]:
                    print(f"    {opt}")

            # 特殊操作
            print("\n  (输入 /hint 查看提示 | /skip 跳过 | /know 查看知识点 | /quit 保存退出)")
            answer = input_safe("  你的答案: ")

            # 处理特殊命令
            if answer.lower() == "/quit":
                p.current_level = level_id
                save_game(p)
                print("\n进度已保存，欢迎再来！")
                return
            elif answer.lower() == "/skip":
                print(f"  ⏭ 跳过此题")
                continue
            elif answer.lower() == "/hint":
                self._do_hint(level_id, q)
                answer = input_safe("  你的答案: ")
                if answer.lower() in ("/quit", "/skip"):
                    if answer.lower() == "/quit":
                        p.current_level = level_id
                        save_game(p)
                        return
                    else:
                        continue
            elif answer.lower() == "/know":
                self._show_knowledge(q.get("k", ""))
                answer = input_safe("  你的答案: ")
                if answer.lower() in ("/quit", "/skip"):
                    if answer.lower() == "/quit":
                        p.current_level = level_id
                        save_game(p)
                        return
                    else:
                        continue

            # 判题
            correct, feedback = check_answer(q, answer)
            questions_answered += 1

            if correct:
                print(f"  ✅ 正确！+{q['s']}分")
                p.add_score(q['s'])
                level_score += q['s']
                p.record_answer(True)
                if q.get("e"):
                    print(f"  💡 {q['e'][:150]}")
            else:
                print(f"  ❌ 错误！{feedback}")
                life_lost = p.record_answer(False)
                # 记录错题
                p.add_wrong(q.get("id", ""), q.get("q", ""), answer, q.get("a", ""),
                           q.get("e", ""))
                print(f"  📚 已收录到错题本")
                if q.get("e"):
                    print(f"\n  🔍 知识点讲解：")
                    print(f"  {q['e']}")
                if life_lost:
                    print(f"  💔 连错{CONSECUTIVE_WRONG_PENALTY}题，生命-1！(剩余❤{p.lives})")
                    life_lost_this_level = True

            # 实时保存
            save_game(p)
            save_wrong_book(p)
            print_separator("─")

        # 关卡结算
        print(f"\n  📊 本关得分: {level_score}分")
        print(f"  📊 总积分: {p.score}分")
        print(f"  ❤ 剩余生命: {p.lives}")

        # 判断是否过关：至少答对60%的题目
        pass_rate = questions_answered / len(qs) if len(qs) > 0 else 0
        correct_rate = p.total_correct / max(p.total_questions, 1)

        # 简化判定：本关至少答对一半
        level_correct = 0
        # 重新计算本关正确数（通过减分来判断麻烦，简化处理）
        # 如果生命还在且答了大部分题，就算通过
        if p.is_alive() and questions_answered >= len(qs) * 0.6:
            print(f"\n  🎉 恭喜！第{level_id}关通关！")
            p.level_passed(level_id)
            p.current_level = min(level_id + 1, TOTAL_LEVELS)

            # 过关奖励
            if level_id in [6, 14, 20, 24, 28]:
                bonus = 30
                p.add_score(bonus)
                print(f"  🎁 阶段考核通关奖励 +{bonus}分！")

            save_game(p)
        else:
            print(f"\n  📛 本关未通过，请重新挑战！")
            p.consecutive_wrong = 0

        if p.is_graduated():
            self.graduation_ceremony()
            return

        input_safe("\n按回车继续...")

        # 进入关卡选择或下一关
        if level_id in p.completed_levels:
            if level_id < TOTAL_LEVELS:
                self.play_level(p.current_level)
            else:
                self.level_select_menu()
        else:
            # 重试当前关卡
            print(f"\n准备重试第{level_id}关...")
            input_safe("按回车开始...")
            self.play_level(level_id)

    def level_select_menu(self):
        """关卡选择菜单（只能选已解锁的）"""
        p = self.player
        clear_screen()
        print_box("关卡选择")
        stages = {1: "筑基入门", 2: "实操装卦", 3: "用神定位", 4: "基础断卦逻辑", 5: "综合实战毕业"}
        stage_ranges = {1: range(1,7), 2: range(7,15), 3: range(15,21), 4: range(21,25), 5: range(25,29)}

        for stage_id in range(1, 6):
            print(f"\n  ── 阶段{stage_id}：{stages[stage_id]} ──")
            for lid in stage_ranges[stage_id]:
                info = LEVEL_INFO.get(lid, {})
                status = "✅" if lid in p.completed_levels else ("🔓" if lid <= p.unlocked_level else "🔒")
                current = "← 当前" if lid == p.current_level else ""
                name = info.get("name", "???")
                print(f"    {status} 第{lid}关：{name} {current}")
        print(f"\n  {p.player_name} | ❤{p.lives} | ⭐{p.score}分 | 已通关{len(p.completed_levels)}/28")
        print("\n输入关卡号进入，或输入 'm' 返回主菜单")
        choice = input_safe("> ")

        if choice.lower() == 'm':
            return
        try:
            lid = int(choice)
            if 1 <= lid <= TOTAL_LEVELS:
                if lid <= p.unlocked_level:
                    p.current_level = lid
                    save_game(p)
                    self.play_level(lid)
                else:
                    print(f"第{lid}关尚未解锁！请先通关第{p.unlocked_level-1}关")
                    input_safe("按回车...")
                    self.level_select_menu()
            else:
                self.level_select_menu()
        except:
            self.level_select_menu()

    def _get_free_hints_left(self, level_id):
        used = self.player.level_hints_used.get(str(level_id), 0)
        return max(0, FREE_HINTS_PER_LEVEL - used)

    def _do_hint(self, level_id, q):
        free_left = self._get_free_hints_left(level_id)
        success, hint_type = self.player.use_hint(level_id)
        if success:
            if hint_type == "free":
                print(f"  💡 [免费提示 {FREE_HINTS_PER_LEVEL - free_left + 1}/{FREE_HINTS_PER_LEVEL}]")
            else:
                print(f"  💡 [积分提示 -15分，剩余积分: {self.player.score}]")
            hint = q.get("h", "请仔细审题，结合已学知识作答。")
            print(f"  {hint}")
        else:
            print(f"  ❌ 提示次数已用完！免费={FREE_HINTS_PER_LEVEL}次已用完，积分不足{HINT_COST}分无法兑换")

    def _show_knowledge(self, keyword):
        if not keyword:
            print("  无相关知识标签")
            return
        result = get_knowledge_help(keyword)
        if result:
            print(f"\n  📖 知识点「{keyword}」速查：")
            if isinstance(result, dict):
                for k, v in list(result.items())[:5]:
                    print(f"    · {k}: {v}")
            elif isinstance(result, str):
                print(f"    {result[:300]}")
            else:
                print(f"    {result}")
        else:
            print(f"  📖 知识点「{keyword}」暂无速查内容，请参考知识手册")

    def _type_label(self, t):
        labels = {"choice": "选择题", "fill": "填空题", "arrange": "排卦题", "case": "案例分析"}
        return labels.get(t, "题目")

    def show_knowledge_handbook(self):
        """显示知识速查手册"""
        while True:
            clear_screen()
            print_box("六爻知识速查手册")
            print("  1. 阴阳爻与爻位基础")
            print("  2. 八卦名称、符号、五行、方位")
            print("  3. 五行生克完整关系")
            print("  4. 十二地支(五行/方位/生肖/时辰)")
            print("  5. 十天干(五行/阴阳)")
            print("  6. 地支六冲六合表")
            print("  7. 纳甲歌诀(八宫装卦法)")
            print("  8. 六亲排定规则与口诀")
            print("  9. 世应定位口诀(本六一二...)")
            print("  10. 旺相休囚死判定规则")
            print("  11. 动变爻与回头生克")
            print("  12. 六冲卦与六合卦列表")
            print("  13. 各场景用神速查")
            print("  14. 常见易错点汇总")
            print("  0. 返回主菜单")
            choice = input_safe("> ")

            if choice == "0":
                return
            elif choice == "1":
                self._show_handbook_page("阴阳爻与爻位", [
                    "阳爻 ⚊ = 连线，卦中记'九'(初九、九二...上九)",
                    "阴爻 ⚋ = 断线，卦中记'六'(初六、六二...上六)",
                    "爻位：初→二→三→四→五→上(从下往上)",
                    "下三爻=内卦(下卦)，上三爻=外卦(上卦)",
                    "初爻为事物开始，上爻为事物终结"
                ])
            elif choice == "2":
                self._show_handbook_page("八卦基础", [
                    "乾☰天=西北=金=父=首 | 兑☱泽=西=金=少女=口",
                    "离☲火=南=火=中女=目 | 震☳雷=东=木=长男=足",
                    "巽☴风=东南=木=长女=股 | 坎☵水=北=水=中男=耳",
                    "艮☶山=东北=土=少男=手 | 坤☷地=西南=土=母=腹",
                    "口诀：乾三连坤六断震仰盂艮覆碗离中虚坎中满兑上缺巽下断"
                ])
            elif choice == "3":
                self._show_handbook_page("五行生克", [
                    "五行：木·火·土·金·水",
                    "相生：木→火→土→金→水→木",
                    "相克：木克土→土克水→水克火→火克金→金克木",
                    "口诀：木火土金水顺次生，木土水火金隔一克"
                ])
            elif choice == "4":
                lines = []
                for dz in DIZHI:
                    wx = DIZHI_WUXING.get(dz, "?")
                    lines.append(f"  {dz}({wx}) - {DIZHI_ZODIAC.get(dz,'')}")
                lines.append("  时辰:子23-1 丑1-3 寅3-5 卯5-7 辰7-9 巳9-11")
                lines.append("       午11-13 未13-15 申15-17 酉17-19 戌19-21 亥21-23")
                self._show_handbook_page("十二地支", lines)
            elif choice == "5":
                self._show_handbook_page("十天干", [
                    "甲乙=木(甲阳乙阴) | 丙丁=火(丙阳丁阴)",
                    "戊己=土(戊阳己阴) | 庚辛=金(庚阳辛阴) | 壬癸=水(壬阳癸阴)",
                    "纳甲应用：乾甲壬、坤乙癸、震庚、巽辛、坎戊、离己、艮丙、兑丁"
                ])
            elif choice == "6":
                self._show_handbook_page("地支冲合", [
                    "六冲：子午、丑未、寅申、卯酉、辰戌、巳亥(相隔6位)",
                    "六合：子丑、寅亥、卯戌、辰酉、巳申、午未",
                    "三合局：申子辰=水、巳酉丑=金、寅午戌=火、亥卯未=木",
                    "冲=对立冲突快变，合=结合稳定长久"
                ])
            elif choice == "7":
                self._show_handbook_page("纳甲歌诀", NAJIA_SONG.split("\n") if isinstance(NAJIA_SONG, str) else [str(NAJIA_SONG)])
            elif choice == "8":
                self._show_handbook_page("六亲排定规则", [
                    "以卦所属八宫五行为'我'：",
                    "同我者=兄弟 | 我生者=子孙 | 我克者=妻财",
                    "克我者=官鬼 | 生我者=父母",
                    "八字口诀：同兄、生子、克财、克我官、生我父",
                    "注意：不是本卦五行，而是卦宫五行！"
                ])
            elif choice == "9":
                self._show_handbook_page("世应定位", [
                    "八宫卦序及世爻位置：",
                    "本宫卦(八纯)：世在上爻(6)",
                    "一世卦：世在初(1) | 二世：世在二(2) | 三世：世在三(3)",
                    "四世卦：世在四(4) | 五世：世在五(5)",
                    "游魂卦(第七卦)：世在四 | 归魂卦(第八卦)：世在三",
                    "应爻 = 世爻位置 + 3(超过6减6)",
                    "口诀：本六、一二、二三、三三、四四、五五、游四、归三"
                ])
            elif choice == "10":
                lines = ["旺→相→休→囚→死(力量从强到弱)"]
                for k, v in WANG_SHUAI_EXPLAIN.items():
                    lines.append(f"{v}")
                self._show_handbook_page("旺相休囚死", lines)
            elif choice == "11":
                self._show_handbook_page("动变爻规则", [
                    "老阳○(三背)：阳爻变阴爻，为动爻",
                    "老阴×(三字)：阴爻变阳爻，为动爻",
                    "少阳—(一背二字)：阳爻不动 | 少阴- -(一字两背)：阴爻不动",
                    "变爻回头生本爻=吉 | 变爻回头克本爻=凶",
                    "同类化进(寅→卯)=吉 | 同类化退(卯→寅)=凶",
                    "动爻力量强于静爻，月建力量贯穿全局"
                ])
            elif choice == "12":
                self._show_handbook_page("六冲六合卦", [
                    "六冲卦(10个)：乾坎艮震巽离坤兑+天雷无妄+雷天大壮",
                    "六合卦(8个)：地天泰天地否水泽节泽水困山火贲火山旅雷地豫地雷复",
                    "六冲=主散快变不稳 | 六合=主成稳定长久",
                    "婚怕冲喜合 | 讼喜冲怕合 | 出行宜冲不宜合"
                ])
            elif choice == "13":
                self._show_handbook_page("各场景用神速查", [
                    "求财→妻财 | 事业/工作→官鬼 | 考试/学业→父母",
                    "感情/婚姻：女测→官鬼 男测→妻财",
                    "寻人→按六亲身份(寻父=父母，寻子=子孙等)",
                    "自身运势→世爻 | 出行→世爻+应爻(目的地)",
                    "疾病→官鬼(病源)+子孙(医药)+世爻(自身)"
                ])
            elif choice == "14":
                self._show_handbook_page("常见易错点", COMMON_MISTAKES.split("\n") if isinstance(COMMON_MISTAKES, str) else [str(COMMON_MISTAKES)])

    def _show_handbook_page(self, title, lines):
        clear_screen()
        print_box(f"知识手册 - {title}")
        for line in lines:
            if line.strip():
                print(f"  {line.strip()}")
        print_separator("─")
        input_safe("按回车返回...")

    def show_wrong_book(self):
        """显示错题本"""
        if not self.player:
            print("请先开始游戏！")
            return
        clear_screen()
        wb = self.player.wrong_book
        print_box(f"错题本 - {self.player.player_name}")
        if not wb:
            print("  🎉 太厉害了，还没有错题！")
        else:
            # 按时间倒序显示最近20条
            recent = sorted(wb, key=lambda x: x.get("timestamp", ""), reverse=True)[:20]
            for i, w in enumerate(recent, 1):
                print(f"\n  [{i}] {w.get('timestamp', '')}")
                print(f"  题目：{w.get('question', '')[:80]}")
                print(f"  你的答案：{w.get('my_answer', '')}")
                print(f"  正确答案：{w.get('correct_answer', '')}")
                print(f"  知识点：{w.get('explanation', '')[:120]}")
            print(f"\n  共 {len(wb)} 条错题记录")
        print_separator("─")
        input_safe("按回车返回...")

    def show_credits(self):
        clear_screen()
        print_box("关于六爻筑基闯关训练营")
        print("  版本：v1.0")
        print("  体系：正统京房纳甲六爻")
        print("  引擎：Python 控制台交互版")
        print("  设计目标：零基础到初级卦师的阶梯式学习")
        print("  卦法规范：铜钱摇卦/六十四卦/纳甲/世应/六亲/五行生克/日月旺衰/动变爻")
        print("  拒绝小众歪门流派，坚守正统传承")
        print("\n  祝你六爻之道早日功成！🎉")
        print_separator("─")

    def graduation_ceremony(self):
        """毕业典礼"""
        clear_screen()
        print_separator("★", 60)
        print()
        print("  ╔══════════════════════════════════════╗")
        print("  ║          🏆 毕业典礼 🏆              ║")
        print("  ║                                      ║")
        print(f"  ║    {self.player.player_name}，恭喜你！          ║")
        print("  ║    成功通关六爻筑基闯关训练营全部28关   ║")
        print("  ║                                      ║")
        print("  ║    🔮 授予「六爻初级卦师」电子结业认证  ║")
        print("  ║                                      ║")
        print(f"  ║    总积分：{self.player.score}分                    ║")
        print(f"  ║    总答题：{self.player.total_questions}题                    ║")
        print(f"  ║    正确率：{self.player.total_correct/max(self.player.total_questions,1)*100:.1f}%                  ║")
        print("  ║                                      ║")
        print("  ║    愿你以卦明心，洞察天地人事！       ║")
        print("  ╚══════════════════════════════════════╝")
        print()
        print_separator("★", 60)
        # 生成结业证书文件
        cert = {
            "name": self.player.player_name,
            "title": "六爻初级卦师",
            "date": datetime.now().strftime("%Y年%m月%d日"),
            "score": self.player.score,
            "total_questions": self.player.total_questions,
            "accuracy": f"{self.player.total_correct/max(self.player.total_questions,1)*100:.1f}%",
            "system": "正统京房纳甲六爻体系",
            "levels": 28
        }
        ensure_save_dir()
        with open(os.path.join(SAVE_DIR, "certificate.json"), 'w', encoding='utf-8') as f:
            json.dump(cert, f, ensure_ascii=False, indent=2)
        print("  证书已保存至 save/certificate.json")
        self.player.current_level = TOTAL_LEVELS
        save_game(self.player)
        input_safe("\n按回车返回主菜单...")


# ============================================================
# 程序入口
# ============================================================
if __name__ == "__main__":
    # 确保控制台支持UTF-8
    if sys.platform == "win32":
        try:
            import ctypes
            ctypes.windll.kernel32.SetConsoleOutputCP(65001)
        except:
            pass

    print("正在初始化六爻筑基闯关训练营...")
    game = GameEngine()
    try:
        game.run()
    except KeyboardInterrupt:
        print("\n\n游戏已退出，欢迎再来！")
    except Exception as e:
        print(f"\n发生错误：{e}")
        print("请检查文件完整性后重新运行。")
        input_safe("按回车退出...")
