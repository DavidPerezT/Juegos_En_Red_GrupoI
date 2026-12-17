import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { PauseScene } from './scenes/PauseScene.js';
import { CreditsScene } from './scenes/CreditsScene.js';
import { TutorialScene1 } from './scenes/TutorialScene1.js';
import { TutorialScene2 } from './scenes/TutorialScene2.js';
import { TutorialScene3 } from './scenes/TutorialScene3.js';

const config = {
    type: Phaser.AUTO,      // WebGL si está disponible; si no, Canvas
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            gravity: { y: 0 }
        }
    },
    scene: [MenuScene, GameScene, PauseScene, CreditsScene,TutorialScene1,TutorialScene2,TutorialScene3]  // La primera escena se inicia automáticamente
};

const game = new Phaser.Game(config);
