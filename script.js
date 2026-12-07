
const key = 'bloom-garden-v1';

let flowers = [];

try {
    flowers = JSON.parse(localStorage.getItem(key) || '[]');

    if (!Array.isArray(flowers)) {
        flowers = [];
    }
} catch (error) {
    flowers = [];
}

let selected = '🌷';

const grid = document.getElementById('gardenGrid');

// RENDER THE GARDEN

function render() {

    grid.querySelectorAll('.planted').forEach(item => {
        item.remove();
    });

    document.getElementById('emptyNote').style.display =
        flowers.length ? 'none' : 'block';

    flowers.slice(-30).forEach(flower => {

        const item = document.createElement('div');
        item.className = 'planted';

        const emoji = document.createElement('span');
        emoji.className = 'emoji';
        emoji.textContent = flower.flower;

        const name = document.createElement('small');
        name.textContent = flower.name;
        name.title = flower.wish || flower.name;

        item.append(emoji, name);

        grid.append(item);

    });

    document.getElementById('heroCount').textContent =
        flowers.length;

    document.getElementById('gardenCount').textContent =
        flowers.length + ' ' +
        (flowers.length === 1 ? 'flower' : 'flowers');
}

// FLOWER SELECTION

document.querySelectorAll('.flower-choice').forEach(button => {

    button.addEventListener('click', () => {

        document.querySelectorAll('.flower-choice')
            .forEach(btn => btn.classList.remove('selected'));

        button.classList.add('selected');

        selected = button.dataset.flower;

    });

});

// PLANT A FLOWER

document.getElementById('plantForm')
    .addEventListener('submit', event => {

        event.preventDefault();

        const name = document.getElementById('flowerName')
            .value.trim();

        const wish = document.getElementById('flowerWish')
            .value.trim();

        if (!name) return;

        flowers.push({
            flower: selected,
            name: name,
            wish: wish
        });

        try {
            localStorage.setItem(key, JSON.stringify(flowers));
        } catch (error) {
            showToast('Could not save your flower in this browser.');
            return;
        }

        render();

        event.target.reset();

        selected = '🌷';

        document.querySelectorAll('.flower-choice')
            .forEach(btn => btn.classList.remove('selected'));

        document.querySelector('.flower-choice')
            .classList.add('selected');

        showToast('Your flower has found a home 🌷');

        document.getElementById('garden')
            .scrollIntoView({ behavior: 'smooth' });

    });

// SCROLL FUNCTIONS

function scrollToPlant() {

    document.getElementById('plant')
        .scrollIntoView({ behavior: 'smooth' });

}

function scrollToGarden() {

    document.getElementById('garden')
        .scrollIntoView({ behavior: 'smooth' });

}

// NOTIFICATION

function showToast(message) {

    const toast = document.getElementById('toast');

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);

}

// SHARE WEBSITE

document.getElementById('shareBtn')
    .addEventListener('click', async () => {

        const data = {
            title: 'Bloom — a little corner of the internet',
            text: 'I found a tiny digital garden. Come plant a flower with me ✿',
            url: location.href
        };

        try {

            if (navigator.share) {

                await navigator.share(data);

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(location.href);

                showToast('Link copied! Share Bloom with a friend ✿');

            } else {

                showToast('Copy this page URL to share Bloom ✿');

            }

        } catch (error) {
            // Sharing cancelled or unavailable.
        }

    });

// INITIALIZE

render();