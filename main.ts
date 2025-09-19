let alarma_activa = false
basic.showString("Listo")
basic.forever(function () {
    if (!(alarma_activa) && input.isGesture(Gesture.Shake)) {
        alarma_activa = true
        basic.showString("ALERTA")
        music.playTone(262, music.beat(BeatFraction.Whole))
        basic.pause(2000)
        basic.clearScreen()
        alarma_activa = false
    }
})
