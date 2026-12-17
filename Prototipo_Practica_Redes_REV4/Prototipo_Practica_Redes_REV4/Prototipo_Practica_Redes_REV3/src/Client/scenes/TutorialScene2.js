import Phaser from 'phaser';

export class TutorialScene2 extends Phaser.Scene {
    constructor() {
        super('TutorialScene2');
    }

    preload() {
        // Cargar recursos
        this.load.image('fondo_tutorial2','assets/images/tutoriales/TutoConHumanoSinBoto.png')
        this.load.image('exit','assets/images/tutoriales/BotonSalir.png')
        this.load.image('botonIzq','assets/images/tutoriales/BotonIrIzq.png')
        this.load.image('botonDer','assets/images/tutoriales/BotonIrDere.png')

    }

    create() {

        this.add.image(400, 300, 'fondo_tutorial2')
        /*this.add.text(400, 150, 'Prototipo juego: \n Hombre lobo', {
            fontSize: '64px',
            color: '#ffffff'
        }).setOrigin(0.5);*/

        this.add.image(380,520,'botonIzq')
        const izqBtn = this.add.text(380, 520, 'Siguiente', {
            fontSize: '24px',
            color: '#00ff00'
        }).setOrigin(0.7, 0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => izqBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => izqBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('TutorialScene3'));

        this.add.image(150,520,'botonDer')
        const derBtn = this.add.text(180, 520, 'Atrás', {
            fontSize: '24px',
            color: '#00ff00'
        }).setOrigin(0.7, 0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => derBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => derBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('TutorialScene1'));

        this.add.image(46,40,'exit')
        const exitBtn = this.add.text(46, 40, '     ', {
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => exitBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => exitBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('MenuScene'));

        this.add.text(275, 220, 'Controles del héroe:\n\nQ: Ataca y haz daño.\n\nW: Muévete arriba.\n\nA: Muévete izquierda.\n\nS: Muévete abajo.\n\nD: Muévete derecha.\n\nE: Parry. Te protege de\nzarpazos y de lásers.\nCuidado: Requiere precisión.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);
    }
}
