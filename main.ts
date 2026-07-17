function 落下物を作成する () {
    落下物 = game.createSprite(randint(0, 4), 0)
}
let 落下物: game.LedSprite = null
落下物を作成する()
basic.forever(function () {
    basic.pause(1000)
    落下物.change(LedSpriteProperty.Y, 1)
    if (落下物.get(LedSpriteProperty.Y) >= 4) {
        basic.pause(1000)
        落下物.delete()
        落下物を作成する()
    }
})
