document.addEventListener("DOMContentLoaded", () => {
    const loadingScreen = document.getElementById("loadingScreen");
    const mainContent = document.getElementById("mainContent");
    const bgMusic = document.getElementById("bg-music");
    const volumeControl = document.getElementById("volume");
    const musicToggle = document.getElementById("musicToggle");

    // Hotspots
    const doorBtn = document.getElementById("doorBtn");
    const computerBtn = document.getElementById("computerBtn");
    const notebookBtn = document.getElementById("notebookBtn");
    const catBtn = document.getElementById("catBtn");

    // RPG box & tiến độ
    const rpgSpeaker = document.getElementById("rpgSpeaker");
    const rpgText = document.getElementById("rpgText");
    const progressCount = document.getElementById("progressCount");
    const giftBtn = document.getElementById("giftBtn");

    // Popup Sổ tay
    const popup = document.getElementById("popup");
    const closePopupBtn = document.getElementById("closePopup");
    const popupImage = document.getElementById("popupImage");
    const popupText = document.getElementById("popupText");
    const popupAudioWrapper = document.getElementById("popupAudio");
    const popupAudio = document.getElementById("popupMusic");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");

    // Popup ảnh phóng to & Quà tuổi 18 & Cảnh mưa
    const imageOverlay = document.getElementById("imageOverlay");
    const enlargedImage = document.getElementById("enlargedImage");
    const closeOverlayBtn = document.getElementById("closeOverlay");
    const birthdayModal = document.getElementById("birthdayModal");
    const closeBirthdayBtn = document.getElementById("closeBirthday");
    const replayConfettiBtn = document.getElementById("replayConfettiBtn");
    const partyScene = document.getElementById("partyScene");
    const fireworksCanvas = document.getElementById("fireworksCanvas");
    const polaroidGrid = document.getElementById("polaroidGrid");
    const cakeWrapper = document.getElementById("cakeWrapper");
    const blowBtn = document.getElementById("blowBtn");
    const wishStatus = document.getElementById("wishStatus");
    const backBtn = document.getElementById("backBtn");

    // ===== DỮ LIỆU NỘI DUNG (bạn thoải mái thêm trang sổ tay / câu thoại ở đây) =====
    const notebookPages = [
        {
            text: "Trong đây sẽ là đoạn tâm sự khá dài nên là hãy chuẩn bị tinh thần đi muahahahahaha hoặc nếu m không muốn đọc thì có thể out ra:P.",
            audio: "music/001 Title.mp3"
            // image: "image/ten-anh.jpg"  <-- bỏ comment nếu muốn thêm ảnh cho trang này
        },
        {
            text: "Bất ngờ phết nhờ=)) Không ngờ đã 4 năm rồi đấy hoặc 5 năm nhưng mà cũng khá bất ngờ khi mà mình làm bạn lâu như vậy.",
            audio: "music/OMORI OST-010.mp3"
        },
        {
            text: "Thật sự lúc đầu sau khi chia tay thì t thấy khó làm bạn với m lắm vì nhiều lí do ấy, chắc m cũng hiểu nên là thật sự có lúc t cảm thấy hơi bị khó xử và định cắt đứt với m rồi...",
            audio:"music/Datto Music.mp3"
        },
        {
            text: "Nhưng mà may là mình vẫn còn làm bạn=)). T vẫn nhớ hồi trước m có nói là muốn làm bạn với t đến năm 18 tuổi hay sao ấy, thật sự thì t cũng không nhớ lắm nên là t cũng cố gắng không tỏ ra quá xa cách với m.",
            audio: "music/Datto Music2.mp3"
        },
        {
            text: "Và yes sir, mình đã làm được=)) t đã làm bạn với m đến năm 18 tuổi rồi và có thể lâu hơn nữa, t mong là lâu hơn nữa:v. Dù sao thì đến đây là kết thúc cho những gì mà t muốn nói rồi, sau đây là món quà của t dành tặng cho m, dở quá thì cho t xin lỗi nha tại t không có năng khiếu trong cái này:') ngồi chỉnh tới chỉnh lui vẫn nghe như c:("
        },
        {
            audio: "music/18sai.mp3"
        }
    ];

    const computerQuotes = [
        "Nếu có lỗi xảy ra mong hãy bỏ qua :')",
        "Mong m có thể sống thật hạnh phúc ở tuổi 18 này...",
        "Wow wow, vậy là 18 tuổi rồi ha:P",
        "Cũng gần năm mới rồi nên là chúc m năm mới vui vẻ<3"
    ];

    const catQuotes = [
        "Meo~ (Muốn ta chúc sinh nhật à, Meo?)",
        "Meo...  (Sinh nhật vui vẻ nhé, Meo~)",
        "Gừ... meo~ (Bấm thử những thứ khác đi đừng chọc ta nữa, Meo!!!)"
    ];
    const polaroidMemories = [
        {
            image: "image/Memories.jpg",
            caption: "Ăn giải luôn nè",
            note: "Quá là đỉnh cao đẳng cấp luôn ấy chứ, chúc mừng nha>:D"
        },
        {
            image: "image/Memories1.jpg",
            caption: "Let's goo 8/10 nè",
            note: "Quả nghỉ hè huyền thoại vcl nhể=)))."
        },
        {
            image: "image/20-11.jpg",
            caption: "20-11 cùng 9/10 br br ",
            note: "Ngày Nhà Giáo Việt Nam nè:0 "
        },
        {
            image: "image/KyYeu.jpg",
            caption: "Wow wow wow ảnh kỷ yếu nè",
            note: "Cay Phú lên trễ nên không chụp full được, gần được 1 năm rồi ấy chứ ít gì đâu"
        }
    ];

    // ===== TRẠNG THÁI =====
    let currentPage = 0;
    let isMutedByUser = false;
    let birthdayUnlocked = false;
    let computerIndex = -1;
    let catIndex = -1;
    let rpgTimer = null;
    let notebookTimer = null;
    const discoveredItems = new Set();

    bgMusic.volume = parseFloat(volumeControl.value);
    popupAudio.volume = parseFloat(volumeControl.value);

    // ===== HIỆU ỨNG NỀN SAO PIXEL =====
    function initStarfield() {
        const canvas = document.getElementById("starfield");
        const ctx = canvas.getContext("2d");
        let stars = [];

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const count = Math.min(75, Math.floor((canvas.width * canvas.height) / 14000));
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() < 0.7 ? 2 : 3,
                speedY: 0.08 + Math.random() * 0.2,
                alpha: Math.random(),
                delta: (Math.random() * 0.012 + 0.004) * (Math.random() < 0.5 ? 1 : -1),
                pink: Math.random() < 0.25
            }));
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const s of stars) {
                s.y -= s.speedY;
                if (s.y < -4) {
                    s.y = canvas.height + 4;
                    s.x = Math.random() * canvas.width;
                }
                s.alpha += s.delta;
                if (s.alpha <= 0.15 || s.alpha >= 0.9) s.delta *= -1;

                ctx.fillStyle = s.pink
                    ? `rgba(255, 164, 199, ${s.alpha})`
                    : `rgba(255, 255, 255, ${s.alpha * 0.75})`;
                ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
            }
            requestAnimationFrame(draw);
        }

        window.addEventListener("resize", resize);
        resize();
        draw();
    }
    initStarfield();

    // ===== NHẠC NỀN (tự mở khóa khi chạm lần đầu trên Mobile/PC) =====
    function tryPlayBgMusic() {
        if (isMutedByUser || !popup.classList.contains("hidden")) return;
        bgMusic.play()
            .then(() => { musicToggle.textContent = "🔊"; })
            .catch(() => { musicToggle.textContent = "🔇"; });
    }

    document.addEventListener("pointerdown", () => {
        if (bgMusic.paused && !isMutedByUser && popup.classList.contains("hidden")) {
            tryPlayBgMusic();
        }
    }, { once: true });

    musicToggle.addEventListener("click", () => {
        if (bgMusic.paused) {
            isMutedByUser = false;
            tryPlayBgMusic();
        } else {
            isMutedByUser = true;
            bgMusic.pause();
            musicToggle.textContent = "🔇";
        }
    });

    volumeControl.addEventListener("input", () => {
        const vol = parseFloat(volumeControl.value);
        bgMusic.volume = vol;
        popupAudio.volume = vol;
        musicToggle.textContent = vol === 0 ? "🔇" : "🔊";
    });

    // ===== HIỆU ỨNG GÕ CHỮ =====
    function typeInto(element, text, speed, timerSetter, timerGetter) {
        clearTimeout(timerGetter());
        element.textContent = "";
        let i = 0;
        function step() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                timerSetter(setTimeout(step, speed));
            }
        }
        step();
    }

    function showRpgDialogue(speaker, message) {
        rpgSpeaker.textContent = speaker;
        typeInto(rpgText, message, 32, (t) => { rpgTimer = t; }, () => rpgTimer);
    }

    // ===== TIẾN ĐỘ KHÁM PHÁ & QUÀ TUỔI 18 =====
    function markDiscovered(itemName, btnEl) {
        if (!discoveredItems.has(itemName)) {
            discoveredItems.add(itemName);
            btnEl.classList.add("discovered");
            progressCount.textContent = `${discoveredItems.size}/4`;

            if (discoveredItems.size === 4 && !birthdayUnlocked) {
                birthdayUnlocked = true;
                giftBtn.classList.remove("hidden");
                launchConfetti(45);
            }
        }
    }

    function launchConfetti(amount = 65) {
        const colors = ["#ff7eb9", "#ffa4c7", "#ffffff", "#ffe066", "#a0e7e5"];
        for (let i = 0; i < amount; i++) {
            const piece = document.createElement("div");
            piece.className = "confetti-piece";
            piece.style.left = `${Math.random() * 100}vw`;
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDuration = `${2.2 + Math.random() * 2}s`;
            piece.style.animationDelay = `${Math.random() * 0.4}s`;
            document.body.appendChild(piece);
            piece.addEventListener("animationend", () => piece.remove());
        }
    }

    // ===== SỰ KIỆN 4 MÓN ĐỒ =====
    // 1. Máy tính (hỗ trợ cả click PC lẫn chạm Mobile)
    computerBtn.addEventListener("click", () => {
        markDiscovered("computer", computerBtn);
        computerIndex = (computerIndex + 1) % computerQuotes.length;
        showRpgDialogue("Máy tính", computerQuotes[computerIndex]);
    });

    // 2. Bé mèo đen
    catBtn.addEventListener("click", () => {
        markDiscovered("cat", catBtn);
        catIndex = (catIndex + 1) % catQuotes.length;
        showRpgDialogue("Mèo đen", catQuotes[catIndex]);

        const heart = document.createElement("span");
        heart.className = "floating-heart";
        heart.textContent = "💗";
        catBtn.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    });

    // 3. Sổ tay
    function displayNotebookPage(index) {
        const page = notebookPages[index];

        if (page.image) {
            popupImage.src = page.image;
            popupImage.classList.remove("hidden");
        } else {
            popupImage.src = "";
            popupImage.classList.add("hidden");
        }

        typeInto(popupText, page.text || "", 34, (t) => { notebookTimer = t; }, () => notebookTimer);

        if (page.audio) {
            popupAudioWrapper.classList.remove("hidden");
            if (popupAudio.getAttribute("src") !== page.audio) {
                popupAudio.src = page.audio;
            }
            bgMusic.pause();
            popupAudio.play().catch(() => {});
        } else {
            popupAudio.pause();
            popupAudio.removeAttribute("src");
            popupAudioWrapper.classList.add("hidden");
        }

        pageIndicator.textContent = `${index + 1} / ${notebookPages.length}`;
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === notebookPages.length - 1;
    }

    function openPopup() {
        markDiscovered("notebook", notebookBtn);
        currentPage = 0;
        popup.classList.remove("hidden");
        displayNotebookPage(currentPage);
    }

    function closePopup() {
        popup.classList.add("hidden");
        clearTimeout(notebookTimer);
        popupAudio.pause();
        popupAudio.currentTime = 0;
        tryPlayBgMusic();
    }

    notebookBtn.addEventListener("click", openPopup);
    closePopupBtn.addEventListener("click", closePopup);
    popup.addEventListener("click", (e) => {
        if (e.target === popup) closePopup();
    });

    prevBtn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            displayNotebookPage(currentPage);
        }
    });

    nextBtn.addEventListener("click", () => {
        if (currentPage < notebookPages.length - 1) {
            currentPage++;
            displayNotebookPage(currentPage);
        }
    });

    popupAudio.addEventListener("ended", () => {
        tryPlayBgMusic();
    });

    // Phóng to ảnh trong sổ tay
    popupImage.addEventListener("click", () => {
        if (!popupImage.src) return;
        enlargedImage.src = popupImage.src;
        imageOverlay.classList.remove("hidden");
    });

    function closeImageOverlay() {
        imageOverlay.classList.add("hidden");
    }
    closeOverlayBtn.addEventListener("click", closeImageOverlay);
    imageOverlay.addEventListener("click", (e) => {
        if (e.target === imageOverlay) closeImageOverlay();
    });

    // 4. Cánh cửa trắng → Cảnh tiệc sinh nhật (Polaroid + Bánh kem 18 + Pháo hoa)
    const tilts = ["-3.5deg", "2.5deg", "-2deg", "3deg"];
    polaroidMemories.forEach((item, idx) => {
        const slot = document.createElement("div");
        slot.className = "polaroid-slot";
        slot.style.setProperty("--tilt", tilts[idx % tilts.length]);

        const card = document.createElement("div");
        card.className = "polaroid-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.innerHTML = `
            <div class="polaroid-inner">
                <div class="polaroid-front">
                    <div class="polaroid-photo-wrap">
                        <img src="${item.image}" alt="${item.caption}">
                        <button type="button" class="zoom-photo-btn" aria-label="Phóng to ảnh" title="Phóng to ảnh">🔍</button>
                    </div>
                    <div class="polaroid-caption">${item.caption}</div>
                </div>
                <div class="polaroid-back">
                    <span class="polaroid-back-title">✦ Kỷ niệm #${idx + 1} ✦</span>
                    <p class="polaroid-back-note">${item.note}</p>
                </div>
            </div>
        `;

        const imgEl = card.querySelector("img");
        const zoomBtn = card.querySelector(".zoom-photo-btn");

        // Nếu chưa có file ảnh thật, thay bằng icon và ẩn luôn nút phóng to
        imgEl.addEventListener("error", () => {
            imgEl.parentElement.innerHTML = `<span class="polaroid-fallback">📸</span>`;
        });

        // Bấm nút kính lúp -> mở #imageOverlay mà không làm lật tấm Polaroid
        zoomBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            enlargedImage.src = item.image;
            enlargedImage.alt = item.caption;
            imageOverlay.classList.remove("hidden");
        });

        // Bấm vào phần còn lại của tấm ảnh -> lật mặt sau đọc lời nhắn
        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.classList.toggle("flipped");
            }
        });

        slot.appendChild(card);
        polaroidGrid.appendChild(slot);
    });

    // Hệ thống pháo hoa pixel trên Canvas (chỉ chạy khi đang mở cảnh tiệc)
    const fwCtx = fireworksCanvas.getContext("2d");
    let fwAnimId = null;
    let rockets = [];
    let sparks = [];
    const fwColors = ["#ff7eb9", "#ffe066", "#a0e7e5", "#ffd6a5", "#caffbf", "#bdb2ff", "#ffffff"];

    function resizeFireworks() {
        fireworksCanvas.width = window.innerWidth;
        fireworksCanvas.height = window.innerHeight;
    }

    function launchFirework(targetX, targetY) {
        const startX = targetX + (Math.random() - 0.5) * 80;
        rockets.push({
            x: startX,
            y: fireworksCanvas.height,
            tx: targetX,
            ty: targetY,
            color: fwColors[Math.floor(Math.random() * fwColors.length)]
        });
    }

    function explodeAt(x, y, color) {
        const count = window.innerWidth < 600 ? 28 : 42;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
            const speed = 1.6 + Math.random() * 3.8;
            sparks.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                decay: 0.014 + Math.random() * 0.015,
                size: Math.random() < 0.6 ? 3 : 4,
                color: Math.random() < 0.3 ? "#ffffff" : color
            });
        }
    }

    function fireSalvo(times = 5) {
        for (let i = 0; i < times; i++) {
            setTimeout(() => {
                if (partyScene.classList.contains("hidden")) return;
                const x = fireworksCanvas.width * (0.15 + Math.random() * 0.7);
                const y = fireworksCanvas.height * (0.14 + Math.random() * 0.36);
                launchFirework(x, y);
            }, i * 240);
        }
    }

    function animateFireworks() {
        fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

        for (let i = rockets.length - 1; i >= 0; i--) {
            const r = rockets[i];
            r.x += (r.tx - r.x) * 0.12;
            r.y += (r.ty - r.y) * 0.12;
            fwCtx.fillStyle = r.color;
            fwCtx.fillRect(Math.round(r.x), Math.round(r.y), 3, 7);

            if (Math.hypot(r.tx - r.x, r.ty - r.y) < 12) {
                explodeAt(r.tx, r.ty, r.color);
                rockets.splice(i, 1);
            }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.055; // trọng lực rơi nhẹ
            s.vx *= 0.985;
            s.alpha -= s.decay;

            if (s.alpha <= 0) {
                sparks.splice(i, 1);
            } else {
                fwCtx.globalAlpha = s.alpha;
                fwCtx.fillStyle = s.color;
                fwCtx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
            }
        }
        fwCtx.globalAlpha = 1;
        fwAnimId = requestAnimationFrame(animateFireworks);
    }

    function startFireworksEngine() {
        resizeFireworks();
        window.addEventListener("resize", resizeFireworks);
        if (!fwAnimId) animateFireworks();
        fireSalvo(3);
    }

    function stopFireworksEngine() {
        window.removeEventListener("resize", resizeFireworks);
        if (fwAnimId) {
            cancelAnimationFrame(fwAnimId);
            fwAnimId = null;
        }
        rockets = [];
        sparks = [];
        fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    }

    // Chạm vào bầu trời để bắn pháo hoa ngay tại vị trí bấm
    partyScene.addEventListener("click", (e) => {
        if (e.target.closest("button, .polaroid-card, .cake-wrapper")) return;
        launchFirework(e.clientX, e.clientY);
    });

    // Tương tác thổi nến bánh kem tuổi 18
    let candlesBlown = false;
    function toggleCandles() {
        candlesBlown = !candlesBlown;
        cakeWrapper.classList.toggle("blown", candlesBlown);

        if (candlesBlown) {
            wishStatus.textContent = "Yayyy! Điều ước tuổi 18 của cậu nhất định sẽ thành sự thật ✨🎉";
            blowBtn.textContent = "Thắp lại nến";
            fireSalvo(6);
            launchConfetti(55);
        } else {
            wishStatus.textContent = "Nhắm mắt ước một điều thật đẹp rồi thổi nến nhé 🕯️";
            blowBtn.textContent = "Thổi nến tuổi 18";
        }
    }

    blowBtn.addEventListener("click", toggleCandles);
    cakeWrapper.addEventListener("click", toggleCandles);

    // Mở & đóng cảnh tiệc sinh nhật
    doorBtn.addEventListener("click", () => {
        markDiscovered("door", doorBtn);
        mainContent.classList.add("hidden");
        partyScene.classList.remove("hidden");
        partyScene.scrollTop = 0;
        startFireworksEngine();
    });

    backBtn.addEventListener("click", () => {
        stopFireworksEngine();
        partyScene.classList.add("hidden");
        mainContent.classList.remove("hidden");
        showRpgDialogue("Cánh cửa trắng", "Bất cứ lúc nào muốn ngắm pháo hoa hay xem lại ảnh kỷ niệm, cứ mở cửa nhé!");
        tryPlayBgMusic();
    });

    // Thiệp quà sinh nhật tuổi 18
    giftBtn.addEventListener("click", () => {
        birthdayModal.classList.remove("hidden");
        launchConfetti(80);
    });

    closeBirthdayBtn.addEventListener("click", () => birthdayModal.classList.add("hidden"));
    birthdayModal.addEventListener("click", (e) => {
        if (e.target === birthdayModal) birthdayModal.classList.add("hidden");
    });
    replayConfettiBtn.addEventListener("click", () => launchConfetti(80));

    // ===== TẮT MÀN HÌNH LOADING =====
    setTimeout(() => {
        loadingScreen.classList.add("fade-hidden");
        mainContent.classList.remove("hidden");
        requestAnimationFrame(() => {
            document.querySelector(".fade-in")?.classList.add("visible");
        });
        tryPlayBgMusic();
    }, 1600);
});