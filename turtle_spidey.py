# 거북이 게임
# 방향키로 거북이를 움직여서 먹이를 먹는다
# 거미한테 잡히면 게임 오버

import turtle
import random

# 화면
screen = turtle.Screen()
screen.title("Turtle Spidey")
screen.bgcolor("white")
screen.setup(600, 600)

# 내 거북이
player = turtle.Turtle()
player.shape("turtle")
player.color("green")
player.penup()

# 거미 (그냥 검은 동그라미)
spider = turtle.Turtle()
spider.shape("circle")
spider.color("black")
spider.penup()
spider.goto(200, 200)

# 먹이
food = turtle.Turtle()
food.shape("circle")
food.color("red")
food.shapesize(0.5)
food.penup()
food.goto(random.randint(-250, 250), random.randint(-250, 250))

# 점수 쓰는 펜
pen = turtle.Turtle()
pen.hideturtle()
pen.penup()
pen.goto(-280, 260)

score = 0


def show_score():
    pen.clear()
    pen.write("점수: " + str(score), font=("Arial", 16, "normal"))


def up():
    player.setheading(90)
    player.forward(20)


def down():
    player.setheading(270)
    player.forward(20)


def left():
    player.setheading(180)
    player.forward(20)


def right():
    player.setheading(0)
    player.forward(20)


screen.onkey(up, "Up")
screen.onkey(down, "Down")
screen.onkey(left, "Left")
screen.onkey(right, "Right")
screen.listen()


def play():
    global score

    # 화면 밖으로 못 나가게
    if player.xcor() > 280:
        player.setx(280)
    if player.xcor() < -280:
        player.setx(-280)
    if player.ycor() > 280:
        player.sety(280)
    if player.ycor() < -280:
        player.sety(-280)

    # 거미가 거북이를 따라온다 (점수 높을수록 빨라짐)
    spider.setheading(spider.towards(player))
    spider.forward(2 + score * 0.5)

    # 먹이 먹으면 점수 +1
    if player.distance(food) < 20:
        score = score + 1
        food.goto(random.randint(-250, 250), random.randint(-250, 250))
        show_score()

    # 거미한테 잡히면 끝
    if player.distance(spider) < 20:
        pen.goto(-90, 0)
        pen.write("GAME OVER", font=("Arial", 24, "bold"))
    else:
        screen.ontimer(play, 50)


show_score()
play()
turtle.done()
