function CONTAR_CUANDO_ME_QUEDO_SIN_ANGUILAS () {
    if (ANGUILAS_SIN_PESCAR >= 1) {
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
    if (BESUGOS_SIN_PESCAR == 0) {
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
    PECES_TOTALES_DE_CADA_ESPECIE = 255
    ANGUILAS = randint(1, input.lightLevel())
    BESUGOS = randint(1, input.lightLevel())
    CORVINAS = randint(1, input.lightLevel())
})
function CUANDO_ME_QUEDO_SIN_CORVINAS () {
    if (CORVINAS_SIN_PESCAR == 0) {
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
    DETERMINAR_PECES_EN_EL_MAR()
    basic.showLeds(`
        . . # . .
        . . # . .
        . . # . .
        . . # . .
        . . # . .
        `)
    basic.pause(2000)
    basic.showNumber(ANGUILAS_SIN_PESCAR)
    basic.clearScreen()
    basic.showLeds(`
        # . . . .
        # # . # #
        # # # # #
        # # . # #
        # . . . .
        `)
    basic.pause(2000)
    basic.showNumber(BESUGOS_SIN_PESCAR)
    basic.clearScreen()
    basic.showLeds(`
        . . . . .
        # . . # .
        # # # # #
        # . . # .
        . . . . .
        `)
    basic.pause(2000)
    basic.showNumber(CORVINAS_SIN_PESCAR)
    basic.clearScreen()
    RONDAS_DE_PESCA += 1
})
function DETERMINAR_PECES_EN_EL_MAR () {
    CORVINAS_SIN_PESCAR = input.lightLevel() - ANGUILAS
    BESUGOS_SIN_PESCAR = input.lightLevel() - BESUGOS
    ANGUILAS_SIN_PESCAR = input.lightLevel() - CORVINAS
}
let CORVINAS_SIN_PESCAR = 0
let CORVINAS = 0
let BESUGOS = 0
let ANGUILAS = 0
let PECES_TOTALES_DE_CADA_ESPECIE = 0
let BESUGOS_SIN_PESCAR = 0
let ANGUILAS_SIN_PESCAR = 0
let RONDAS_DE_PESCA = 0
RONDAS_DE_PESCA = 0
basic.showString("PESCAR")
