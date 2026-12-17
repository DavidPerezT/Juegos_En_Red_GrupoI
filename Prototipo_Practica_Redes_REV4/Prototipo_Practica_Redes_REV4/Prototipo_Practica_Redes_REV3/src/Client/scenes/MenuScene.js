import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    preload() {
        // Cargar recursos
        // Sprite héroe
        this.load.image('fondo','assets/images/menus/fondo sin botones.png')
        this.load.image('boton','assets/images/menus/Botn Sin selec.png')

        
        this.load.audio('musica_intro', 'assets/audio/musica/song1.mp3')
    }

    create() {
        this.create
        this.volMus = 0.5

        this.musica_menuMUS = this.sound.add('musica_intro', {loop: true, volume: this.volMus});
        this.sound.stopAll();
        this.musica_menuMUS.play()

        this.add.image(400, 300, 'fondo')
        /*this.add.text(400, 150, 'Prototipo juego: \n Hombre lobo', {
            fontSize: '64px',
            color: '#ffffff'
        }).setOrigin(0.5);*/

        this.add.image(400,320,'boton')
        const localBtn = this.add.text(400, 320, 'Local Play', {
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => localBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => localBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('GameScene'));

        this.add.image(400,380,'boton')
        const creditBtn = this.add.text(400, 380, 'Créditos', {
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => creditBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => creditBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('CreditsScene'));
        this.add.image(400, 440,'boton')
        const tutorialBtn = this.add.text(400, 440, 'Tutorial', {
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => tutorialBtn.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => tutorialBtn.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => this.scene.start('TutorialScene1'));
    }
}
