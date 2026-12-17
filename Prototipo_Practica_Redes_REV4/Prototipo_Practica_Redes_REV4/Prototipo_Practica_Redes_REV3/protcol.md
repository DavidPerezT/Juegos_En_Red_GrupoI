# Creación partidas

- Cliente se conecta. No hay rival. Servidor le dice que espere. Servidor guarda su ws como jugador
sin partida/sala...

```json 
{type: 'waiting'}
```

- Cliente se conecta. Ya hay un rival. 

```json 
{type: 'start', character}
```

# Durante la partida

## Héroe

- Héroe ataca. Cliente -> Servidor -> Otro cliente

```json
{type: 'hero_attack'}
```

- Movimiento héroe. Cliente -> Servidor -> Otro cliente

```json
{type: 'hero_move', x , y}
```

- Defensa héroe. Cliente -> Servidor -> Otro cliente

```json
{type: 'hero_defend'}
```

## Lobo

- Rotación lobo

```json
{type: 'werewolf_rotate', angle}
```

- Garra lobo

```json
{type: 'werewolf_strike', side}
```

- Agarre lobo

```json
{type: 'werewolf_grab'}
```

- Láser lobo

```json
{type: 'werewolf_laser', angle}
```

## Ambos
- Actualización vida. Servidor -> Ambos.

```json 
{type: 'update_health', hero_health, werewolf_health}
```

- Obstáculos generados

```json
{type: 'obstacle_generate', x , y}
```

- Obstáculos borrados

```json
{type: 'obstacle_delete'}
```
- Cooldown héroe. Servidor -> Ambos

```json
{type: 'hero_cooldown'}
```

- Cooldown lobo. Servidor -> Ambos

```json
{type: 'werewolf_cooldown'}
```

# Acabar partida

- Ganar. Servidor -> Ambos

```json
{type: 'gameOver', winner}
```

- Abandonar. Servidor -> Al otro

```json
{type: 'opponentLeft'}
```