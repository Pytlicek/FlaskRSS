/* Resizable sidebar; width persisted in localStorage (per browser). */
(function () {
    'use strict';
    var KEY = 'sidebarWidth', MIN = 110, MAX = 480, DEFAULT = 200;
    var root = document.documentElement;

    function clamp(w) { return Math.min(MAX, Math.max(MIN, w)); }
    function apply(w) { root.style.setProperty('--sidebar-w', w + 'px'); }

    var saved = parseInt(localStorage.getItem(KEY), 10);
    apply(isNaN(saved) ? DEFAULT : clamp(saved));   // before first paint, no flicker

    document.addEventListener('DOMContentLoaded', function () {
        var sidebar = document.getElementById('sidebarMenu');
        if (!sidebar) { return; }
        var handle = document.createElement('div');
        handle.className = 'sidebar-resizer';
        handle.title = 'Drag to resize, double-click to reset';
        sidebar.appendChild(handle);

        var width = isNaN(saved) ? DEFAULT : clamp(saved);

        handle.addEventListener('pointerdown', function (e) {
            e.preventDefault();
            handle.setPointerCapture(e.pointerId);
            handle.classList.add('dragging');
            document.body.classList.add('sidebar-resizing');
        });
        handle.addEventListener('pointermove', function (e) {
            if (!handle.classList.contains('dragging')) { return; }
            width = clamp(Math.round(e.clientX));
            apply(width);
        });
        function stop() {
            if (!handle.classList.contains('dragging')) { return; }
            handle.classList.remove('dragging');
            document.body.classList.remove('sidebar-resizing');
            localStorage.setItem(KEY, width);
        }
        handle.addEventListener('pointerup', stop);
        handle.addEventListener('pointercancel', stop);
        handle.addEventListener('dblclick', function () {
            width = DEFAULT;
            apply(width);
            localStorage.removeItem(KEY);
        });
    });
})();
