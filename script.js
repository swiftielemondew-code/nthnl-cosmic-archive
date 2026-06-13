const enterLobbyBtn = document.getElementById('enter-lobby-btn');
const iNoticedBtn = document.getElementById('i-noticed-btn');
const backToMenuBtn = document.getElementById('back-to-menu');

const landingScreen = document.getElementById('landing-screen');
const mainContainer = document.getElementById('main-container');
const mainMenuSection = document.getElementById('main-menu');
const noticedSubmenuSection = document.getElementById('noticed-submenu');

const scrollOverlay = document.getElementById('scroll-overlay');
const scrollLetterContent = document.getElementById('scroll-letter-content');
const closeScrollBtn = document.getElementById('close-scroll-btn');
const memoryTabs = document.querySelectorAll('.memory-tab');

enterLobbyBtn.addEventListener('click', () => {
    landingScreen.classList.add('hidden');
    mainContainer.classList.remove('hidden');
});

iNoticedBtn.addEventListener('click', () => {
    mainMenuSection.classList.add('hidden');
    noticedSubmenuSection.classList.remove('hidden');
});

backToMenuBtn.addEventListener('click', () => {
    noticedSubmenuSection.classList.add('hidden');
    mainMenuSection.classList.remove('hidden');
    memoryTabs.forEach(t => t.classList.remove('active-module'));
});

// --- ARCHIVE DATABASE ---
const letterDatabase = {
    gaming: "Let me guess... your gaming and athletic interests:D \n\nYou love playing Chess; PUBG and Mobile Legends, correct? Kabalo ko no? Yey! Hihi \n\nNA PARA BANG?? \n\nAnd when it comes to sports, you enjoy biking and badminton, just like me! You play basketball as well!",
    food: "I admire your amazing kitchen skills:> \n\nYou cook pako so well (maybe?) HAHA \n\nHonestly, you are far better at it than I am. \n\nAnd I highly appreciate how you find ways to satisfy my cravings; balut, black and pink Samyang noodles, takoyaki, or burger. Yum! 🍳",
    inventory: "I noticed how incredibly generous you are, mahal! \n\nThank you so much for the gifts, the AirPods, grey FUBU jacket, bracelets, the wired keyboard, the lotion and wax you bought for me online. \n\nThank you for the express sends on GCash and for constantly sending me mobile loads like AllNet 3 days, GO99, and UNLI. Thank you, love! 🥹",
    adventures: "I noticed how unforgettable our simple adventures are. \n\nI will never forget the very first time we ate a meal together sa syudad, having fried chicken and rice at Five Star! That memory is forever embedded in my heart. HEHEE! \n\nI also love our casual mall runs to SM, Gaisano, and Robinsons just to pabugnaw lang. Hahaha! Sharing those moments with you felt completely surreal. 🫠",
    nights: "I noticed how beautiful our quiet moments together can be. \n\nI cherish our movie nights where we watch films online via screen share while staying on a video call together. \n\nEven our deep, late night conversations mean the world to me. And yes, when it comes to writing paragraphs on Messenger, I completely understand you, hanee, but please, try to keep your explanations a bit shorter! 🫣🌌",
    affection: "I noticed the way you care for me. \n\nYour warm hugs and sweet kisses are my absolute favorite. And thank you so much for always fixing my hair! 🤪🤪 \n\nI am also so excited about planning a bright, beautiful future together. I dream of us living in Japan or anywhere where we can simply be at peace. I truly anticipate our growth! 🌱",
    style: "I noticed how much of an attractive man you are! \n\nI love your clothing taste, especially when you wear fitted jeans, t-shirts, polos, jackets, and your casual or running shoes. \n\nYour hair is always so sharp. Plus, your overall features, your skin, veiny hands, sharp jawline, and thick brows... you look so manly! 💌💋💫💫",
    academics: "I noticed how much of an incredible, hardworking student you are! Sayu permi mumata, tabang og hikay, sag-ob, adto bukid, bugha, ug uban pa. \n\nAnd also, Congratulations on improving your GPA and getting a 2.2! 🥰 Just keep on thriving, mahal ko! The future awaits for you, for us! ❤️"
};

// Active-Module Engine & Overlay Trigger
memoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const selectedTabKey = tab.getAttribute('data-tab');
        
        memoryTabs.forEach(t => t.classList.remove('active-module'));
        tab.classList.add('active-module');
        
        scrollLetterContent.innerText = letterDatabase[selectedTabKey];
        scrollOverlay.setAttribute('data-active-theme', selectedTabKey);
        
        if (selectedTabKey === 'gaming') {
            scrollOverlay.style.background = "radial-gradient(circle, #070f1a 0%, #010306 100%)";
        } else if (selectedTabKey === 'food') {
            scrollOverlay.style.background = "radial-gradient(circle, #300606 0%, #0d0101 100%)";
        } else if (selectedTabKey === 'inventory') {
            scrollOverlay.style.background = "radial-gradient(circle, #211308 0%, #0a0502 100%)";
        } else if (selectedTabKey === 'adventures') {
            scrollOverlay.style.background = "radial-gradient(circle, #3b0313 0%, #0f0005 100%)";
        } else if (selectedTabKey === 'nights') {
            scrollOverlay.style.background = "radial-gradient(circle, #210a4a 0%, #060112 100%)";
        } else if (selectedTabKey === 'affection') {
            scrollOverlay.style.background = "radial-gradient(circle, #330f05 0%, #0f0301 100%)";
        } else if (selectedTabKey === 'style') {
            scrollOverlay.style.background = "radial-gradient(circle, #131a29 0%, #020408 100%)";
        } else if (selectedTabKey === 'academics') {
            scrollOverlay.style.background = "radial-gradient(circle, #03210d 0%, #010a04 100%)";
        }

        scrollOverlay.classList.remove('hidden');
        setTimeout(() => {
            scrollOverlay.classList.add('open');
        }, 15);
    });
});

closeScrollBtn.addEventListener('click', () => {
    scrollOverlay.classList.remove('open');
    setTimeout(() => {
        scrollOverlay.classList.add('hidden');
        scrollOverlay.style.background = "transparent";
    }, 450);
});

// --- AMPLIFIED STARS AND SPACESHIPS BACKDROP ENGINE ---
const canvas = document.getElementById('galaxy-canvas');
const ctx = canvas.getContext('2d');

function resizeSpaceCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeSpaceCanvas);
resizeSpaceCanvas();

const stars = [];
const spaceships = [];

// Increased density of stellar background particles for wide viewports
for (let i = 0; i < 120; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        glowSpeed: Math.random() * 0.015 + 0.005,
        alpha: Math.random(),
        direction: Math.random() > 0.5 ? 1 : -1
    });
}

for (let i = 0; i < 4; i++) {
    spaceships.push({
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.8),
        scale: Math.random() * 0.6 + 0.45,
        speedX: Math.random() * 0.6 + 0.25,
        glowColor: i % 2 === 0 ? '#00f2fe' : '#9d4ede'
    });
}

function renderCosmicUniverse() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(s => {
        s.alpha += s.glowSpeed * s.direction;
        if (s.alpha > 1 || s.alpha < 0.15) s.direction *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
    });

    spaceships.forEach(ship => {
        ship.x += ship.speedX;
        if (ship.x > canvas.width + 120) {
            ship.x = -90;
            ship.y = Math.random() * (canvas.height * 0.8);
        }

        ctx.save();
        ctx.translate(ship.x, ship.y);
        ctx.scale(ship.scale, ship.scale);

        ctx.beginPath();
        ctx.moveTo(45, 0);   
        ctx.lineTo(0, -10);  
        ctx.lineTo(7, -4);   
        ctx.lineTo(7, 4);    
        ctx.lineTo(0, 10);   
        ctx.closePath();
        ctx.fillStyle = '#090d16';
        ctx.strokeStyle = ship.glowColor;
        ctx.lineWidth = 2.5;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(7, -3);
        ctx.lineTo(-22, 0);
        ctx.lineTo(7, 3);
        ctx.closePath();
        ctx.fillStyle = ship.glowColor;
        ctx.shadowColor = ship.glowColor;
        ctx.shadowBlur = 22;
        ctx.fill();

        ctx.restore();
    });

    requestAnimationFrame(renderCosmicUniverse);
}
renderCosmicUniverse();