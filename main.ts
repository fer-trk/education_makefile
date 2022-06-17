function CONTAR_CUANDO_ME_QUEDO_SIN_ANGUILAS () {
    ANGUILAS = input.lightLevel() - ANGUILAS
    if (ANGUILAS >= 1) {
        basic.showNumber(RONDAS_DE_PESCA)
        basic.pause(2000)
        basic.clearScreen()
    } else {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . # . .
            . . # . .
            `)
        basic.pause(2000)
        basic.clearScreen()
    }
}
function CUANDO_ME_QUEDO_SIN_BESUGOS () {
    BESUGOS = input.lightLevel() - BESUGOS
    if (BESUGOS == 0) {
        basic.showLeds(`
            # . . . .
            # # . # #
            # # # # #
            # # . # #
            # . . . .
            `)
        basic.pause(2000)
        basic.clearScreen()
    }
}
input.onButtonPressed(Button.A, function () {
    ANGUILAS = randint(1, input.lightLevel())
    BESUGOS = randint(1, input.lightLevel())
    CORVINAS = randint(1, input.lightLevel())
})
function CUANDO_ME_QUEDO_SIN_CORVINAS () {
    CORVINAS = input.lightLevel() - CORVINAS
    if (CORVINAS == 0) {
        basic.showLeds(`
            # . . . .
            # # . # #
            # # # # #
            # # . # #
            # . . . .
            `)
        basic.pause(2000)
        basic.clearScreen()
    }
}
input.onButtonPressed(Button.AB, function () {
    CONTAR_CUANDO_ME_QUEDO_SIN_ANGUILAS()
    CUANDO_ME_QUEDO_SIN_BESUGOS()
    CUANDO_ME_QUEDO_SIN_CORVINAS()
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . # . .
        . . # . .
        . . # . .
        . . # . .
        . . # . .
        `)
    basic.pause(2000)
    basic.showString("" + (input.lightLevel() - ANGUILAS))
    basic.clearScreen()
    basic.showLeds(`
        # . . . .
        # # . # #
        # # # # #
        # # . # #
        # . . . .
        `)
    basic.pause(2000)
    basic.showString("" + (input.lightLevel() - BESUGOS))
    basic.clearScreen()
    basic.showLeds(`
        . . . . .
        # . . # .
        # # # # #
        # . . # .
        . . . . .
        `)
    basic.pause(2000)
    basic.showString("" + (input.lightLevel() - CORVINAS))
    basic.clearScreen()
    RONDAS_DE_PESCA += 1
})
let CORVINAS = 0
let BESUGOS = 0
let ANGUILAS = 0
let RONDAS_DE_PESCA = 0
RONDAS_DE_PESCA = 0
basic.showString("PESCAR")
