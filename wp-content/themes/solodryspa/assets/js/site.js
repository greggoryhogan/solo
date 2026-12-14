(() => {
    const drawer = document.getElementById('solo-menu-drawer');
    const nav = document.getElementById('solo-primary-nav');
    const toggle = document.querySelector('.solo-menu-toggle[aria-controls="solo-menu-drawer"]');

    if (!drawer || !nav || !toggle || typeof drawer.showModal !== 'function') {
        return;
    }

    let closing = false;

    async function closeDrawer() {
        if (!drawer.open || closing) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            typeof drawer.animate !== 'function') {
            drawer.close();
            return;
        }

        closing = true;
        drawer.classList.add('is-closing');
        const animation = drawer.animate([
            { transform: window.getComputedStyle(drawer).transform },
            { transform: 'translateX(100%)' },
        ], { duration: 250, easing: 'ease-in', fill: 'forwards' });
        await animation.finished.catch(() => {});
        drawer.close();
        animation.cancel();
        drawer.classList.remove('is-closing');
        closing = false;
    }

    drawer.append(nav);
    toggle.addEventListener('click', () => {
        drawer.showModal();
        toggle.setAttribute('aria-expanded', 'true');
    });
    drawer.addEventListener('close', () => {
        toggle.setAttribute('aria-expanded', 'false');
    });
    drawer.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeDrawer();
    });
    drawer.querySelector('form[method="dialog"]').addEventListener('submit', (event) => {
        event.preventDefault();
        closeDrawer();
    });
    drawer.addEventListener('click', (event) => {
        if (event.target !== drawer) {
            return;
        }

        const bounds = drawer.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
            closeDrawer();
        }
    });
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a[href]') && !event.defaultPrevented &&
            !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            closeDrawer();
        }
    });
    toggle.hidden = false;
})();

document.querySelectorAll('table').forEach((table) => {
    // Ignore empty spacer rows when matching cells to column headers.
    const [header, ...rows] = Array.from(table.rows).filter(row => row.cells.length);
    const headings = header ? Array.from(header.cells) : [];
    const labels = headings.map(cell => cell.textContent.trim());
    const hasHeader = table.tHead
        ? table.tHead.rows.length === 1 && table.tHead.rows[0] === header
        : headings.every(cell => cell.tagName === 'TH' && cell.scope !== 'row');
    const isSimpleRow = row => row.cells.length === labels.length &&
        Array.from(row.cells).every(cell => cell.colSpan === 1 && cell.rowSpan === 1);

    if (hasHeader && labels.length > 1 && labels.slice(1).every(Boolean) &&
        rows.length && isSimpleRow(header) && rows.every(isSimpleRow) &&
        !table.querySelector('table')) {
        table.classList.add('solo-table-stack');
        header.classList.add('solo-table-head');
        rows.forEach(row => {
            Array.from(row.cells).forEach((cell, index) => {
                if (labels[index]) {
                    cell.dataset.soloLabel = labels[index];
                }
            });
        });
        return;
    }

    if (table.closest('.solo-table-scroll')) {
        return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'solo-table-scroll';
    table.before(wrapper);
    wrapper.append(table);
});
