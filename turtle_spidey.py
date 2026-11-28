# 거미줄 거북이 게임
# 스페이스를 누르고 있으면 앞에 있는 나뭇가지에 거미줄을 건다
# 스페이스를 떼면 날아간다
# 바닥에 떨어지면 게임 오버

import turtle
import random
import math

# 화면
screen = turtle.Screen()
screen.title("Turtle Spidey")
screen.bgcolor("white")
screen.setup(800, 500)
screen.tracer(0)

# 거북이
player = turtle.Turtle()
player.shape("turtle")
player.color("green")
player.penup()

# 나뭇가지랑 거미줄 그리는 펜
pen = turtle.Turtle()
pen.hideturtle()
pen.penup()

# 점수 쓰는 펜
score_pen = turtle.Turtle()
score_pen.hideturtle()
score_pen.penup()

# 거북이 위치랑 속도
x = 0
y = 0
vx = 4
vy = 0
gravity = 0.4

# 거미줄 (처음엔 잡고 시작, 스페이스 한번 눌렀다 떼면 놓음)
holding = True
rope = -1       # 거미줄 건 나뭇가지 번호 (-1이면 안 건 거)
rope_len = 0

# 나뭇가지 [x, y]
branches = []
branches.append([60, 150])
last_x = 60
for i in range(8):
    last_x = last_x + random.randint(180, 280)
    branches.append([last_x, random.randint(80, 200)])

game_over = False


def press():
    global holding
    holding = True


def release():
    global holding
    holding = False


screen.onkeypress(press, "space")
screen.onkeyrelease(release, "space")
screen.listen()


def find_branch():
    # 앞에 있는 나뭇가지 중에 제일 가까운 거 찾기
    best = -1
    best_dist = 400
    for i in range(len(branches)):
        bx = branches[i][0]
        by = branches[i][1]
        if bx > x and by > y:
            dist = math.sqrt((bx - x) ** 2 + (by - y) ** 2)
            if dist < best_dist:
                best = i
                best_dist = dist
    return best


def play():
    global x, y, vx, vy, rope, rope_len, last_x, game_over

    # 거미줄 걸기 / 풀기
    if holding and rope == -1:
        rope = find_branch()
        if rope != -1:
            bx = branches[rope][0]
            by = branches[rope][1]
            rope_len = math.sqrt((bx - x) ** 2 + (by - y) ** 2)
    if not holding:
        rope = -1

    # 떨어지기
    vy = vy - gravity
    x = x + vx
    y = y + vy

    # 거미줄에 매달려 있으면 줄 길이보다 멀리 못 감
    if rope != -1:
        # 거미줄 조금씩 감기 (안 그러면 바닥에 닿음)
        if rope_len > 80:
            rope_len = rope_len - 1.5
        bx = branches[rope][0]
        by = branches[rope][1]
        dx = x - bx
        dy = y - by
        dist = math.sqrt(dx * dx + dy * dy)
        if dist > rope_len:
            x = bx + dx / dist * rope_len
            y = by + dy / dist * rope_len
            # 줄 바깥쪽으로 가는 속도 없애기
            dot = vx * dx / dist + vy * dy / dist
            if dot > 0:
                vx = vx - dot * dx / dist
                vy = vy - dot * dy / dist

    # 천장
    if y > 230:
        y = 230
        vy = 0

    # 나뭇가지 계속 만들기
    if last_x < x + 600:
        last_x = last_x + random.randint(180, 280)
        branches.append([last_x, random.randint(80, 200)])

    # 화면에 그리기 (거북이는 항상 화면 왼쪽쯤에 있음)
    cam = x + 250
    pen.clear()

    # 바닥
    pen.goto(-400, -220)
    pen.pendown()
    pen.goto(400, -220)
    pen.penup()

    # 나뭇가지
    for b in branches:
        if b[0] - cam > -420 and b[0] - cam < 420:
            pen.goto(b[0] - cam, b[1])
            pen.dot(15, "brown")

    # 거미줄
    if rope != -1:
        pen.goto(x - cam, y)
        pen.pendown()
        pen.goto(branches[rope][0] - cam, branches[rope][1])
        pen.penup()

    player.goto(x - cam, y)

    score = int(x / 10)
    score_pen.clear()
    score_pen.goto(-380, 210)
    score_pen.write("거리: " + str(score) + "m", font=("Arial", 14, "normal"))

    screen.update()

    # 바닥에 닿으면 끝
    if y < -210:
        game_over = True
        score_pen.goto(-90, 0)
        score_pen.write("GAME OVER", font=("Arial", 24, "bold"))
        screen.update()
    else:
        screen.ontimer(play, 20)


play()
turtle.done()
