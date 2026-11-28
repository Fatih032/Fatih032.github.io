const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// --- OYUN AYARLARI VE DURUMU ---
canvas.width = 800;
canvas.height = 600;

let score = 0;
let currentLevel = 0;
let isGameWon = false;
let animationId;

// --- SES EFEKTLERİ ---
const audio = {
    ctx: new (window.AudioContext || window.webkitAudioContext)(),
    playSound(type) {
        if (!this.ctx || this.ctx.state === 'suspended') return;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.connect(g);
        g.connect(this.ctx.destination);
        g.gain.setValueAtTime(0.05, this.ctx.currentTime); // Sesi kıstım

        switch (type) {
            case 'jump': o.frequency.setValueAtTime(300, this.ctx.currentTime); o.frequency.exponentialRampToValueAtTime(500, this.ctx.currentTime + 0.1); break;
            case 'coin': case 'powerup': o.type = 'triangle'; o.frequency.setValueAtTime(type === 'coin' ? 880 : 220, this.ctx.currentTime); break;
            case 'hurt': o.type = 'sawtooth'; o.frequency.setValueAtTime(200, this.ctx.currentTime); o.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.2); break;
            case 'levelUp': o.type = 'square'; o.frequency.setValueAtTime(440, this.ctx.currentTime); o.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.15); break;
        }
        g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.2);
        o.start(this.ctx.currentTime);
        o.stop(this.ctx.currentTime + 0.3);
    }
};

// --- VARSAYILAN OYUNCU DEĞERLERİ ---
const DEFAULT_PLAYER_STATS = { color: 'blue', speed: 5, jumpForce: 15 };

// --- OYUNCU ---
const player = {
    x: 0, y: 0, width: 40, height: 40,
    ...DEFAULT_PLAYER_STATS,
    velocityX: 0, velocityY: 0, gravity: 0.8, isJumping: false, direction: 1
};

// --- KLAVYE GİRDİLERİ ---
const keys = { right: false, left: false };

// --- SEVİYE VERİLERİ ---
const levels = [
    // Seviye 1
    {
        startX: 50, startY: 500, platforms: [{ x: 0, y: 580, width: 800, height: 20 }, { x: 150, y: 450, width: 150, height: 20 }, { x: 400, y: 350, width: 200, height: 20 }, { x: 650, y: 250, width: 100, height: 20 }],
        enemies: [{ x: 400, y: 320, width: 30, height: 30, color: 'red', velocityX: 2, pathStart: 400, pathEnd: 600 }],
        coins: [{ x: 200, y: 410, width: 20, height: 20 }, { x: 450, y: 310, width: 20, height: 20 }],
        powerUps: [{ x: 480, y: 310, width: 25, height: 25, color: '#FF00FF', effect: { color: '#FF00FF', speed: 8, jumpForce: 15 } }],
        goal: { x: 690, y: 210, width: 30, height: 30 }
    },
    // Seviye 2
    {
        startX: 50, startY: 500, platforms: [{ x: 0, y: 580, width: 150, height: 20 }, { x: 250, y: 500, width: 150, height: 20 }, { x: 500, y: 420, width: 100, height: 20 }, { x: 400, y: 320, width: 100, height: 20 }, { x: 200, y: 240, width: 100, height: 20 }, { x: 50, y: 160, width: 100, height: 20 }],
        enemies: [{ x: 250, y: 470, width: 30, height: 30, color: 'red', velocityX: 3, pathStart: 250, pathEnd: 400 }],
        coins: [{ x: 280, y: 460, width: 20, height: 20 }, { x: 530, y: 380, width: 20, height: 20 }, { x: 230, y: 200, width: 20, height: 20 }],
        powerUps: [{ x: 530, y: 380, width: 25, height: 25, color: '#00FFFF', effect: { color: '#00FFFF', speed: 5, jumpForce: 20 } }],
        goal: { x: 80, y: 120, width: 30, height: 30 }
    },
    // Seviye 3 (YENİ)
    {
        startX: 50, startY: 500, platforms: [{ x: 0, y: 580, width: 100, height: 20 }],
        movingPlatforms: [
            { x: 150, y: 520, width: 100, height: 20, color: '#8A2BE2', speed: 1.5, direction: 1, axis: 'horizontal', start: 150, end: 400 },
            { x: 550, y: 450, width: 100, height: 20, color: '#8A2BE2', speed: 1, direction: -1, axis: 'vertical', start: 300, end: 450 },
            { x: 200, y: 250, width: 100, height: 20, color: '#8A2BE2', speed: 2, direction: 1, axis: 'horizontal', start: 200, end: 500 }
        ],
        enemies: [{ x: 200, y: 220, width: 30, height: 30, color: 'red', velocityX: 4, pathStart: 200, pathEnd: 500 }],
        coins: [{ x: 250, y: 480, width: 20, height: 20 }, { x: 580, y: 350, width: 20, height: 20 }, { x: 350, y: 210, width: 20, height: 20 }],
        goal: { x: 30, y: 100, width: 30, height: 30 },
        platforms: [{ x: 0, y: 580, width: 100, height: 20 }, {x: 0, y: 140, width: 100, height: 20}]
    }
];

let platforms, movingPlatforms, enemies, coins, goal, powerUps;

// --- OYUN FONKSİYONLARI ---
function loadLevel(levelIndex) {
    const levelData = JSON.parse(JSON.stringify(levels[levelIndex]));
    platforms = levelData.platforms || [];
    movingPlatforms = levelData.movingPlatforms || [];
    enemies = levelData.enemies || [];
    coins = levelData.coins || [];
    powerUps = levelData.powerUps || [];
    goal = levelData.goal;

    player.x = levelData.startX;
    player.y = levelData.startY;
    player.velocityY = 0;
    player.isJumping = false;
    Object.assign(player, DEFAULT_PLAYER_STATS);
}

function update() {
    if (isGameWon) return;

    // Hareketli platformları hareket ettir
    let playerOnPlatformSpeed = 0;
    movingPlatforms.forEach(p => {
        let speed = p.speed * p.direction;
        if (p.axis === 'horizontal') p.x += speed;
        else p.y += speed;

        if ((p.direction === 1 && (p.axis === 'horizontal' ? p.x >= p.end : p.y >= p.end)) ||
            (p.direction === -1 && (p.axis === 'horizontal' ? p.x <= p.start : p.y <= p.start))) {
            p.direction *= -1;
        }
    });

    if (keys.right) { player.velocityX = player.speed; player.direction = 1; } 
    else if (keys.left) { player.velocityX = -player.speed; player.direction = -1; } 
    else { player.velocityX = 0; }
    
    player.x += player.velocityX;
    player.y += player.velocityY;
    player.velocityY += player.gravity;

    let onPlatform = false;
    const allPlatforms = [...platforms, ...movingPlatforms];
    for (const platform of allPlatforms) {
        if (player.x < platform.x + platform.width && player.x + player.width > platform.x &&
            player.y + player.height > platform.y && player.y + player.height < platform.y + 20 && player.velocityY >= 0) {
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.isJumping = false;
            onPlatform = true;
            if (platform.axis === 'horizontal') { // Oyuncuyu platformla hareket ettir
                player.x += platform.speed * platform.direction;
            }
            break;
        }
    }
    
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    if (player.y < 0) { player.y = 0; player.velocityY = 0; }
    if (player.y > canvas.height) { audio.playSound('hurt'); loadLevel(currentLevel); } // Aşağı düşerse

    enemies.forEach(enemy => {
        enemy.x += enemy.velocityX;
        if (enemy.x <= enemy.pathStart || enemy.x + enemy.width >= enemy.pathEnd) { enemy.velocityX *= -1; }
        if (player.x < enemy.x + enemy.width && player.x + player.width > enemy.x && player.y < enemy.y + enemy.height && player.y + player.height > enemy.y) {
            audio.playSound('hurt');
            loadLevel(currentLevel);
        }
    });

    for (let i = coins.length - 1; i >= 0; i--) {
        if (player.x < coins[i].x + coins[i].width && player.x + player.width > coins[i].x && player.y < coins[i].y + coins[i].height && player.y + player.height > coins[i].y) {
            coins.splice(i, 1); score += 10; audio.playSound('coin');
        }
    }

    for (let i = powerUps.length - 1; i >= 0; i--) {
        if (player.x < powerUps[i].x + powerUps[i].width && player.x + player.width > powerUps[i].x && player.y < powerUps[i].y + powerUps[i].height && player.y + player.height > powerUps[i].y) {
            Object.assign(player, powerUps[i].effect); powerUps.splice(i, 1); audio.playSound('powerup');
        }
    }

    if (player.x < goal.x + goal.width && player.x + player.width > goal.x && player.y < goal.y + goal.height && player.y + player.height > goal.y) {
        if (currentLevel < levels.length - 1) {
            currentLevel++; loadLevel(currentLevel); audio.playSound('levelUp');
        } else {
            isGameWon = true; cancelAnimationFrame(animationId);
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const allDrawable = [...platforms, ...movingPlatforms, ...enemies];
    allDrawable.forEach(p => { ctx.fillStyle = p.color || 'green'; ctx.fillRect(p.x, p.y, p.width, p.height); });

    const bobbingOffset = Math.sin(Date.now() / 250) * 4;
    powerUps.forEach(p => { ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y + bobbingOffset, p.width, p.height); });
    coins.forEach(c => { ctx.fillStyle = 'gold'; ctx.fillRect(c.x, c.y, c.width, c.height); });
    ctx.fillStyle = 'purple'; ctx.fillRect(goal.x, goal.y, goal.width, goal.height);
    
    ctx.fillStyle = player.color; ctx.fillRect(player.x, player.y, player.width, player.height);

    const eyeRadius = 4, eyeY = player.y + player.height * 0.4;
    const eyeOffsetX = player.direction === 1 ? player.width * 0.7 : player.width * 0.3;
    ctx.fillStyle = 'white'; ctx.beginPath(); ctx.arc(player.x + eyeOffsetX, eyeY, eyeRadius, 0, Math.PI * 2); ctx.fill();
    const pupilRadius = 2, pupilOffsetX = player.direction * 1;
    ctx.fillStyle = 'black'; ctx.beginPath(); ctx.arc(player.x + eyeOffsetX + pupilOffsetX, eyeY, pupilRadius, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = 'white'; ctx.font = '24px Arial'; ctx.textAlign = 'left'; ctx.fillText(`Skor: ${score}`, 10, 30);
    ctx.textAlign = 'right'; ctx.fillText(`Seviye: ${currentLevel + 1}`, canvas.width - 10, 30);

    if (isGameWon) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = '50px Arial'; ctx.fillStyle = 'white'; ctx.textAlign = 'center';
        ctx.fillText('TEBRİKLER!', canvas.width / 2, canvas.height / 2 - 40);
        ctx.font = '30px Arial'; ctx.fillText(`Toplam Skor: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    }
}

function gameLoop() {
    update();
    draw();
    animationId = requestAnimationFrame(gameLoop);
}

// --- OYUNU BAŞLAT ---
document.addEventListener('keydown', (e) => {
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    if (isGameWon) return;
    if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
    if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
    if ((e.key === 'ArrowUp' || e.key === 'w' || e.key === ' ') && !player.isJumping) {
        player.velocityY = -player.jumpForce; player.isJumping = true; audio.playSound('jump');
    }
});
document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
    if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
});

loadLevel(currentLevel);
gameLoop();
