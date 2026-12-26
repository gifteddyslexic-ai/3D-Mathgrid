// Scroll wheel for choosing a digit in Add & Subtract, in place of the phone keyboard.
// Drag up or down on a digit box to spin it, or tap the box and tap a number.
// (A computer keyboard still types into the boxes as before.)
(function () {
    'use strict';
    var ROW = 40, box = null, wheel = null, value = 0, drag = null;

    function mod(n) { return ((n % 10) + 10) % 10; }
    function digitBox(el) {
        return el && el.matches && el.matches('#practice-panel input.numeral-main') && !el.disabled ? el : null;
    }

    function draw() {
        Array.prototype.forEach.call(wheel.children, function (row, i) {
            row.textContent = mod(value + i - 2);
            row.setAttribute('data-step', i - 2);
        });
    }
    function open(input) {
        close();
        box = input;
        value = parseInt(input.value, 10) || 0;
        wheel = document.createElement('div');
        wheel.className = 'mg-wheel';
        wheel.setAttribute('aria-hidden', 'true');
        for (var i = 0; i < 5; i++) wheel.appendChild(document.createElement('div'));
        wheel.style.color = getComputedStyle(input).color;
        document.body.appendChild(wheel);
        var r = input.getBoundingClientRect(), w = Math.max(56, r.width + 18), h = ROW * 5 + 8;
        wheel.style.width = w + 'px';
        wheel.style.left = Math.max(4, Math.min(window.innerWidth - w - 4, r.left + r.width / 2 - w / 2)) + 'px';
        wheel.style.top = Math.max(4, Math.min(window.innerHeight - h - 4, r.top + r.height / 2 - h / 2)) + 'px';
        draw();
    }
    function close() {
        if (wheel) wheel.remove();
        wheel = box = drag = null;
    }
    // Put the chosen digit in the box, the same way typing it would.
    function commit() {
        var input = box, digit = value;
        close();
        if (!input || input.disabled) return;
        input.focus({ preventScroll: true });
        input.value = String(digit);
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function turn(steps) { value = mod(value + steps); draw(); }

    document.addEventListener('pointerdown', function (e) {
        var input = digitBox(e.target), onWheel = wheel && wheel.contains(e.target);
        if (!input && !onWheel) { close(); return; }
        if (e.button > 0) return;
        e.preventDefault();
        if (input) { open(input); input.focus({ preventScroll: true }); }
        drag = { id: e.pointerId, y: e.clientY, from: value, moved: false,
                 step: onWheel ? e.target.getAttribute('data-step') : null };
        var holder = input || wheel;
        try { holder.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ }
    }, true);
    document.addEventListener('pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var dy = drag.y - e.clientY;
        if (Math.abs(dy) > 8) drag.moved = true;
        if (drag.moved) { value = mod(drag.from + Math.round(dy / (ROW * 0.8))); draw(); }
    }, true);
    document.addEventListener('pointerup', function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var d = drag;
        drag = null;
        if (d.moved) commit();                                 // spun: take that digit
        else if (d.step !== null) { turn(Number(d.step)); commit(); } // tapped a number on the wheel
        // a plain tap on the box leaves the wheel open
    }, true);
    document.addEventListener('pointercancel', close, true);
    document.addEventListener('wheel', function (e) {
        var input = digitBox(e.target);
        if (!input && !(wheel && wheel.contains(e.target))) return;
        e.preventDefault();
        if (input && input !== box) open(input);
        turn(e.deltaY > 0 ? 1 : -1);
    }, { passive: false, capture: true });
    document.addEventListener('keydown', function () { close(); }, true);
    window.addEventListener('scroll', close, true);

    document.addEventListener('DOMContentLoaded', function () {
        var style = document.createElement('style');
        style.textContent = [
            '#practice-panel input.numeral-main{touch-action:none;caret-color:transparent;cursor:ns-resize;user-select:none;-webkit-user-select:none}',
            '.mg-wheel{position:fixed;z-index:2000;padding:4px 0;background:#14152e;border:1.5px solid #4ecdc4;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6);touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;font:bold 1.6rem/40px ui-monospace,Menlo,Consolas,monospace;text-align:center}',
            '.mg-wheel div{height:40px;opacity:.35}',
            '.mg-wheel div:nth-child(2),.mg-wheel div:nth-child(4){opacity:.65}',
            '.mg-wheel div:nth-child(3){opacity:1;font-size:2rem;background:rgba(78,205,196,.25)}'
        ].join('\n');
        document.head.appendChild(style);
        Array.prototype.forEach.call(document.querySelectorAll('#practice-panel input.numeral-main'), function (input) {
            input.setAttribute('inputmode', 'none'); // no phone keyboard
        });
    });
})();
