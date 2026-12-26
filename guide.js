// Add & Subtract guide: pulses the thing to tap or type next.
// A's boxes, then +/- and B's boxes, then =, then the play button.
(function () {
    'use strict';
    var typedA = false, typedB = false, complete = false;

    function $(id) { return document.getElementById(id); }
    function shown(el) { return !!el && el.offsetParent !== null; }
    function operandInputs(row) {
        return Array.prototype.filter.call(document.querySelectorAll('#numeral-operand-' + row + ' input.numeral-main'), shown);
    }

    // The elements that should be pulsing right now.
    function targets() {
        var practice = $('practice-panel');
        if (!practice || practice.style.display === 'none') { typedA = typedB = complete = false; return []; }
        var go = $('numeral-go-btn'), next = $('op-next-btn'), at = document.activeElement;

        // A running demo: the next-step button.
        if (shown($('numeral-playback-row'))) return next && !next.disabled ? [next] : [];

        // Quiz: the answer boxes, then the check button.
        var guess = Array.prototype.filter.call(document.querySelectorAll('.numeral-guessable input.numeral-main'), shown);
        if (guess.length) {
            if (guess.indexOf(at) !== -1) return [at];
            var empty = guess.filter(function (i) { return !/[0-9]/.test(i.value); });
            return empty.length ? empty : [go];
        }

        var a = operandInputs('a'), b = operandInputs('b');
        if (complete) return [go];
        if (a.indexOf(at) !== -1) return [at];
        if (b.indexOf(at) !== -1) return !typedB ? [at, $('numeral-op-symbol')] : [at];
        if (typedB) return [go];
        if (typedA) return b.concat($('numeral-op-symbol'));
        return a;
    }

    function update() {
        var want = targets();
        Array.prototype.forEach.call(document.querySelectorAll('.mg-pulse'), function (el) {
            if (want.indexOf(el) === -1) el.classList.remove('mg-pulse');
        });
        want.forEach(function (el) { if (el) el.classList.add('mg-pulse'); });
    }
    function soon() { setTimeout(update, 0); }

    document.addEventListener('DOMContentLoaded', function () {
        var style = document.createElement('style');
        style.textContent = [
            '@keyframes mg-pulse{0%{box-shadow:0 0 0 0 rgba(255,255,255,.95)}70%{box-shadow:0 0 0 9px rgba(78,205,196,0)}100%{box-shadow:0 0 0 0 rgba(78,205,196,0)}}',
            '#practice-panel .mg-pulse{animation:mg-pulse 1.3s ease-out infinite;border-radius:8px}',
            '#practice-panel .numeral-playback-btn.mg-pulse{border-radius:999px}',
            '@media (prefers-reduced-motion:reduce){#practice-panel .mg-pulse{animation:none;box-shadow:0 0 0 3px #fff}}'
        ].join('\n');
        document.head.appendChild(style);

        document.addEventListener('input', function (e) {
            var m = /^numeral-([ab])-/.exec(e.target.id || '');
            if (!m) return;
            if (m[1] === 'a') typedA = true;
            else {
                typedB = true;
                var b = operandInputs('b');
                complete = e.target === b[b.length - 1] && e.target.value !== '';
            }
            soon();
        });
        document.addEventListener('focusin', function (e) {
            if (/^numeral-[ab]-/.test(e.target.id || '')) complete = false;
            soon();
        });
        document.addEventListener('focusout', soon);
        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('#reset-btn,#decimal-toggle-btn,#large-toggle-btn')) typedA = typedB = complete = false;
            soon();
        });
        // Buttons also enable and disable by themselves while a demo runs.
        setInterval(update, 300);
    });
})();
