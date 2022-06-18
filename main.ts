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
function DETERMINAR_PECES_EN_EL_RIO () {
    ANGUILAS_SIN_PESCAR = ANGUILAS_SIN_PESCAR - ANGUILAS_PESCADAS
    BESUGOS_SIN_PESCAR = BESUGOS_SIN_PESCAR - BESUGOS_PESCADOS
    CORVINAS_SIN_PESCAR = CORVINAS_PESCADAS - CORVINAS_PESCADAS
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
    ANGUILAS_PESCADAS = randint(1, input.lightLevel())
    BESUGOS_PESCADOS = randint(1, input.lightLevel())
    CORVINAS_PESCADAS = randint(1, input.lightLevel())
    ANGUILAS_SIN_PESCAR = ANGUILAS_TOTALES - ANGUILAS_PESCADAS
    BESUGOS_SIN_PESCAR = BESUGOS_TOTALES - BESUGOS_PESCADOS
    CORVINAS_SIN_PESCAR = CORVINAS_TOTALES - CORVINAS_PESCADAS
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
    DETERMINAR_PECES_EN_EL_RIO()
    basic.showLeds(`
        . . # . .
        . . # . .
        . . # . .
        . . # . .
        . . # . .
        `)
    basic.pause(2000)
    if (ANGUILAS_SIN_PESCAR <= 0) {
        basic.showNumber(0)
    } else {
        basic.showNumber(ANGUILAS_SIN_PESCAR)
    }
    basic.clearScreen()
    basic.showLeds(`
        # . . . .
        # # . # #
        # # # # #
        # # . # #
        # . . . .
        `)
    basic.pause(2000)
    if (BESUGOS_SIN_PESCAR <= 0) {
        basic.showNumber(0)
    } else {
        basic.showNumber(BESUGOS_SIN_PESCAR)
    }
    basic.clearScreen()
    basic.showLeds(`
        . . . . .
        # . . # .
        # # # # #
        # . . # .
        . . . . .
        `)
    basic.pause(2000)
    if (CORVINAS_SIN_PESCAR <= 0) {
        basic.showNumber(0)
    } else {
        basic.showNumber(CORVINAS_SIN_PESCAR)
    }
    basic.clearScreen()
    RONDAS_DE_PESCA += 1
})
let CORVINAS_PESCADAS = 0
let CORVINAS_SIN_PESCAR = 0
let BESUGOS_PESCADOS = 0
let BESUGOS_SIN_PESCAR = 0
let ANGUILAS_PESCADAS = 0
let ANGUILAS_SIN_PESCAR = 0
let CORVINAS_TOTALES = 0
let BESUGOS_TOTALES = 0
let ANGUILAS_TOTALES = 0
let RONDAS_DE_PESCA = 0
RONDAS_DE_PESCA = 0
ANGUILAS_TOTALES = 255
BESUGOS_TOTALES = 255
CORVINAS_TOTALES = 255
basic.showString("PESCAR")
