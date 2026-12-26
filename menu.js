/*
 * 3D MathGrid - logo row, settings (gear) menu and screen layout.
 *
 * The controls that move into the menu are the SAME elements index.html made,
 * so their existing behaviour comes with them. Nothing is deleted.
 */
(function () {
    'use strict';

    function $(sel) { return document.querySelector(sel); }
    function el(tag, cls, html) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (html !== undefined) e.innerHTML = html;
        return e;
    }
    function zoomOn() { return !!(window.MathGridZoom && window.MathGridZoom.active); }
    function addsubOn() { return $('#mode-tab-addsub').classList.contains('active'); }

    var CSS = [
        // Full-height column, so the 3D view takes whatever height is left.
        '.container{display:flex;flex-direction:column;min-height:100vh;min-height:100dvh}',
        '.app-container{flex:1;height:auto;margin-bottom:0}',
        '.canvas-container{height:auto;min-height:260px}',
        '#scene-container{position:absolute;inset:0}',
        'body.zg-on .canvas-container{min-height:470px}',
        '@media (max-width:1200px){.canvas-container{flex:1 1 0;height:auto}.controls-sidebar{flex:none}}',
        '@media (max-width:480px){.canvas-container{height:auto}}',

        // Logo row
        'header{position:relative;min-height:48px;margin-bottom:8px;padding:2px 0;display:flex;flex-direction:column;justify-content:center}',
        'header h1{font-size:1.5rem;margin:0;line-height:1.15}',
        '.mg-mode{font-size:.75rem;color:#4ecdc4;line-height:1.2}',
        '.mg-hbtns{position:absolute;right:0;top:50%;transform:translateY(-50%);display:flex;gap:6px}',
        '.mg-hbtns .info-btn,.mg-hbtns .tool-btn,.mg-gear{position:static;transform:none;width:36px;height:36px;border-radius:50%;opacity:1;border:1px solid #44487a;background:#1a1b36;color:#f2f3ff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}',
        '.mg-gear svg{width:19px;height:19px}',
        '.mg-gear[aria-expanded="true"]{border-color:#4ecdc4;color:#4ecdc4;background:#10242a}',
        '@media (max-width:480px){header h1{font-size:1.15rem}}',
        '@media (max-width:380px){header{align-items:flex-start}header h1{font-size:1.05rem}.mg-hbtns .info-btn,.mg-hbtns .tool-btn,.mg-gear{width:34px;height:34px}}',
        '#shape-toggle-btn,.canvas-tools{display:none!important}',

        // Menu
        '.mg-menu{display:none;position:absolute;right:10px;top:62px;z-index:900;width:340px;max-width:calc(100% - 20px);max-height:calc(100vh - 74px);max-height:calc(100dvh - 74px);overflow-y:auto;overscroll-behavior:contain;background:#12132a;border:1px solid #34375f;border-radius:14px;padding:10px 12px;box-shadow:0 16px 40px rgba(0,0,0,.6)}',
        '.mg-menu.mg-open{display:block}',
        '.mg-lab{font-size:.72rem;color:#9a9cc0;margin:10px 0 5px;display:flex;justify-content:space-between}',
        '.mg-menu>.mg-lab:first-child{margin-top:0}',
        '.mg-menu .mode-tabs{flex-direction:column;gap:6px;margin:0;max-width:none}',
        '.mg-menu .mode-tab{justify-content:flex-start;min-height:44px;font-size:.9rem}',
        '.mg-menu .mode-tab-group .op-icon-quiz{width:52px;font-size:.7rem}',
        '.mg-menu .op-icon-quiz:disabled{opacity:.35;cursor:default}',
        '.mg-seg{display:flex;padding:3px;border-radius:12px;background:#15162c;border:1px solid #2a2c4c}',
        '.mg-seg button{flex:1;min-height:38px;border:0;border-radius:9px;background:transparent;color:#9a9cc0;font:800 .9rem inherit;font-family:inherit;cursor:pointer}',
        '.mg-seg button[aria-pressed="true"]{background:#4ecdc4;color:#0a0a1a}',
        '.mg-seg button:disabled{opacity:.4;cursor:default}',
        '.mg-opts .decimal-toggle{display:flex;width:100%;min-height:40px;align-items:center;justify-content:space-between;flex-direction:row-reverse;margin:0 0 4px}',
        '.mg-opts .gap-control{flex-direction:column;align-items:stretch;gap:2px;margin:4px 0 0}',
        '.mg-opts .gap-control input[type="range"]{-webkit-appearance:auto;appearance:auto;background:none;accent-color:#4ecdc4}',
        '.mg-opts .mg-hide{display:none!important}',
        '.mg-menu .bottom-saturation-control{margin:10px 0 0;max-width:none}',
        '.mg-menu .bottom-saturation-control .slider-container{margin:0}',

        // Add & Subtract: the number panel sits at the bottom of the screen.
        '#practice-panel{position:relative;margin-top:0}',
        '#practice-panel .practice-numeral-panel{position:static;margin:0 auto;width:310px;max-width:100%;background:none;border:0;box-shadow:none;padding:0}',
        '#practice-panel .numeral-row,#practice-panel .numeral-playback-row{justify-content:center}',
        '#practice-panel .numeral-row,#practice-panel .numeral-place-heads{gap:5px}',
        '#practice-panel .numeral-digit,#practice-panel .numeral-head-cell{width:34px}',
        '#practice-panel .large-mode .numeral-digit,#practice-panel .large-mode .numeral-head-cell,#practice-panel .decimal-mode .numeral-digit,#practice-panel .decimal-mode .numeral-head-cell{width:28px}',
        '#practice-panel .numeral-op,#practice-panel .numeral-op-spacer,#practice-panel .numeral-guess-sign{width:40px;min-width:40px}',
        '#practice-panel #numeral-operand-a input.numeral-main,#practice-panel #numeral-operand-b input.numeral-main,#practice-panel .numeral-guessable input.numeral-main{width:100%;height:40px;border:1.5px solid #4ecdc4;border-radius:8px;background:rgba(78,205,196,.12)}',
        '#practice-panel input.numeral-main:not(:disabled):focus{background:rgba(78,205,196,.4);box-shadow:0 0 0 2px #4ecdc4}',
        '#practice-panel button.numeral-operator-btn,#practice-panel button.numeral-go-btn{height:40px;justify-content:center;padding:0;border:1.5px solid #4ecdc4;border-radius:8px;background:rgba(78,205,196,.12);color:#fff;font-size:1.3rem}',
        '#practice-panel button.numeral-go-btn{background:#4ecdc4;color:#0a0a1a}',
        '#practice-panel button.numeral-operator-btn:disabled,#practice-panel button.numeral-go-btn:disabled{opacity:.4}',
        '#practice-panel .numeral-playback-row{gap:12px;margin-top:8px}',
        '#practice-panel .numeral-playback-btn{min-width:72px;min-height:48px;font-size:1.3rem;border:1.5px solid #4ecdc4;color:#fff}',
        '#practice-panel .numeral-row-tag{margin:0 8px 0 0;flex:0 0 1em}',
        // Add & Subtract text: a box in front of the 3D view, so it takes no screen space of its own.
        '.mg-box{display:none;position:absolute;left:8px;right:8px;top:8px;z-index:20;max-width:460px;margin:0 auto;background:rgba(18,19,42,.9);border:1px solid rgba(78,205,196,.55);border-radius:12px;padding:7px 34px 7px 10px;box-shadow:0 8px 24px rgba(0,0,0,.45)}',
        '.mg-box.mg-open{display:block}',
        '.mg-box-text{max-height:84px;overflow-y:auto;text-align:center}',
        '.mg-box #operation-caption{font-size:.76rem;line-height:1.35;font-weight:400;margin:0;padding:0;background:none;color:#e6e7f5}',
        '.mg-box #quiz-feedback{margin:0 0 4px}',
        '.mg-box-x,.mg-box-chip{border:0;cursor:pointer;font-family:inherit;color:#4ecdc4}',
        '.mg-box-x{position:absolute;right:2px;top:2px;width:30px;height:30px;background:transparent;font-size:1.2rem}',
        '.mg-box-chip{display:none;position:absolute;left:8px;top:8px;z-index:20;min-height:30px;padding:0 10px;border-radius:15px;background:rgba(18,19,42,.9);border:1px solid rgba(78,205,196,.55);font-size:.75rem}',
        '.mg-box-chip.mg-open{display:block}',
        '#practice-panel .info-pill{position:absolute;right:8px;top:8px;margin:0;z-index:2}',
        '#practice-panel .numeral-mode-row:empty{display:none}'
    ].join('\n');

    var GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.600 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

    var ui = {};

    function segment(label, items, onPick) {
        var wrap = el('div', '');
        wrap.appendChild(el('div', 'mg-lab', label));
        var seg = el('div', 'mg-seg');
        seg.setAttribute('role', 'group');
        seg.setAttribute('aria-label', label);
        var buttons = {};
        items.forEach(function (it) {
            var b = el('button', '', it[1]);
            b.type = 'button';
            b.dataset.v = it[0];
            b.addEventListener('click', function () { onPick(it[0]); sync(); });
            buttons[it[0]] = b;
            seg.appendChild(b);
        });
        wrap.appendChild(seg);
        return { wrap: wrap, buttons: buttons };
    }
    function press(buttons, value) {
        for (var k in buttons) buttons[k].setAttribute('aria-pressed', k === value ? 'true' : 'false');
    }

    function sync() {
        if (!ui.menu) return;
        var zoom = zoomOn(), add = addsubOn();
        var mode = add ? 'Add & Subtract' : (zoom ? 'Powers of Ten' : 'Place Value');
        if (ui.mode.textContent !== mode) ui.mode.textContent = mode;
        $('#mode-tab-placevalue').classList.toggle('active', !add && !zoom);
        ui.powers.classList.toggle('active', zoom);

        press(ui.shape.buttons, $('#shape-toggle-btn').getAttribute('data-shape'));
        var colours = window.MathGridColours;
        press(ui.colours.buttons, zoom ? 'shape' : (colours ? colours.get() : 'place'));
        for (var k in ui.colours.buttons) ui.colours.buttons[k].disabled = zoom && k !== 'shape';

        ui.pvOpts.style.display = !add && !zoom ? '' : 'none';
        ui.addOpts.style.display = add ? '' : 'none';
        ui.optsLab.style.display = zoom ? 'none' : '';
        // Big numbers is not available while Decimals is on.
        $('#large-toggle-btn').classList.toggle('mg-hide', $('#decimal-toggle-btn').getAttribute('aria-pressed') === 'true');
        if (colours) colours.sync();
    }

    function open(yes) {
        ui.menu.classList.toggle('mg-open', yes);
        ui.gear.setAttribute('aria-expanded', yes ? 'true' : 'false');
        if (yes) sync();
    }

    function build() {
        var style = el('style'); style.textContent = CSS; document.head.appendChild(style);
        var header = $('header');

        ui.mode = el('div', 'mg-mode', 'Place Value');
        header.querySelector('h1').after(ui.mode);

        // Right of the logo row: gear, (i), bin.
        var right = el('div', 'mg-hbtns');
        ui.gear = el('button', 'mg-gear', GEAR);
        ui.gear.type = 'button'; ui.gear.id = 'mg-gear';
        ui.gear.title = 'Settings'; ui.gear.setAttribute('aria-label', 'Settings');
        ui.gear.setAttribute('aria-expanded', 'false');
        right.appendChild(ui.gear);
        right.appendChild($('#info-btn'));
        right.appendChild($('#reset-btn'));
        header.appendChild(right);
        // In Powers of Ten the bin goes back to 10^0 and leaves Build alone.
        header.addEventListener('click', function (e) {
            if (!zoomOn() || !e.target.closest('#reset-btn')) return;
            e.stopPropagation();
            $('button[aria-label="Reset to 10 to the power 0"]').click();
        }, true);

        ui.menu = el('div', 'mg-menu');
        ui.menu.id = 'mg-menu';
        ui.menu.setAttribute('role', 'dialog');
        ui.menu.setAttribute('aria-label', 'Settings');
        $('.container').appendChild(ui.menu); // in the page first: moved controls are looked up by id

        // Mode: the app's own mode buttons, with Powers of Ten between them.
        ui.menu.appendChild(el('div', 'mg-lab', 'Mode'));
        var tabs = $('.mode-tabs');
        var group = el('div', 'mode-tab-group');
        ui.powers = el('button', 'mode-tab', '<i class="fas fa-magnifying-glass"></i> Powers of Ten');
        ui.powers.type = 'button'; ui.powers.id = 'mode-tab-powers';
        var quiz = el('button', 'op-icon-btn op-icon-quiz', 'Quiz');
        quiz.type = 'button'; quiz.id = 'powers-quiz-btn'; quiz.disabled = true;
        quiz.title = 'Quiz is not available in Powers of Ten yet';
        group.appendChild(ui.powers); group.appendChild(quiz);
        tabs.insertBefore(group, tabs.children[1]);
        ui.menu.appendChild(tabs);

        ui.powers.addEventListener('click', function () {
            if (addsubOn()) $('#mode-tab-placevalue').click();
            window.MathGridZoom.enter();
            sync();
        });
        $('#mode-tab-placevalue').addEventListener('click', function () { window.MathGridZoom.exit(); sync(); });
        $('#mode-tab-addsub').addEventListener('click', sync);
        // Place Value's Quiz belongs to Build: leave Powers of Ten first.
        tabs.addEventListener('click', function (e) {
            if (zoomOn() && e.target.closest('#pv-quiz-btn')) window.MathGridZoom.exit();
        }, true);

        ui.shape = segment('Pieces', [['sphere', 'Spheres'], ['cube', 'Cubes']], function (v) {
            if ($('#shape-toggle-btn').getAttribute('data-shape') !== v) $('#shape-toggle-btn').click();
        });
        ui.menu.appendChild(ui.shape.wrap);
        ui.colours = segment('Colours', [['place', 'Place'], ['shape', 'Shape'], ['rainbow', 'Rainbow']], function (v) {
            if (window.MathGridColours) window.MathGridColours.set(v);
        });
        ui.menu.appendChild(ui.colours.wrap);

        ui.optsLab = el('div', 'mg-lab', 'Options for this mode');
        ui.menu.appendChild(ui.optsLab);
        ui.pvOpts = el('div', 'mg-opts');
        ui.pvOpts.appendChild($('#pv-decimal-toggle-btn'));
        ui.pvOpts.appendChild($('#pv-nine-toggle-btn'));
        ui.addOpts = el('div', 'mg-opts');
        ui.addOpts.appendChild($('#decimal-toggle-btn'));
        ui.addOpts.appendChild($('#large-toggle-btn'));
        ui.addOpts.appendChild($('.gap-control'));
        ui.menu.appendChild(ui.pvOpts);
        ui.menu.appendChild(ui.addOpts);
        ui.addOpts.addEventListener('click', function () { setTimeout(sync, 0); });

        var satLabel = $('.bottom-saturation-control .slider-label span');
        satLabel.textContent = 'Colour saturation';
        ui.menu.appendChild($('.bottom-saturation-control'));

        ui.gear.addEventListener('click', function () { open(!ui.menu.classList.contains('mg-open')); });
        document.addEventListener('pointerdown', function (e) {
            if (!ui.menu.contains(e.target) && !ui.gear.contains(e.target)) open(false);
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });

        // Add & Subtract: number panel at the bottom, its instructions inside it.
        var panel = $('#practice-numeral-panel'), practice = $('#practice-panel');
        practice.insertBefore(panel, practice.firstChild);
        textBox($('.canvas-container'), practice);

        // Keep the 3D picture the right size when the panels around it change.
        if (window.ResizeObserver) {
            new ResizeObserver(function () { window.dispatchEvent(new Event('resize')); }).observe($('.canvas-container'));
        }
        sync();
    }

    // The Add & Subtract step text, in a box on top of the 3D view. Closing it
    // leaves a small "Show text" button; it stays closed until reopened.
    var box, chip, closed = false;
    function textBox(view, practice) {
        box = el('div', 'mg-box');
        var x = el('button', 'mg-box-x'), body = el('div', 'mg-box-text');
        x.type = 'button'; x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Hide text');
        body.appendChild($('#quiz-feedback'));
        body.appendChild($('#operation-caption'));
        body.setAttribute('aria-live', 'polite');
        box.appendChild(x); box.appendChild(body);
        chip = el('button', 'mg-box-chip');
        chip.type = 'button'; chip.textContent = 'Show text';
        view.appendChild(box); view.appendChild(chip);
        function show() {
            var on = practice.style.display !== 'none';
            box.classList.toggle('mg-open', on && !closed);
            chip.classList.toggle('mg-open', on && closed);
        }
        function set(v) { closed = v; show(); window.dispatchEvent(new Event('resize')); }
        x.addEventListener('click', function () { set(true); });
        chip.addEventListener('click', function () { set(false); });
        if (window.MutationObserver) new MutationObserver(show).observe(practice, { attributes: true, attributeFilter: ['style'] });
        show();
    }

    // textSpace: pixels at the top of the 3D view that the text box covers.
    window.MathGridMenu = { sync: sync, textSpace: function () { return box && !closed ? 104 : 0; } };
    // index.html starts its app on DOMContentLoaded; build after it has.
    document.addEventListener('DOMContentLoaded', build);
})();
