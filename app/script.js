function handleAction(link) {
    if (link.startsWith('mailto:')) {
        window.location.href = link.replace(/\(at\)/g, '@');
    } else {
        window.open(link, '_blank');
    }
}

// --- DATA ---
const fallbackData = {
        "$schema": "./lines.schema.json",
        "stations": [
            {
                "id": "pipeline-platz",
                "title": "Pipeline-Platz",
                "subtitle": "DevOps – Spirit, Werkzeuge und Infrastruktur",
                "description": "Lerne die Grundlagen von DevOps, CI/CD und Cloud-Native-Entwicklung – praxisnah mit den Tools und Prozessen der HUK. In einem durchgängigen Beispielprojekt (Frontend/Backend) baust du eine CI/CD-Pipeline vom Quellcode zum gebauten Artefakt auf. Ideal für Entwickler, die moderne Build-Prozesse verstehen und anwenden wollen. Mit Fokus auf Git, Maven/NPM, Jenkins und Nexus.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an DevOps – Spirit, Werkzeuge und Infrastruktur&body=Ich interessiere mich für den Kurs \"DevOps – Spirit, Werkzeuge und Infrastruktur\" (Haltestelle: Pipeline-Platz).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "api-allee",
                "title": "API-Allee",
                "subtitle": "Design von RESTful APIs",
                "description": "Tauche in die Grundlagen moderner REST-APIs ein – von den Prinzipien bis zur Praxis. Du lernst, REST-konforme Schnittstellen im Kontext von Microservices zu designen und mit OpenAPI zu dokumentieren. Dabei berücksichtigen wir auch die REST-Guidelines und Architekturvorgaben der HUK. Ideal für Entwickler, die saubere, wartbare und zukunftsfähige APIs erstellen wollen.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Design von RESTful APIs&body=Ich interessiere mich für den Kurs \"Design von RESTful APIs\" (Haltestelle: API-Allee).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "lambda-lane",
                "title": "Lambda-Lane (über Garbage-Gasse)",
                "subtitle": "Java-Vertiefung",
                "description": "In den weiterführenden Entwickler-Kursen ist es wichtig, dass Du die Sprachgrundlagen beherrschst. Dieser Kurs findet sehr individuell statt, abhängig von den Anwesenden. So können Java-Grundlagen aufgefrischt, spezielle (oft problematische) Sprach-Features geübt und weiterführende Konzepte bzw. Funktionen kennengelernt werden. Das Ziel des Kurses ist, für die anstehenden Kurse (Spring Boot, Quarkus) fit zu sein.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Java-Vertiefung&body=Ich interessiere mich für den Kurs \"Java-Vertiefung\" (Haltestelle: Lambda-Lane (über Garbage-Gasse)).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "mockstadt",
                "title": "Mockstadt (am Testfalltor)",
                "subtitle": "Java – Automatisierte Tests",
                "description": "Gute Tests sind das Rückgrat stabiler Software – besonders in CI/CD-Pipelines. In diesem Modul lernst du, mit JUnit, Mockito, AssertJ und Cucumber aussagekräftige, wartbare Tests zu schreiben. Du verstehst die Testpyramide, übst Test Driven Development und entwickelst praxisnah eigene Testfälle. Ideal für Java-Entwickler, die Qualität systematisch sichern wollen. Auch dieser Kurs ist vorbereitend auf Spring-Boot- bzw. Quarkus-Seminare.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Java – Automatisierte Tests&body=Ich interessiere mich für den Kurs \"Java – Automatisierte Tests\" (Haltestelle: Mockstadt (am Testfalltor)).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "springfield-ortseingang",
                "title": "Springfield (Ortseingang)",
                "subtitle": "Spring Boot – Grundlagen mit REST & JPA",
                "description": "In diesem praxisnahen Modul entwickelst Du mit Spring Boot eine vollständige REST-API – inklusive Datenbankanbindung mit JPA. Die Entwicklung erfolgt dabei weitestgehend Test-Driven. Du lernst die Kernkonzepte von Spring Web MVC kennen, strukturierst sauberen Code in einer Schichtenarchitektur und berücksichtigst die Anforderungen an Cloud-Native-Anwendungen.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Spring Boot – Grundlagen mit REST & JPA&body=Ich interessiere mich für den Kurs \"Spring Boot – Grundlagen mit REST & JPA\" (Haltestelle: Springfield (Ortseingang)).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "springfield-clean-code-kreuz",
                "title": "Springfield (Clean-Code-Kreuz)",
                "subtitle": "Spring Boot – Vertiefung",
                "description": "In diesem Modul vertiefst du deine Spring-Boot-Kenntnisse und optimierst Deinen Code nach Clean-Code-Prinzipien. Du lernst die Fallstricke bei der Implementierung von Spring-Boot-Tests sowie moderne Konzepte wie Events und AOP gezielt einzusetzen.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Spring Boot – Vertiefung&body=Ich interessiere mich für den Kurs \"Spring Boot – Vertiefung\" (Haltestelle: Springfield (Clean-Code-Kreuz)).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "supersonic-steig",
                "title": "Supersonic-Steig (Am DevMode-Dock)",
                "subtitle": "Quarkus – Grundlagen mit REST und JPA",
                "description": "In diesem praxisorientierten Modul baust Du mit Quarkus eine vollständige REST-API – inklusive nahtloser Datenbankintegration über JPA. Die Umsetzung erfolgt dabei überwiegend testgetrieben. Du berücksichtigst die Prinzipien von Cloud-Native-Anwendungen.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Quarkus – Grundlagen mit REST und JPA&body=Ich interessiere mich für den Kurs \"Quarkus – Grundlagen mit REST und JPA\" (Haltestelle: Supersonic-Steig (Am DevMode-Dock)).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "topic-tor",
                "title": "Zum Topic-Tor",
                "subtitle": "Event-basierte Kommunikation mit Kafka",
                "description": "Entdecke, wie Microservices effizient über Kafka kommunizieren. Du lernst die Konzepte von Kafka und die Konsequenzen für das Design des Nachrichtenversands sowie die Fehlerbehandlung. Der Kurs ist für Spring-Boot- sowie Quarkus-Entwickler verfügbar.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Event-basierte Kommunikation mit Kafka&body=Ich interessiere mich für den Kurs \"Event-basierte Kommunikation mit Kafka\" (Haltestelle: Zum Topic-Tor).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "docker-dock",
                "title": "Am Docker-Dock",
                "subtitle": "Grundlagen: Docker-Container für Entwickler",
                "description": "Hier lernst Du die Grundlagen der Containerisierung und von Docker kennen. Du erörterst den Mehrwert von Containern in modernen DevOps-Umgebungen. In den Übungen baust Du eigene Images und integrierst sie in CI/CD-Pipelines.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Grundlagen: Docker-Container für Entwickler&body=Ich interessiere mich für den Kurs \"Grundlagen: Docker-Container für Entwickler\" (Haltestelle: Am Docker-Dock).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "podstetten",
                "title": "Podstetten (Containerhof)",
                "subtitle": "Kubernetes und OpenShift für Entwickler",
                "description": "Lerne, Anwendungscontainer in OpenShift zu deployen – praxisnah in der HUK-Umgebung. Du lernst die wichtigsten Kubernetes-Ressourcen kennen und baust automatisierte CI/CD-Pipelines.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Kubernetes und OpenShift für Entwickler&body=Ich interessiere mich für den Kurs \"Kubernetes und OpenShift für Entwickler\" (Haltestelle: Podstetten (Containerhof)).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            },
            {
                "id": "ng-zone",
                "title": "NG-Zone",
                "subtitle": "Angular-Grundlagen",
                "description": "In diesem Seminar lernst du die Grundlagen von Typescript, NPM und Angular kennen. Du entwickelst eigene Komponenten, nutzt Datenbindung, Services, RxJS und automatisierte Tests.",
                "action": {
                    "link": "mailto:academy(at)atvantage.com?subject=Interesse an Angular-Grundlagen&body=Ich interessiere mich für den Kurs \"Angular-Grundlagen\" (Haltestelle: NG-Zone).",
                    "description": "Email an ATVANTAGE Academy senden",
                    "title": "Das interessiert mich"
                }
            }
        ],
        "lines": [
            {
                "id": "42",
                "name": "DevOps-Grundlagen",
                "stations": [
                    "pipeline-platz",
                    "api-allee",
                    "docker-dock",
                    "podstetten"
                ]
            },
            {
                "id": "8080",
                "name": "Backend Developer (Spring)",
                "color": "#6DB33F",
                "stations": [
                    "api-allee",
                    "springfield-ortseingang",
                    "springfield-clean-code-kreuz",
                    "topic-tor",
                    "docker-dock"
                ]
            },
            {
                "id": "1024",
                "name": "Backend Developer (Quarkus)",
                "color": "#4695EB",
                "stations": [
                    "api-allee",
                    "supersonic-steig",
                    "topic-tor",
                    "docker-dock"
                ]
            },
            {
                "id": "1010",
                "name": "Frontend Developer",
                "color": "#E40035",
                "stations": [
                    "api-allee",
                    "ng-zone",
                    "docker-dock"
                ]
            },
            {
                "id": "1337",
                "name": "Java-Auffrischung",
                "stations": [
                    "lambda-lane",
                    "mockstadt",
                    "api-allee"
                ]
            }
        ],
        "action": {
            "link": "mailto:academy(at)atvantage.com?subject=Anfrage&body=Ich interessiere mich für eine individuelle Beratung.",
            "description": "Email an ATVANTAGE Academy senden",
            "title": "Beratung anfragen"
        }
    };

const lineOrder = ["42", "1010", "1024", "8080", "1337"];

const coordinateMap = {
    "pipeline-platz": { x: 0.1, y: 0.28 },
    "api-allee": { x: 0.35, y: 0.28 },
    "ng-zone": { x: 0.55, y: 0.48 },
    "docker-dock": { x: 0.75, y: 0.28 },
    "podstetten": { x: 0.9, y: 0.28 },
    "lambda-lane": { x: 0.1, y: 0.68 },
    "mockstadt": { x: 0.3, y: 0.68 },
    "springfield-ortseingang": { x: 0.52, y: 0.68 },
    "springfield-clean-code-kreuz": { x: 0.65, y: 0.68 },
    "supersonic-steig": { x: 0.45, y: 0.88 },
    "topic-tor": { x: 0.75, y: 0.58 }
};

let activeData = fallbackData;
let zoomScale = 1.0;
const canvas = document.getElementById('metroCanvas');
const ctx = canvas.getContext('2d');
const wrapper = document.getElementById('canvas-wrapper');
const viewport = document.getElementById('map-viewport');
const modal = document.getElementById('detailModal');
const modalBody = document.getElementById('modal-body');
const tooltip = document.getElementById('canvas-tooltip');
let hoveredStationId = null;

let isDown = false;
let startX, startY, scrollLeft, scrollTop;
let isDragging = false;
let initialPinchDist = 0;

// --- FARB-LOGIK ---
const colorPalette = ["#f97316", "#06b6d4", "#ec4899", "#8b5cf6", "#eab308", "#3b82f6"];
let lineColorsMap = {};

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
}

function isColorSimilar(hex1, hex2) {
    const c1 = hexToRgb(hex1), c2 = hexToRgb(hex2);
    const dist = Math.sqrt(Math.pow(c1.r - c2.r, 2) + Math.pow(c1.g - c2.g, 2) + Math.pow(c1.b - c2.b, 2));
    return dist < 80;
}

function initLineColors() {
    lineColorsMap = {};
    const takenColors = activeData.lines.filter(l => l.color).map(l => l.color);
    activeData.lines.forEach(line => {
        if (line.color) lineColorsMap[line.id] = line.color;
        else {
            let bestColor = "#ffffff";
            for (let candidate of colorPalette) {
                if (!takenColors.some(taken => isColorSimilar(candidate, taken))) {
                    bestColor = candidate;
                    break;
                }
            }
            lineColorsMap[line.id] = bestColor;
            takenColors.push(bestColor);
        }
    });
}

function getLineColor(lineId) { return lineColorsMap[lineId] || '#ffffff'; }

async function initData() {
    try {
        const response = await fetch('lines.json');
        if (response.ok) activeData = await response.json();
    } catch (e) { }
    initLineColors();
    renderLegend();

    if (activeData.action) {
        const globalBtn = document.getElementById('global-action-btn');
        if (globalBtn) {
            globalBtn.title = activeData.action.description;
            globalBtn.innerHTML = `<span class="btn-text-content"><span class="btn-main-text">${activeData.action.title}</span><span class="action-desc-mobile">${activeData.action.description}</span></span> <i class="fa-solid fa-paper-plane ml-2 text-[8px]"></i>`;
            globalBtn.onclick = () => handleAction(activeData.action.link);
        }
    }

    resize();
    autoFit();
    handleHash();
}

// --- ANCHOR HANDLING ---
function safeUpdateHash(newHash) {
    try {
        if (newHash === '') {
            if (window.location.hash) {
                history.pushState("", document.title, window.location.pathname + window.location.search);
            }
        } else if (window.location.hash !== '#' + newHash) {
            window.location.hash = newHash;
        }
    } catch (e) {
        if (newHash !== '') window.location.hash = newHash;
    }
}

function showHero() {
    document.getElementById('hero-section').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => safeUpdateHash(''), 500);
}

function openPrintTab() {
    const currentBaseUrl = window.location.href.split('#')[0];
    window.open(currentBaseUrl + '#print', '_blank');
}

window.addEventListener('scroll', () => {
    if (document.body.classList.contains('printing-active')) return;
    const controls = document.getElementById('ui-controls');
    const heroHeight = document.getElementById('hero-section').offsetHeight;
    if (window.scrollY > heroHeight * 0.4) {
        controls.classList.add('visible');
        if (modal.style.display !== 'flex' && window.location.hash === '') safeUpdateHash('map-section');
    } else {
        controls.classList.remove('visible');
        if (window.scrollY < 50 && modal.style.display !== 'flex') safeUpdateHash('');
    }
});

// --- DRUCKANSICHT GENERIEREN ---
function renderPrintView() {
    // 1. Map Capture
    draw();
    const mapImage = document.getElementById('print-map-image');
    mapImage.src = canvas.toDataURL("image/png");

    // 2. Stationen Liste
    const listContainer = document.getElementById('print-station-list');
    listContainer.innerHTML = activeData.stations.map(s => `
                <div class="print-station-item">
                    <div class="print-station-title">${s.title}</div>
                    <div class="print-station-subtitle">${s.subtitle}</div>
                    <div class="print-station-desc">${s.description}</div>
                </div>
            `).join('');

    // 3. E-Mail dynamisch einfügen
    let printEmail = "academy@atvantage.com";
    if (activeData.action && activeData.action.link.startsWith('mailto:')) {
        const m = activeData.action.link.match(/mailto:([^?]+)/);
        if (m) printEmail = m[1].replace(/\(at\)/g, '@');
    }
    document.getElementById('print-email-target').textContent = printEmail;
}

// --- BOOKMARKS & MODAL ---
function handleHash() {
    const hash = window.location.hash.replace('#', '');

    if (hash === 'print') {
        document.body.classList.add('printing-active');
        renderPrintView();
        window.scrollTo(0, 0);
        return;
    } else {
        document.body.classList.remove('printing-active');
    }

    if (!hash || hash === 'map-section' || hash === '_') return;
    const station = activeData.stations.find(s => s.id === hash);
    if (station) {
        document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => openStationById(station.id), 600);
    }
}
window.addEventListener('hashchange', handleHash);

function openStationById(id) {
    const s = activeData.stations.find(s => s.id === id);
    if (!s) return;
    modalBody.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] h-full">
                    <div class="p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/10 modal-border-right border-none">
                        <h1 class="popup-header-title">${s.subtitle}</h1>
                        <div class="popup-description"><p>${s.description}</p></div>
                    </div>
                    <div class="popup-visual-container flex flex-col items-center justify-center min-h-[300px]">
                        <div class="modal-dot-outer w-12 h-12 md:w-16 md:h-16 rounded-full border-4 flex items-center justify-center shadow-2xl mb-4 md:mb-6">
                            <div class="modal-dot-inner w-3 h-3 md:w-4 md:h-4 rounded-full"></div>
                        </div>
                        <div class="modal-label px-4 py-2 border rounded-lg shadow-lg text-center mb-8 md:mb-12">
                            <span class="modal-label-text font-semibold text-xs md:text-sm tracking-tight block">${s.title.replace(' (', '<br><span class="text-[9px] md:text-[10px] font-normal opacity-70">(')}</span>
                        </div>
                        ${s.action ? `<button id="popup-action-btn" title="${s.action.description.replace(/\"/g, '&quot;')}" class="atv-btn py-2.5 px-6 md:py-3 md:px-8 text-[10px] md:text-[11px] whitespace-nowrap"><span class="btn-text-content"><span class="btn-main-text">${s.action.title}</span><span class="action-desc-mobile">${s.action.description}</span></span> <i class="fa-solid fa-chevron-right ml-2 text-[9px]"></i></button>` : ''}
                    </div>
                </div>`;

    if (s.action) {
        // Use timeout to let the DOM render before attaching the event
        setTimeout(() => {
            const btn = document.getElementById('popup-action-btn');
            if (btn) btn.onclick = () => handleAction(s.action.link);
        }, 0);
    }

    toggleModal(true, s.id);
}

function toggleModal(show, id = null) {
    modal.style.display = show ? 'flex' : 'none';
    document.body.style.overflow = show ? 'hidden' : 'auto';
    if (show && id) safeUpdateHash(id);
    else if (!show) safeUpdateHash('map-section');
}
function closeModal(e) { if (e.target.id === 'detailModal') toggleModal(false); }

// --- VERSATZ LOGIK ---
function getDirectionKey(p1, p2, goHorizontalFirst) {
    if (goHorizontalFirst) return p2.x > p1.x ? "Right" : p2.x < p1.x ? "Left" : (p2.y > p1.y ? "Bottom" : "Top");
    return p2.y > p1.y ? "Bottom" : p2.y < p1.y ? "Top" : (p2.x > p1.x ? "Right" : "Left");
}
function getArrivalKey(p1, p2, goHorizontalFirst) {
    if (goHorizontalFirst) return p2.y > p1.y ? "Top" : p2.y < p1.y ? "Bottom" : (p2.x > p1.x ? "Left" : "Right");
    return p2.x > p1.x ? "Left" : p2.x < p1.x ? "Right" : (p2.y > p1.y ? "Top" : "Bottom");
}
function getBundle(stationId, dirKey, isArrival) {
    const bundle = [];
    activeData.lines.forEach(l => {
        for (let i = 0; i < l.stations.length - 1; i++) {
            const s1 = l.stations[i], s2 = l.stations[i + 1];
            const isSpecial = l.id === "1024" && s1 === "supersonic-steig" && s2 === "topic-tor";
            if (!isArrival && s1 === stationId && getDirectionKey(coordinateMap[s1], coordinateMap[s2], isSpecial) === dirKey) bundle.push(l.id);
            if (isArrival && s2 === stationId && getArrivalKey(coordinateMap[s1], coordinateMap[s2], isSpecial) === dirKey) bundle.push(l.id);
        }
    });
    return [...new Set(bundle)].sort((a, b) => lineOrder.indexOf(a) - lineOrder.indexOf(b));
}
function getLocalOffset(lineId, s1Id, s2Id, isArrival = false) {
    const p1 = coordinateMap[s1Id], p2 = coordinateMap[s2Id];
    if (!p1 || !p2) return 0;
    const isSpecial = lineId === "1024" && s1Id === "supersonic-steig" && s2Id === "topic-tor";
    const dirKey = isArrival ? getArrivalKey(p1, p2, isSpecial) : getDirectionKey(p1, p2, isSpecial);
    const bundle = getBundle(isArrival ? s2Id : s1Id, dirKey, isArrival);
    if (bundle.length <= 1) return 0;
    return (bundle.indexOf(lineId) - (bundle.length - 1) / 2) * 8;
}

// --- ZOOM/PAN ---
function autoFit() {
    if (!viewport.clientWidth || !viewport.clientHeight) return;
    const buffer = window.innerWidth < 768 ? 40 : 80;
    updateZoom(Math.min((viewport.clientWidth - buffer) / 1200, (viewport.clientHeight - buffer) / 550, 1.0));
}
function zoomIn() { updateZoom(zoomScale * 1.2); }
function zoomOut() { updateZoom(zoomScale / 1.2); }
function resetZoom() { autoFit(); }
function updateZoom(newScale) {
    zoomScale = Math.max(0.15, Math.min(2.5, newScale));
    canvas.style.transform = `scale(${zoomScale})`;
    wrapper.style.width = (1200 * zoomScale) + 'px';
    wrapper.style.height = (550 * zoomScale) + 'px';
}

viewport.addEventListener('mousedown', (e) => { isDown = true; isDragging = false; startX = e.pageX - viewport.offsetLeft; startY = e.pageY - viewport.offsetTop; scrollLeft = viewport.scrollLeft; scrollTop = viewport.scrollTop; });
window.addEventListener('mouseup', () => { isDown = false; });
window.addEventListener('mousemove', (e) => { if (!isDown) return; const walkX = (e.pageX - viewport.offsetLeft - startX); const walkY = (e.pageY - viewport.offsetTop - startY); if (Math.abs(walkX) > 5 || Math.abs(walkY) > 5) isDragging = true; viewport.scrollLeft = scrollLeft - walkX; viewport.scrollTop = scrollTop - walkY; });

viewport.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { e.preventDefault(); initialPinchDist = Math.hypot(e.touches[0].pageX - e.touches[1].pageX, e.touches[0].pageY - e.touches[1].pageY); } else if (e.touches.length === 1) { isDown = true; isDragging = false; startX = e.touches[0].pageX - viewport.offsetLeft; startY = e.touches[0].pageY - viewport.offsetTop; scrollLeft = viewport.scrollLeft; scrollTop = viewport.scrollTop; } }, { passive: false });
viewport.addEventListener('touchmove', (e) => { if (e.touches.length === 2) { e.preventDefault(); const dist = Math.hypot(e.touches[0].pageX - e.touches[1].pageX, e.touches[0].pageY - e.touches[1].pageY); if (initialPinchDist > 0) updateZoom(zoomScale * (dist / initialPinchDist)); initialPinchDist = dist; } else if (e.touches.length === 1 && isDown) { viewport.scrollLeft = scrollLeft - (e.touches[0].pageX - startX); viewport.scrollTop = scrollTop - (e.touches[0].pageY - startY); if (Math.abs(e.touches[0].pageX - startX) > 5) isDragging = true; } }, { passive: false });
viewport.addEventListener('touchend', () => { isDown = false; initialPinchDist = 0; });
viewport.addEventListener('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); updateZoom(zoomScale * (1 - e.deltaY * 0.005)); } }, { passive: false });

viewport.addEventListener('gesturestart', (e) => { e.preventDefault(); }, { passive: false });
viewport.addEventListener('gesturechange', (e) => { e.preventDefault(); updateZoom(zoomScale * e.scale); }, { passive: false });

// --- DRAWING ---
function resize() { canvas.width = 1200; canvas.height = 550; draw(); }

function fillRoundRect(x, y, w, h, radius) {
    ctx.beginPath(); ctx.moveTo(x + radius, y); ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius); ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h); ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius); ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y); ctx.closePath(); ctx.fill(); ctx.stroke();
}

function drawMetroPath(ctx, x1, y1, x2, y2, r, off1, off2, goHorizontalFirst) {
    const ox1 = x1 + off1, oy1 = y1 + off1;
    const ox2 = x2 + off2, oy2 = y2 + off2;
    if (x1 === x2 || y1 === y2) { ctx.lineTo(ox2, oy2); return; }
    if (goHorizontalFirst) ctx.arcTo(ox2, oy1, ox2, oy2, r);
    else ctx.arcTo(ox1, oy2, ox2, oy2, r);
    ctx.lineTo(ox2, oy2);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const w = 1200, h = 550, cornerRadius = 25, lineGap = 8;
    const cvStyle = getComputedStyle(document.body);
    const cBg = cvStyle.getPropertyValue('--cv-bg').trim() || '#050810';
    const cText = cvStyle.getPropertyValue('--cv-text').trim() || '#ffffff';
    const cTextSec = cvStyle.getPropertyValue('--cv-text-sec').trim() || '#94a3b8';
    const cBorder = cvStyle.getPropertyValue('--cv-border').trim() || 'rgba(255,255,255,0.7)';
    const cBorderSemi = cvStyle.getPropertyValue('--cv-border-semi').trim() || 'rgba(255,255,255,0.4)';
    const cGlow = cvStyle.getPropertyValue('--cv-glow').trim() || 'rgba(255, 255, 255, 0.8)';

    activeData.lines.forEach(line => {
        const col = getLineColor(line.id);
        ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const p1_start = coordinateMap[line.stations[0]], p2_start = coordinateMap[line.stations[1]];
        const isSpecialStart = line.id === "1024" && line.stations[0] === "supersonic-steig" && line.stations[1] === "topic-tor";
        const dirKeyStart = getDirectionKey(p1_start, p2_start, isSpecialStart);
        const startBundle = getBundle(line.stations[0], dirKeyStart, false);
        const startOff = startBundle.length > 1 ? (lineOrder.indexOf(line.id) - (lineOrder.length - 1) / 2) * lineGap : 0;
        for (let i = 0; i < line.stations.length - 1; i++) {
            const s1 = line.stations[i], s2 = line.stations[i + 1], p1 = coordinateMap[s1], p2 = coordinateMap[s2];
            if (!p1 || !p2) continue;
            const offOut = getLocalOffset(line.id, s1, s2, false), offIn = getLocalOffset(line.id, s1, s2, true);
            const isSpecial = line.id === "1024" && s1 === "supersonic-steig" && s2 === "topic-tor";
            ctx.beginPath();
            if (i === 0) {
                const ext = line.id === "8080" ? 110 : line.id === "1024" ? 75 : 40;
                ctx.moveTo(p1.x * w + startOff, p1.y * h + startOff - ext);
                ctx.lineTo(p1.x * w + startOff, p1.y * h + startOff);
                ctx.lineTo(p1.x * w, p1.y * h);
            } else ctx.moveTo(p1.x * w, p1.y * h);
            ctx.lineTo(p1.x * w + offOut, p1.y * h + offOut);
            drawMetroPath(ctx, p1.x * w, p1.y * h, p2.x * w, p2.y * h, cornerRadius, offOut, offIn, isSpecial);
            ctx.lineTo(p2.x * w, p2.y * h); ctx.stroke();
        }
    });
    activeData.lines.forEach(line => {
        const col = getLineColor(line.id);
        const p1 = coordinateMap[line.stations[0]]; if (!p1) return;
        const p2 = coordinateMap[line.stations[1]], isSpecial = line.id === "1024" && line.stations[0] === "supersonic-steig" && line.stations[1] === "topic-tor";
        const dirKey = getDirectionKey(p1, p2, isSpecial), startBundle = getBundle(line.stations[0], dirKey, false);
        const startOff = startBundle.length > 1 ? (lineOrder.indexOf(line.id) - (lineOrder.length - 1) / 2) * lineGap : 0;
        const ext = line.id === "8080" ? 110 : line.id === "1024" ? 75 : 40, tx = p1.x * w + startOff, ty = p1.y * h + startOff - ext;
        ctx.save(); ctx.font = 'bold 11px Space Grotesk'; const bw = ctx.measureText(line.id).width + 10; ctx.fillStyle = cBg; ctx.strokeStyle = col; ctx.lineWidth = 1.5; fillRoundRect(tx - bw / 2, ty - 8, bw, 16, 3); ctx.fillStyle = cText; ctx.textAlign = 'center'; ctx.fillText(line.id, tx, ty + 4); ctx.restore();
    });
    activeData.stations.forEach(s => {
        const pos = coordinateMap[s.id]; if (!pos) return;
        const px = pos.x * w, py = pos.y * h, isH = s.id === hoveredStationId;
        if (isH) { ctx.shadowBlur = 15; ctx.shadowColor = cGlow; }
        ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.fillStyle = cBg; ctx.fill(); ctx.strokeStyle = isH ? cText : cBorder; ctx.lineWidth = 1; ctx.stroke();
        ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fillStyle = cText; ctx.fill();
        const match = s.title.match(/^(.*)\s(\(.*\))$/), lbl = match ? [match[1], match[2]] : [s.title];
        ctx.font = '600 11px Plus Jakarta Sans'; let mw = 0; lbl.forEach(l => mw = Math.max(mw, ctx.measureText(l).width));
        const bxW = mw + 16, bxH = lbl.length * 14 + 10, bxY = py + 22; ctx.fillStyle = cBg; ctx.strokeStyle = isH ? cText : cBorderSemi; fillRoundRect(px - bxW / 2, bxY, bxW, bxH, 4); ctx.fillStyle = cText; ctx.textAlign = 'center'; lbl.forEach((t, i) => { if (i === 1) { ctx.font = '400 10px Plus Jakarta Sans'; ctx.fillStyle = isH ? cText : cTextSec; } ctx.fillText(t, px, bxY + 14 + (i * 14)); });
        ctx.shadowBlur = 0;
    });
}

viewport.addEventListener('click', (e) => { if (isDragging) { isDragging = false; return; } const s = getStationAtPos(e.clientX, e.clientY); if (s) openStationById(s.id); });

function getStationAtPos(ex, ey) {
    const rect = canvas.getBoundingClientRect(); const x = (ex - rect.left) / zoomScale, y = (ey - rect.top) / zoomScale;
    for (const s of activeData.stations) { const c = coordinateMap[s.id]; if (!c) continue; const px = c.x * 1200, py = c.y * 550; if (Math.sqrt(Math.pow(x - px, 2) + Math.pow(y - py, 2)) < 20 || (x > px - 70 && x < px + 70 && y > py + 20 && y < py + 80)) return s; }
    return null;
}

canvas.addEventListener('mousemove', (e) => { if (document.body.classList.contains('printing-active')) return; const s = getStationAtPos(e.clientX, e.clientY); if (s) { hoveredStationId = s.id; draw(); tooltip.innerHTML = `${s.title} <span class="opacity-70 font-normal ml-1">| Details anzeigen</span>`; tooltip.style.left = (e.clientX + 15) + 'px'; tooltip.style.top = (e.clientY + 15) + 'px'; tooltip.style.display = 'block'; } else { hoveredStationId = null; tooltip.style.display = 'none'; draw(); } });

function renderLegend() { document.getElementById('legend-container').innerHTML = activeData.lines.map(line => { const color = getLineColor(line.id); return `<div class="flex items-center"><div class="px-2 py-0.5 rounded border text-[11px] font-bold z-10" style="background-color:#050810; border-color:${color}; color:#fff; min-width:28px; text-align:center;">${line.id}</div><div class="h-1 w-6 -ml-px" style="background-color:${color};"></div><span class="ml-3 text-slate-300 tracking-tight normal-case font-medium">${line.name}</span></div>`; }).join(''); }

window.addEventListener('resize', () => { if (!document.body.classList.contains('printing-active')) autoFit(); });
window.onload = initData;
