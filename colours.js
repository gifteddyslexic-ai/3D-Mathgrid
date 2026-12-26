/*
 * 3D MathGrid - colour schemes: Place / Shape / Rainbow.
 *
 * index.html draws everything from a few base colours, one per place. This file
 * swaps the colour that is SHOWN, never the base colour, so nothing else in the
 * app has to know which scheme is on.
 *
 *   place   - a colour per column (the original; default)
 *   shape   - unit red, rod orange, flat yellow, repeating every three places
 *   rainbow - each digit 1-9 has its own colour, 0 is grey
 *
 * The Powers of Ten mode always uses shape colours.
 */
(function () {
    'use strict';

    var M = window.MathGridColours = {};
    var H = null;          // hooks from index.html
    var ctx = 'build';     // what is being drawn: 'build' or a pile's state
    var cssOnly = false;   // true while index.html writes its CSS colours
    var scheme = 'place';
    try {
        var s = localStorage.getItem('mathgrid-colours');
        if (s === 'shape' || s === 'rainbow') scheme = s;
    } catch (e) { /* storage unavailable */ }

    var RED = 0xff5555, ORANGE = 0xff7700, YELLOW = 0xe0ab00;
    // Digits 0-9. Lightness alternates so neighbours differ without relying on hue.
    var RAINBOW = [0x8a8db0, 0xe53935, 0xffa040, 0xfff066, 0x2e9e48, 0x8ff0c8, 0x0097c4, 0x9fd0ff, 0x6458e0, 0xf08ae8];

    function effective() {
        return window.MathGridZoom && window.MathGridZoom.active ? 'shape' : scheme;
    }

    function shapeMap(hex) {
        var mega = H.megaHex, map = {
            0x00aa00: RED, 0x0077ff: ORANGE, 0xaa00ff: YELLOW,
            0xa56bff: RED, 0x2f66ff: ORANGE, 0x1fd1a5: YELLOW
        };
        map[mega.megaCubes] = RED; map[mega.megaRows] = ORANGE; map[mega.megaLevels] = YELLOW;
        map[mega.million] = RED;
        return map[hex] !== undefined ? map[hex] : hex;
    }

    // Which digit does this base colour stand for in what is being drawn?
    function digitFor(hex) {
        var mega = H.megaHex, key = null, n;
        if (ctx === 'build') {
            var keys = H.decimal()
                ? { 0xa56bff: 'single', 0x2f66ff: 'rows', 0x1fd1a5: 'levels', 0xff5555: 'thousandCubes', 0xff7700: 'thousandRows', 0xe0ab00: 'thousandLevels' }
                : { 0xff5555: 'single', 0xff7700: 'rows', 0xe0ab00: 'levels', 0x00aa00: 'thousandCubes', 0x0077ff: 'thousandRows', 0xaa00ff: 'thousandLevels' };
            keys[mega.megaCubes] = 'megaCubes'; keys[mega.megaRows] = 'megaRows'; keys[mega.megaLevels] = 'megaLevels';
            if (hex === mega.million) return 1;
            key = keys[hex];
            n = key ? H.snapshot()[key] : 1;
        } else {
            key = Object.keys(H.pileHex).filter(function (k) { return H.pileHex[k] === hex; })[0];
            n = key ? ctx[key] : 1;
        }
        // A piece on screen always stands for at least 1.
        return Math.max(1, Math.min(9, n || 0));
    }

    // Called by adjustedSphereColor() in index.html.
    M.map = function (hex) {
        if (!H) return hex;
        var s = effective();
        if (s === 'shape') return shapeMap(hex);
        if (s === 'rainbow' && !cssOnly) return RAINBOW[digitFor(hex)];
        return hex;
    };
    M.context = function (c) { ctx = c; };
    M.forCss = function (on) { cssOnly = on; };

    // ---- Digit readouts -------------------------------------------------
    // These colours are final: saturate them without re-mapping.
    function shown(hex) {
        cssOnly = true;
        var c = H.saturate(hex);
        cssOnly = false;
        return c;
    }
    function css(hex) { return '#' + shown(hex).getHexString(); }
    function rgb(hex) {
        var c = shown(hex);
        return Math.round(c.r * 255) + ',' + Math.round(c.g * 255) + ',' + Math.round(c.b * 255);
    }
    var PLACES = ['units', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands'];
    var EXTRA = [['--dec-thousandths', RED], ['--dec-hundredths', ORANGE], ['--dec-tenths', YELLOW],
                 ['--big-1k', RED], ['--big-10k', ORANGE], ['--big-100k', YELLOW]];

    function setVar(el, name, colour, triple) {
        if (colour === null) { el.style.removeProperty(name); el.style.removeProperty(name + '-rgb'); return; }
        el.style.setProperty(name, colour);
        el.style.setProperty(name + '-rgb', triple);
    }

    var lastPaint = '';
    function paint() {
        if (!H) return;
        var s = effective();
        var cols = document.querySelectorAll('#main-structure-controls .ms-slider-col');
        var cells = document.querySelectorAll('#practice-numeral-panel .numeral-digit');
        var sat = document.getElementById('saturation-slider');
        var sig = [s, sat && sat.value];
        if (s === 'rainbow') {
            cols.forEach(function (c) { sig.push(c.querySelector('.slider-value').textContent); });
            cells.forEach(function (c) { sig.push(c.querySelector('input').value); });
        }
        sig = sig.join('|');
        if (sig === lastPaint) return;
        lastPaint = sig;

        var root = document.documentElement;
        EXTRA.forEach(function (x) {
            if (s === 'shape') setVar(root, x[0], css(x[1]), rgb(x[1]));
            else setVar(root, x[0], null);
        });
        // Build columns: in rainbow each column takes the colour of its digit.
        cols.forEach(function (col) {
            var d = parseInt(col.querySelector('.slider-value').textContent, 10) || 0;
            var hex = RAINBOW[Math.min(9, d)];
            var on = s === 'rainbow';
            PLACES.map(function (p) { return '--color-' + p; }).concat(['--big-1k', '--big-10k', '--big-100k']).forEach(function (name) {
                if (on) setVar(col, name, css(hex), rgb(hex)); else setVar(col, name, null);
            });
        });
        cells.forEach(function (cell) {
            var v = cell.querySelector('input').value;
            cell.style.color = s === 'rainbow' && /^[0-9]$/.test(v) ? css(RAINBOW[+v]) : '';
        });
        document.body.classList.toggle('mg-rainbow', s === 'rainbow');
    }

    var drawn = null;
    // Redraw if the colours on screen should have changed.
    M.sync = function () {
        if (!H) return;
        if (effective() !== drawn) { drawn = effective(); H.recolour(); }
        paint();
    };
    M.get = function () { return scheme; };
    M.set = function (name) {
        scheme = name === 'shape' || name === 'rainbow' ? name : 'place';
        try { localStorage.setItem('mathgrid-colours', scheme); } catch (e) { /* ignore */ }
        M.sync();
    };
    M.attach = function (hooks) {
        H = hooks;
        var style = document.createElement('style');
        style.textContent = 'body.mg-rainbow .numeral-head-cell{color:#c9cbe8!important}';
        document.head.appendChild(style);
        M.sync();
        setInterval(paint, 120); // digits change from sliders, typing and demos
    };
})();
