// description des propriétées d'une partie d'un jeu quelconque 
const N = GAME.size;
const $ = id => document.getElementById(id);
const COLORS = ['Bleu', 'Jaune'];
const LABEL = { h: 'horizontal', v: 'vertical' };
let board, turn, stock, history, winner;
const cellElements = new Map();

const orientationOf = p => p === 0 ? $('orientation').value : ($('orientation').value === 'h' ? 'v' : 'h');

// Cases voisines : 4 sur un plateau carré, 6 sur un hexagone (coordonnées axiales)
const DIRECTIONS = [[0, 1], [0, -1], [1, 0], [-1, 0], ...(GAME.hex ? [[1, -1], [-1, 1]] : [])];
const key = (r, c) => `${r},${c}`;

// Dessiner le plateau : toutes les cases du plateau, sous la forme [ligne, colonne]
function allCells() {
    const size = GAME.hex ? 2 * N - 1 : N;
    const cells = [];
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (!GAME.hex || (r + c >= N - 1 && r + c <= 3 * N - 3)) cells.push([r, c]);
        }
    }
    return cells;
}

// TODO : surement à modifier si y a la containte "coin"
// Case libre et, si la contrainte « couleur » est active, sans voisine de la couleur du joueur
const isFree = (r, c, p) => board.get(key(r, c)) === null &&
    !(GAME.noSameColor && DIRECTIONS.some(([dr, dc]) => board.get(key(r + dr, c + dc)) === p));


// Les cases couvertes par une pièce commençant en (r, c), ou null si le coup est illégal
function piece(r, c, p) {
    const cells = [[r, c]];
    if (GAME.domino) cells.push(orientationOf(p) === 'v' ? [r + 1, c] : [r, c + 1]);
    return cells.every(([y, x]) => isFree(y, x, p)) ? cells : null;
}


// La case cliquée est la première moitié du domino, sinon la seconde
function moveAt(r, c) {
    const move = piece(r, c, turn);
    if (move || !GAME.domino) return move;
    return orientationOf(turn) === 'v' ? piece(r - 1, c, turn) : piece(r, c - 1, turn);
}

const canPlay = p => stock[p] > 0 && allCells().some(([r, c]) => piece(r, c, p));

const cellAt = (r, c) => cellElements.get(key(r, c));
const coord = ([r, c]) => String.fromCharCode(65 + c) + (r + 1);


// Pour avoir un preview au survolle de la souris quand le coup est possible
function preview(r, c, on) {
    const move = winner === null && moveAt(r, c);
    if (move) move.forEach(([y, x]) => cellAt(y, x).classList.toggle('preview', on));
}

function play(r, c) {
    const move = winner === null && moveAt(r, c);
    if (!move) {
        $('status').textContent = 'Illegal move';
        return;
    }
    const o = orientationOf(turn);
    // TODO : peut etre a modifier quand on place des pièces qui ne sont ni domino ni un
    move.forEach(([y, x], i) => {
        board.set(key(y, x), turn);
        cellAt(y, x).classList.add('p' + turn);
        if (GAME.domino) cellAt(y, x).classList.add((i ? 'second-' : 'first-') + o);
    });
    document.querySelectorAll('.preview').forEach(e => e.classList.remove('preview'));
    stock[turn]--;
    history.push(`${GAME.players[turn]} : ${move.map(coord).join('-')}`);
    turn = 1 - turn;
    update();
}

function update() {
    if (!canPlay(turn)) winner = 1 - turn;
    const detail = GAME.domino ? `, ${LABEL[orientationOf(turn)]}` : '';
    $('status').textContent = winner === null
        ? `${GAME.players[turn]}'s turn (${COLORS[turn]}${detail})`
        : `Game over: ${GAME.players[winner]} (${COLORS[winner]}) wins, ` +
        `${GAME.players[1 - winner]} (${COLORS[1 - winner]}) can no longer play.`;
    $('orientation').disabled = history.length > 0;
    $('players').replaceChildren(...GAME.players.map((name, p) => {
        const line = document.createElement('p');
        line.textContent = `${name} (${COLORS[p]}): ${GAME.domino ? LABEL[orientationOf(p)] + ', ' : ''}${stock[p]} pieces`;
        return line;
    }));
    $('history').replaceChildren(...history.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
    }));
    [...$('board').children].forEach(cell => cell.disabled = winner !== null);
}

function newGame() {
    const cells = allCells();
    board = new Map(cells.map(([r, c]) => [key(r, c), null]));
    turn = 0; winner = null; history = []; stock = [GAME.stock, GAME.stock];
    cellElements.clear();
    // dimensions du plateau, l'unité étant la largeur d'une case
    const width = GAME.hex ? 2 * N - 1 : N;
    const cellHeight = GAME.hex ? 2 / Math.sqrt(3) : 1;
    const rowStep = GAME.hex ? cellHeight * 0.75 : 1;
    const height = (width - 1) * rowStep + cellHeight;
    $('board').className = GAME.hex ? 'hex' : 'square';
    $('board').style.aspectRatio = `${width} / ${height}`;
    $('board').replaceChildren(...cells.map(([r, c]) => {
        const cell = document.createElement('button');
        cell.className = 'cell' + (!GAME.hex && (r + c) % 2 ? ' dark' : '');
        const x = GAME.hex ? c + (r - (N - 1)) / 2 : c;
        Object.assign(cell.style, {
            left: `${100 * x / width}%`, top: `${100 * r * rowStep / height}%`,
            width: `${100 / width}%`, height: `${100 * cellHeight / height}%`
        });
        cell.setAttribute('aria-label', coord([r, c]));
        cell.onclick = () => play(r, c);
        cell.onmouseenter = cell.onfocus = () => preview(r, c, true);
        cell.onmouseleave = cell.onblur = () => preview(r, c, false);
        cellElements.set(key(r, c), cell);
        return cell;
    }));
    update();
}

$('restart').onclick = newGame;
$('orientation').onchange = update;
$('rules').textContent = GAME.rules;
newGame();