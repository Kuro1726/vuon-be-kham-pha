'use strict';

(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const effects = new Set();
    let lastLeaf = 0;
    let leafIndex = 0;
    let previousX = 0;
    let previousY = 0;

    function clearEffects() {
        for (const effect of effects) effect.remove();
        effects.clear();
    }

    function placeEffect(className, x, y, lifetime) {
        if (effects.size >= 24) {
            const oldest = effects.values().next().value;
            oldest.remove();
            effects.delete(oldest);
        }
        const effect = document.createElement('span');
        effect.className = className;
        effect.setAttribute('aria-hidden', 'true');
        effect.style.left = `${x}px`;
        effect.style.top = `${y}px`;
        document.body.append(effect);
        effects.add(effect);
        setTimeout(() => { effect.remove(); effects.delete(effect); }, lifetime);
        return effect;
    }

    document.addEventListener('pointerdown', (event) => {
        if (motion.matches || !event.isPrimary || event.button !== 0) return;
        const burst = placeEffect('tap-burst', event.clientX, event.clientY, 650);
        for (let index = 0; index < 5; index++) {
            const petal = document.createElement('i');
            const angle = index * Math.PI * 2 / 5 - Math.PI / 2;
            petal.style.setProperty('--dx', `${Math.cos(angle) * 29}px`);
            petal.style.setProperty('--dy', `${Math.sin(angle) * 29}px`);
            petal.style.setProperty('--turn', `${index * 72}deg`);
            burst.append(petal);
        }
    }, { passive: true });

    document.addEventListener('pointermove', (event) => {
        if (motion.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
        if (event.timeStamp - lastLeaf < 45 || Math.hypot(event.clientX - previousX, event.clientY - previousY) < 8) return;
        lastLeaf = event.timeStamp;
        previousX = event.clientX;
        previousY = event.clientY;
        const leaf = placeEffect('pointer-leaf', event.clientX + 7, event.clientY + 12, 1150);
        leaf.style.setProperty('--leaf-color', ['#54ae46', '#76be40', '#3ca66a'][leafIndex % 3]);
        leaf.style.setProperty('--leaf-turn', leafIndex++ % 2 ? '12deg' : '-32deg');
    }, { passive: true });

    motion.addEventListener('change', () => { if (motion.matches) clearEffects(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearEffects(); });
})();
