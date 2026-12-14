const box = document.querySelector('.box');
const gifts = document.querySelector('.gifts')
const letter = document.querySelector('.letter')
const flowers = document.querySelector('#flowers')
const present = document.querySelector('#present')
const interactiveItems = [letter,flowers,present]
const itemMessages = new Map([
    [flowers, "Sorry I can't buy you real flowers :'("],
    [present, "Hmm I wonder what your gift is..."]
]);
const caption = document.createElement('p');
caption.className = 'item-caption';
document.body.appendChild(caption);

box.addEventListener('mouseenter', () => {
    box.classList.add('is-animating');
});

box.addEventListener('animationend', () => {
    box.classList.remove('is-animating');
});

box.addEventListener('click', () => {
    box.classList.add('clicked');
    gifts.classList.add('clicked');
});

interactiveItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
        if (!item.classList.contains('focused')) {
            item.classList.add('pop');
        }
    });

    item.addEventListener('animationend', (e) => {
        if (e.animationName.startsWith('pop')) {
            item.classList.remove('pop');
        }
    });

    item.addEventListener('click', (e) => {
        e.stopPropagation();
        const isAlreadyFocused = item.classList.contains('focused');

        interactiveItems.forEach((el) => {
            if (el.classList.contains('focused')) {
                el.classList.remove('focused');
                gifts.appendChild(el);
            }
        });
        document.body.classList.remove('has-focus');

        if (!isAlreadyFocused) {
            item.classList.remove('pop');
            document.body.appendChild(item);
            item.classList.add('focused');
            document.body.classList.add('has-focus');

            caption.textContent = itemMessages.get(item);
            caption.classList.add('visible');
        }
    });
});

document.body.addEventListener('click', () => {
    interactiveItems.forEach((el) => {
        if (el.classList.contains('focused')) {
            el.classList.remove('focused');
            gifts.appendChild(el);
            caption.classList.remove('visible')
        }
    });
    document.body.classList.remove('has-focus');
});