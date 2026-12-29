(() => {
  const canvas = document.getElementById('pacman-game');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('pm-score');
  const livesEl = document.getElementById('pm-lives');
  const hintEl = document.getElementById('pm-hint');
  const startBtn = document.getElementById('pm-start');

  const TILE = 15;
  const MAP = [
    "###################",
    "#........#........#",
    "#o##.###.#.###.##o#",
    "#.................#",
    "#.##.#.#####.#.##.#",
    "#....#...#...#....#",
    "####.###.#.###.####",
    "   #.#.......#.#   ",
    "####.#.## ##.#.####",
    "    ...#   #...    ",
    "####.#.#####.#.####",
    "   #.#.......#.#   ",
    "####.#.#####.#.####",
    "#........#........#",
    "#.##.###.#.###.##.#",
    "#o.#.....P.....#.o#",
    "##.#.#.#####.#.#.##",
    "#....#...#...#....#",
    "#.######.#.######.#",
    "#.................#",
    "###################",
  ];
  const ROWS = MAP.length;
  const COLS = MAP[0].length;
  canvas.width = COLS * TILE;
  canvas.height = ROWS * TILE;

  const DIRS = {
    left:  { x: -1, y: 0 },
    right: { x: 1, y: 0 },
    up:    { x: 0, y: -1 },
    down:  { x: 0, y: 1 },
  };
  const DIR_LIST = [DIRS.left, DIRS.right, DIRS.up, DIRS.down];

  let walls, dots, score, lives, pac, ghosts, running, won, over, timer, mouth;
  let totalDots = 0;

  function isWall(c, r) {
    if (r < 0 || r >= ROWS) return true;
    if (c < 0) c = COLS - 1;
    if (c >= COLS) c = 0;
    return walls[r][c];
  }
  function wrapX(c) { if (c < 0) return COLS - 1; if (c >= COLS) return 0; return c; }
  function canMove(entity, dir) {
    return !isWall(entity.c + dir.x, entity.r + dir.y);
  }
  function center(entity) {
    return { x: entity.c * TILE + TILE / 2, y: entity.r * TILE + TILE / 2 };
  }

  function resetLevel(resetDots) {
    walls = MAP.map(row => row.split('').map(ch => ch === '#'));
    if (resetDots) {
      dots = MAP.map(row => row.split('').map(ch => (ch === '.' || ch === 'o') ? ch : ' '));
      totalDots = dots.flat().filter(v => v === '.' || v === 'o').length;
      score = 0;
    }
    pac = { c: 9, r: 15, dir: DIRS.left, next: DIRS.left, px: 9 * TILE + TILE / 2, py: 15 * TILE + TILE / 2 };
    ghosts = [
      { c: 9, r: 9,  dir: DIRS.left,  color: '#ff4b5c', home: {c:9,r:9} },
      { c: 8, r: 9,  dir: DIRS.right, color: '#6ee7ff', home: {c:8,r:9} },
      { c: 10,r: 9,  dir: DIRS.up,    color: '#ffb3d9', home: {c:10,r:9} },
    ];
    ghosts.forEach(g => { g.px = g.c * TILE + TILE / 2; g.py = g.r * TILE + TILE / 2; });
  }

  function fullReset() {
    lives = 3; score = 0; won = false; over = false; mouth = 0;
    resetLevel(true);
    updateHud();
    draw();
  }

  function updateHud() {
    scoreEl.textContent = String(score);
    livesEl.textContent = String(lives);
  }
  function setHint(text) { hintEl.textContent = text; }

  function start() {
    if (over || won) fullReset();
    running = true;
    setHint('Come todos los puntos. ¡Evita a los fantasmas!');
    canvas.focus({ preventScroll: true });
    if (!timer) timer = setInterval(tick, 140);
  }
  function pause(msg) {
    running = false;
    if (msg) setHint(msg);
  }

  function moveEntity(entity, speed, isPac) {
    // try turn at tile center
    const atCenter = Math.abs(entity.px - (entity.c * TILE + TILE / 2)) < 2 && Math.abs(entity.py - (entity.r * TILE + TILE / 2)) < 2;
    if (atCenter) {
      entity.px = entity.c * TILE + TILE / 2;
      entity.py = entity.r * TILE + TILE / 2;
      if (isPac && entity.next && canMove(entity, entity.next)) entity.dir = entity.next;
      if (!canMove(entity, entity.dir)) return;
      entity.c = wrapX(entity.c + entity.dir.x);
      entity.r = entity.r + entity.dir.y;
    } else {
      // keep moving toward center of current target direction tile
      entity.px += entity.dir.x * speed;
      entity.py += entity.dir.y * speed;
      // snap into grid if passed
      const tx = entity.c * TILE + TILE / 2;
      const ty = entity.r * TILE + TILE / 2;
      if ((entity.dir.x > 0 && entity.px >= tx) || (entity.dir.x < 0 && entity.px <= tx)) entity.px = tx;
      if ((entity.dir.y > 0 && entity.py >= ty) || (entity.dir.y < 0 && entity.py <= ty)) entity.py = ty;
    }
  }

  function stepPac() {
    const atCenter = entityAtCenter(pac);
    if (atCenter) {
      if (pac.next && canMove(pac, pac.next)) pac.dir = pac.next;
      if (canMove(pac, pac.dir)) {
        pac.c = wrapX(pac.c + pac.dir.x);
        pac.r = pac.r + pac.dir.y;
      }
    }
    const d = dots[pac.r][pac.c];
    if (d === '.' || d === 'o') {
      score += d === 'o' ? 50 : 10;
      dots[pac.r][pac.c] = ' ';
      updateHud();
      if (dots.flat().every(v => v === ' ')) {
        won = true; running = false;
        setHint('¡Ganaste! Pulsa Iniciar para jugar otra vez.');
      }
    }
  }

  function entityAtCenter(entity) { return true; }

  function chooseGhostDir(g) {
    const options = DIR_LIST.filter(d => canMove(g, d));
    if (!options.length) return g.dir;
    // avoid reversing unless forced
    const reverse = { x: -g.dir.x, y: -g.dir.y };
    let pool = options.filter(d => !(d.x === reverse.x && d.y === reverse.y));
    if (!pool.length) pool = options;

    // simple chase: prefer direction that gets closer to pacman (with some randomness)
    pool.sort((a, b) => {
      const da = dist2(g.c + a.x, g.r + a.y, pac.c, pac.r);
      const db = dist2(g.c + b.x, g.r + b.y, pac.c, pac.r);
      return da - db;
    });
    if (Math.random() < 0.28 && pool.length > 1) return pool[Math.floor(Math.random() * pool.length)];
    return pool[0];
  }
  function dist2(ac, ar, bc, br) { const dx = ac - bc; const dy = ar - br; return dx*dx + dy*dy; }

  function stepGhosts() {
    for (const g of ghosts) {
      g.dir = chooseGhostDir(g);
      if (canMove(g, g.dir)) {
        g.c = wrapX(g.c + g.dir.x);
        g.r = g.r + g.dir.y;
      }
    }
  }

  function checkHit() {
    for (const g of ghosts) {
      if (g.c === pac.c && g.r === pac.r) return true;
    }
    return false;
  }

  function loseLife() {
    lives -= 1;
    updateHud();
    if (lives <= 0) {
      over = true; running = false;
      setHint('Game over. Pulsa Iniciar para reiniciar.');
      draw();
      return;
    }
    pause('¡Te atraparon! Pulsa Iniciar para continuar.');
    // reset positions but keep dots/score
    pac.c = 9; pac.r = 15; pac.dir = DIRS.left; pac.next = DIRS.left;
    const starts = [{c:9,r:9,d:DIRS.left},{c:8,r:9,d:DIRS.right},{c:10,r:9,d:DIRS.up}];
    ghosts.forEach((g,i)=>{ g.c=starts[i].c; g.r=starts[i].r; g.dir=starts[i].d; });
    draw();
  }

  function tick() {
    if (!running) { draw(); return; }
    mouth = (mouth + 1) % 2;
    stepPac();
    if (won) { draw(); return; }
    stepGhosts();
    if (checkHit()) { loseLife(); return; }
    // second check (swap positions case)
    if (checkHit()) { loseLife(); return; }
    draw();
  }

  function drawWall(r,c) {
    ctx.fillStyle = '#163a63';
    ctx.fillRect(c*TILE, r*TILE, TILE, TILE);
    ctx.strokeStyle = '#75eaff';
    ctx.lineWidth = 1;
    ctx.strokeRect(c*TILE+2.5, r*TILE+2.5, TILE-5, TILE-5);
  }
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#05070d';
    ctx.fillRect(0,0,canvas.width,canvas.height);

    for (let r=0;r<ROWS;r++) for (let c=0;c<COLS;c++) {
      if (walls[r][c]) drawWall(r,c);
      else {
        const d = dots[r][c];
        if (d === '.') {
          ctx.fillStyle = '#ffd98a';
          ctx.fillRect(c*TILE + TILE/2 - 1.5, r*TILE + TILE/2 - 1.5, 3, 3);
        } else if (d === 'o') {
          ctx.fillStyle = '#fff3a6';
          ctx.beginPath(); ctx.arc(c*TILE+TILE/2, r*TILE+TILE/2, 4, 0, Math.PI*2); ctx.fill();
        }
      }
    }

    // ghosts
    for (const g of ghosts) drawGhost(g);
    // pacman
    drawPac();

    if (!running && !over && !won && score === 0) {
      overlay('PULSA INICIAR');
    } else if (!running && !over && !won && score > 0) {
      overlay('PAUSA');
    } else if (over) {
      overlay('GAME OVER');
    } else if (won) {
      overlay('¡GANASTE!');
    }
  }

  function overlay(text) {
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(0, canvas.height/2 - 18, canvas.width, 36);
    ctx.fillStyle = '#f5f5fa';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width/2, canvas.height/2 + 1);
  }

  function drawPac() {
    const cx = pac.c * TILE + TILE/2;
    const cy = pac.r * TILE + TILE/2;
    let angle = 0;
    if (pac.dir === DIRS.right) angle = 0;
    else if (pac.dir === DIRS.down) angle = Math.PI/2;
    else if (pac.dir === DIRS.left) angle = Math.PI;
    else if (pac.dir === DIRS.up) angle = -Math.PI/2;
    const open = mouth ? 0.35 : 0.08;
    ctx.fillStyle = '#ffe34d';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, TILE/2 - 1.5, angle + open, angle + Math.PI*2 - open);
    ctx.closePath();
    ctx.fill();
  }

  function drawGhost(g) {
    const x = g.c * TILE + 2;
    const y = g.r * TILE + 2;
    const w = TILE - 4;
    const h = TILE - 4;
    ctx.fillStyle = g.color;
    ctx.beginPath();
    ctx.arc(x + w/2, y + w/2, w/2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w*0.75, y + h - 3);
    ctx.lineTo(x + w*0.5, y + h);
    ctx.lineTo(x + w*0.25, y + h - 3);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    // eyes
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 3, y + 5, 3, 4);
    ctx.fillRect(x + w - 6, y + 5, 3, 4);
    ctx.fillStyle = '#1a1a2e';
    const dx = Math.sign(pac.c - g.c);
    const dy = Math.sign(pac.r - g.r);
    ctx.fillRect(x + 4 + (dx>0?1:0), y + 6 + (dy>0?1:0), 1.5, 2);
    ctx.fillRect(x + w - 5 + (dx>0?1:0), y + 6 + (dy>0?1:0), 1.5, 2);
  }

  function setDir(dir) {
    pac.next = dir;
    if (!running && !over && !won) { start(); }
  }

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    let dir = null;
    if (k === 'arrowleft' || k === 'a') dir = DIRS.left;
    else if (k === 'arrowright' || k === 'd') dir = DIRS.right;
    else if (k === 'arrowup' || k === 'w') dir = DIRS.up;
    else if (k === 'arrowdown' || k === 's') dir = DIRS.down;
    else if (k === 'enter') { start(); e.preventDefault(); return; }
    if (dir) {
      const active = document.activeElement;
      const tag = active && active.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (active && active.isContentEditable);
      if (!typing) { e.preventDefault(); setDir(dir); }
    }
  });

  startBtn.addEventListener('click', () => { if (over || won) fullReset(); start(); });
  canvas.addEventListener('click', () => canvas.focus());

  // touch swipe
  let touchStart = null;
  canvas.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; touchStart = {x:t.clientX, y:t.clientY}; }, {passive:true});
  canvas.addEventListener('touchend', (e) => {
    if (!touchStart) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) { if (!running) start(); return; }
    if (Math.abs(dx) > Math.abs(dy)) setDir(dx > 0 ? DIRS.right : DIRS.left);
    else setDir(dy > 0 ? DIRS.down : DIRS.up);
  }, {passive:true});

  fullReset();
  setHint('Flechas / WASD para mover · Enter o botón para iniciar');
})();
