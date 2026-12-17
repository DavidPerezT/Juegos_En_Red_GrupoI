import Phaser from 'phaser';

export class TutorialScene1 extends Phaser.Scene {
    constructor() {
        super('TutorialScene1');
    }

    preload() {
        // Cargar recursos
        this.load.image('fondo_tutorial1','assets/images/tutoriales/TutoConCoraSinBoto.png')
        this.load.image('exit','assets/images/tutoriales/BotonSalir.png')
        this.load.image('botonIzq','assets/images/tutoriales/BotonIrIzq.png')

    }

    create() {

        this.add.image(400, 300, 'fondo_tutorial1')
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

        this.add.text(280, 360, '¡Bienvenido a Hombre lobo, el \n soulslike de los juegos \n en red!\n \nEl objetivo del juego será\n derrotar al enemigo.\n\nEl primero cuya vida \n llegue a 0, pierde.\n\nEl corazón de la izquierda\nrepresenta la vida del lobo,\nmientras que el de la derecha\nrepresenta el del héroe.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5,1);
    }
}
