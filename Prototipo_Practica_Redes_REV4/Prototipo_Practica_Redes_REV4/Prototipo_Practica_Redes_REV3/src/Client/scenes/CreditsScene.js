import Phaser from 'phaser';

export class CreditsScene extends Phaser.Scene {
    constructor() {
        super('CreditsScene');
    }

    create() {
        this.add.rectangle(400,300,800,600,0x000000, 1);

        this.add.text(400, 150, 'Créditos:', {
            fontSize: '64px',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.add.text(400, 200, 'David Pérez: Programación y diseño de juego.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);
        this.add.text(400, 250, 'Paula Armenteros: Arte y sonido.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);
        this.add.text(400, 300, 'David Tardío: Diseño de juego y programación.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);
        this.add.text(400, 350, 'Lucía Escalera: Arte y documentación.', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);



            
        const returnMenu = this.add.text(400, 425, 'Volver', {
            fontSize: '32px',
            color: '#00ff00'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => returnMenu.setStyle({ color: '#ffff00' }))
            .on('pointerout', () => returnMenu.setStyle({ color: '#00ff00' }))
            .on('pointerdown', () => { 
                this.scene.stop('GameScene');
                this.scene.start('MenuScene');
            });

    }
}
