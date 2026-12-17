import Phaser from 'phaser';

export class TutorialScene3 extends Phaser.Scene {
    constructor() {
        super('TutorialScene3');
    }

    preload() {
        // Cargar recursos
        this.load.image('fondo_tutorial3','assets/images/tutoriales/TutoConLoboSinBoto.png')
        this.load.image('exit','assets/images/tutoriales/BotonSalir.png')
        this.load.image('botonDer','assets/images/tutoriales/BotonIrDere.png')

    }

    create() {

        this.add.image(400, 300, 'fondo_tutorial3')
        /*this.add.text(400, 150, 'Prototipo juego: \n Hombre lobo', {
            fontSize: '64px',
            color: '#ffffff'
        }).setOrigin(0.5);*/

        this.add.image(150,520,'botonDer')
        const derBtn = this.add.text(180, 520, 'Atrás', {
            fontSize: '24px',
            color: '#00ff00'
        }).setOrigin(0.7, 0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => derBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => derBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('TutorialScene2'));

        this.add.image(46,40,'exit')
        const exitBtn = this.add.text(46, 40, '     ', {
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => exitBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => exitBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('MenuScene'));

        this.add.text(275, 240, 'Controles del lobo:\n\nN: Zarpazo izquierdo.\n\nM: Zarpazo derecho.\n\nFlecha arr.: Agarre.\nAgarra delante de ti,y en el \notro extremo de la pantalla.\nIgnora el parry heróico.\n\nFlecha izq.: Rota a la izq.\n\nFlecha der.: Rota a la der.\n\nFlecha abajo: Láser lobo.\nLa precisión hace más daño.\nTiene en cuenta la rotación.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);
    }
}
