
(function() {
    window.addEventListener('load', () => {
     
        const seasonsDiv = document.createElement('div');
        seasonsDiv.id = 'mustafa-seasons-system';
        document.body.appendChild(seasonsDiv);
        const style = document.createElement('style');
        style.innerHTML = `
            #mustafa-seasons-system {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 99999;
                overflow: hidden;
            }
            .falling-item {
                position: absolute;
                top: -50px;
                user-select: none;
                /* أنيميشن السقوط البطيء */
                animation: slowFall linear forwards;
            }
            @keyframes slowFall {
                0% { transform: translateY(0) rotate(0deg); opacity: 0; }
                10% { opacity: 0.8; }
                90% { opacity: 0.8; }
                100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        const month = new Date().getMonth() + 1;
        let isRamadan = false; 
        function createItem() {
            const item = document.createElement('div');
            item.className = 'falling-item';
            
            
            if (isRamadan) {
                item.innerText = Math.random() > 0.5 ? "🌙" : "🏮";
            } else if (month === 12 || month === 1 || month === 2) {
                item.innerText = "❄️"; // شتاء
            } else if (month >= 9 && month <= 11) {
                item.innerText = "🍂"; // خريف
            } else if (month >= 3 && month <= 5) {
                item.innerText = "🌸"; // ربيع
            } else {
                item.innerText = "✨"; // صيف
            }

            
            item.style.left = Math.random() * 100 + "vw";
            item.style.fontSize = Math.random() * 15 + 15 + "px";
            
            const duration = Math.random() * 4 + 8;
            item.style.animationDuration = duration + "s";
            
            seasonsDiv.appendChild(item);

      
            setTimeout(() => { item.remove(); }, duration * 1000);
        }
        setInterval(createItem, 1000);
    });
})();