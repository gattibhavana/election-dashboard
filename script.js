// --- 1. LOCALIZATION DATA (12 Languages) ---
const translations = {
    en: {
        appTitle: "ELECTION MONITOR", appSubtitle: "COMMAND CENTER", home: "Home",
        welcome: "Empowering Democracy Through Transparency",
        heroDesc: "A real-time, pan-India monitoring system empowering citizens and observers to ensure free and fair elections.",
        roleAnalyst: "Data Analyst", descAnalyst: "Visualize national trends & hotspots",
        roleAdmin: "System Admin", descAdmin: "Monitor alerts & live feeds",
        roleCitizen: "Citizen", descCitizen: "Report an incident in your area",
        roleObserver: "Observer", descObserver: "Log official verification data",
        filterState: "Filter State", filterDist: "Filter District", filterCity: "Filter City", refresh: "Refresh Data",
        kpiTotal: "Total Reports", kpiCrit: "Critical Alerts", kpiTurnout: "Voter Turnout",
        chartIssues: "Issues by Location", chartTypes: "Incident Types",
        searchPlace: "Search incidents, locations...", liveFeed: "Live Incident Feed",
        submitTitle: "Submit Report", obsTitle: "Official Log",
        lblState: "State", lblDist: "District", lblCity: "City/Village", lblIssue: "Issue Type", lblDesc: "Description", btnSubmit: "Submit Data",
        noData: "No reports found."
    },
    hi: {
        appTitle: "चुनाव निगरानी", appSubtitle: "कमांड सेंटर", home: "होम",
        welcome: "पारदर्शिता के माध्यम से लोकतंत्र को सशक्त बनाना",
        heroDesc: "एक वास्तविक समय, अखिल भारतीय निगरानी प्रणाली जो नागरिकों और पर्यवेक्षकों को स्वतंत्र और निष्पक्ष चुनाव सुनिश्चित करने का अधिकार देती है।",
        roleAnalyst: "डेटा विश्लेषक", descAnalyst: "राष्ट्रीय रुझानों की कल्पना करें",
        roleAdmin: "सिस्टम एडमिन", descAdmin: "अलर्ट और लाइव फ़ीड की निगरानी करें",
        roleCitizen: "नागरिक", descCitizen: "अपने क्षेत्र में किसी घटना की रिपोर्ट करें",
        roleObserver: "पर्यवेक्षक", descObserver: "आधिकारिक सत्यापन डेटा लॉग करें",
        filterState: "राज्य चुनें", filterDist: "ज़िला चुनें", filterCity: "शहर चुनें", refresh: "ताज़ा करें",
        kpiTotal: "कुल रिपोर्ट", kpiCrit: "गंभीर अलर्ट", kpiTurnout: "मतदान प्रतिशत",
        chartIssues: "स्थान के अनुसार मुद्दे", chartTypes: "घटना के प्रकार",
        searchPlace: "खोजें...", liveFeed: "लाइव फीड",
        submitTitle: "रिपोर्ट जमा करें", obsTitle: "आधिकारिक लॉग",
        lblState: "राज्य", lblDist: "ज़िला", lblCity: "शहर/गाँव", lblIssue: "मुद्दे का प्रकार", lblDesc: "विवरण", btnSubmit: "जमा करें",
        noData: "कोई रिपोर्ट नहीं मिली।"
    },
    te: {
        appTitle: "ఎన్నికల పర్యవేక్షణ", appSubtitle: "కమాండ్ సెంటర్", home: "హోమ్",
        welcome: "పారదర్శకత ద్వారా ప్రజాస్వామ్యాన్ని బలోపేతం చేయడం",
        heroDesc: "స్వేచ్ఛాయుత మరియు నిష్పాక్షికమైన ఎన్నికలను నిర్ధారించడానికి పౌరులు మరియు పరిశీలకులకు అధికారం ఇచ్చే నిజ-సమయ పర్యవేక్షణ వ్యవస్థ.",
        roleAnalyst: "డేటా విశ్లేషకుడు", descAnalyst: "జాతీయ పోకడలను విశ్లేషించండి",
        roleAdmin: "అడ్మిన్", descAdmin: "హెచ్చరికలను పర్యవేక్షించండి",
        roleCitizen: "పౌరుడు", descCitizen: "సమస్యను నివేదించండి",
        roleObserver: "పరిశీలకుడు", descObserver: "అధికారిక లాగ్",
        filterState: "రాష్ట్రం", filterDist: "జిల్లా", filterCity: "నగరం", refresh: "తాజాకరించు",
        kpiTotal: "మొత్తం నివేదికలు", kpiCrit: "కీలక హెచ్చరికలు", kpiTurnout: "ఓటింగ్ శాతం",
        chartIssues: "ప్రాంతాల వారీగా", chartTypes: "సమస్య రకాలు",
        searchPlace: "వెతకండి...", liveFeed: "లైవ్ ఫీడ్",
        submitTitle: "సమర్పించండి", obsTitle: "అధికారిక లాగ్",
        lblState: "రాష్ట్రం", lblDist: "జిల్లా", lblCity: "గ్రామం", lblIssue: "సమస్య", lblDesc: "వివరణ", btnSubmit: "సమర్పించు",
        noData: "డేటా లేదు."
    },
    // Fallbacks for other languages to English/simple transliteration for demo purposes
    ta: { welcome: "ஜனநாயகத்தை வலுப்படுத்துதல்", home: "முகப்பு", kpiTotal: "மொத்த அறிக்கைகள்", btnSubmit: "சமர்ப்பிக்கவும்" },
    kn: { welcome: "ಪ್ರಜಾಪ್ರಭುತ್ವವನ್ನು ಸಶಕ್ತಗೊಳಿಸುವುದು", home: "ಮನೆ", kpiTotal: "ಒಟ್ಟು ವರದಿಗಳು", btnSubmit: "ಸಲ್ಲಿಸಿ" },
    mr: { welcome: "लोकशाहीचे सक्षमीकरण", home: "मुख्य", kpiTotal: "एकूण अहवाल", btnSubmit: "सादर करा" },
    bn: { welcome: "গণতন্ত্রের ক্ষমতায়ন", home: "বাড়ি", kpiTotal: "মোট রিপোর্ট", btnSubmit: "জমা দিন" },
    gu: { welcome: "લોકશાહીનું સશક્તિકરણ", home: "ઘર", kpiTotal: "કુલ અહેવાલો", btnSubmit: "સબમિટ કરો" },
    pa: { welcome: "લોકશાહીનું સશક્તિકરણ", home: "ਘਰ", kpiTotal: "ਕੁੱਲ ਰਿਪੋਰਟਾਂ", btnSubmit: "ਜਮ੍ਹਾਂ ਕਰੋ" },
    ml: { welcome: "ജനാധിപത്യ ശാക്തീകരണം", home: "വീട്", kpiTotal: "ആകെ റിപ്പോർട്ടുകൾ", btnSubmit: "സമർപ്പിക്കുക" }
};

let currentLang = 'en';
function t(key) {
    // Simple fallback mechanism: Try current lang -> Try English -> Return key name
    if (translations[currentLang] && translations[currentLang][key]) return translations[currentLang][key];
    if (translations['en'][key]) return translations['en'][key];
    return translations['en'][key] || key;
}

// --- 2. PAN-INDIA DATA STRUCTURE (28 States + UTs) ---
const indiaData = {
    "Andhra Pradesh": ["Guntur", "Krishna", "Chittoor", "Visakhapatnam", "East Godavari", "West Godavari", "Kurnool", "Anantapur", "Nellore", "Prakasam", "Srikakulam", "Vizianagaram", "Kadapa"],
    "Arunachal Pradesh": ["Tawang", "West Kameng", "East Kameng", "Papum Pare"],
    "Assam": ["Guwahati", "Dibrugarh", "Jorhat", "Silchar", "Tezpur"],
    "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia"],
    "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba"],
    "Goa": ["North Goa", "South Goa"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
    "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala"],
    "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Mandi"],
    "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
    "Karnataka": ["Bangalore Urban", "Mysore", "Hubli-Dharwad", "Mangalore", "Belgaum"],
    "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Aurangabad"],
    "Manipur": ["Imphal West", "Imphal East", "Thoubal"],
    "Meghalaya": ["Shillong", "Tura", "Jowai"],
    "Mizoram": ["Aizawl", "Lunglei"],
    "Nagaland": ["Kohima", "Dimapur"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur"],
    "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Udaipur"],
    "Sikkim": ["Gangtok", "Namchi"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam"],
    "Tripura": ["Agartala", "Udaipur"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Prayagraj"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri"],
    "Delhi (NCT)": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"],
    "Jammu & Kashmir": ["Srinagar", "Jammu", "Anantnag"],
    "Ladakh": ["Leh", "Kargil"]
};
const stateList = Object.keys(indiaData).sort();

// --- 3. DATA PERSISTENCE & SEEDING ---
function getReports() { return JSON.parse(localStorage.getItem("pro_election_reports") || "[]"); }
function saveReport(r) { const l = getReports(); l.push(r); localStorage.setItem("pro_election_reports", JSON.stringify(l)); }

function seedData() {
    if (getReports().length > 0) return;
    const issues = ["Vote Rigging", "Violence", "EVM Malfunction", "Logistics", "Bribery", "Voter Suppression"];
    const reports = [];
    // Generate 200 random reports
    for (let i = 0; i < 200; i++) {
        const st = stateList[Math.floor(Math.random() * stateList.length)];
        const dists = indiaData[st];
        const dist = dists[Math.floor(Math.random() * dists.length)];
        reports.push({
            role: Math.random() > 0.3 ? "citizen" : "observer",
            state: st, district: dist, subLocation: "Ward " + (Math.floor(Math.random() * 50) + 1),
            issue: issues[Math.floor(Math.random() * issues.length)],
            description: "Auto-generated simulated incident report.",
            timestamp: new Date(Date.now() - Math.floor(Math.random() * 86400000)).toISOString()
        });
    }
    localStorage.setItem("pro_election_reports", JSON.stringify(reports));
}
seedData();

// --- 4. NAVIGATION LOGIC ---
const homeSection = document.getElementById("home-section");
const dashSection = document.getElementById("dashboard-section");
const langSelector = document.getElementById("langSelector");
const navHomeBtn = document.getElementById("navHomeBtn");
let currentRole = null;

function goHome() {
    homeSection.style.display = "flex";
    dashSection.style.display = "none";
    navHomeBtn.classList.add("active");
    currentRole = null;
}

function selectRole(role) {
    currentRole = role;
    loadDashboard(role);
}

langSelector.addEventListener("change", (e) => {
    currentLang = e.target.value;
    updateUIText();
    if (currentRole) loadDashboard(currentRole);
});

function updateUIText() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        el.innerText = t(el.getAttribute("data-i18n"));
    });
}

function loadDashboard(role) {
    homeSection.style.display = "none";
    dashSection.style.display = "block";
    navHomeBtn.classList.remove("active");

    // Cleanup old charts
    Chart.helpers.each(Chart.instances, (instance) => instance.destroy());

    const container = document.getElementById("dashboard-section");
    container.innerHTML = "";

    if (role === 'analyst') renderAnalyst(container);
    else if (role === 'admin') renderAdmin(container);
    else renderForm(container, role);
}

// --- 5. ANALYST DASHBOARD RENDERER ---
function renderAnalyst(container) {
    container.innerHTML = `
        <div class="filter-bar">
            <div class="toggle-group"><i class="fa-solid fa-map"></i>
                <select id="stFilter" class="pro-select"><option value="ALL">${t('filterState')}</option>${stateList.map(s => `<option>${s}</option>`).join('')}</select>
            </div>
            <div class="toggle-group"><i class="fa-solid fa-location-dot"></i>
                <select id="dtFilter" class="pro-select" disabled><option value="ALL">${t('filterDist')}</option></select>
            </div>
            <button class="home-btn" onclick="loadDashboard('analyst')"><i class="fa-solid fa-rotate-right"></i> ${t('refresh')}</button>
        </div>

        <div class="kpi-grid">
            <div class="kpi-card"><span class="kpi-label">${t('kpiTotal')}</span><div class="kpi-value" id="valTotal" style="color:var(--primary)">0</div></div>
            <div class="kpi-card" style="border-color:var(--danger)"><span class="kpi-label">${t('kpiCrit')}</span><div class="kpi-value" style="color:var(--danger)" id="valCrit">0</div></div>
            <div class="kpi-card" style="border-color:var(--success)"><span class="kpi-label">${t('kpiTurnout')}</span><div class="kpi-value" style="color:var(--success)">72.4%</div></div>
        </div>

        <div class="charts-row">
            <div class="panel-card">
                <div class="panel-head"><h4>${t('chartIssues')}</h4></div>
                <div class="chart-container"><canvas id="mainChart"></canvas></div>
            </div>
            <div class="panel-card">
                <div class="panel-head"><h4>${t('chartTypes')}</h4></div>
                <div class="chart-container"><canvas id="pieChart"></canvas></div>
            </div>
        </div>
    `;

    // Logic
    const reports = getReports();
    const stFilter = document.getElementById("stFilter");
    const dtFilter = document.getElementById("dtFilter");

    stFilter.addEventListener("change", () => {
        const st = stFilter.value;
        dtFilter.innerHTML = `<option value="ALL">${t('filterDist')}</option>`;
        dtFilter.disabled = st === "ALL";
        if (st !== "ALL") indiaData[st].forEach(d => dtFilter.innerHTML += `<option>${d}</option>`);
        updateCharts();
    });

    dtFilter.addEventListener("change", updateCharts);

    function updateCharts() {
        const stVal = stFilter.value;
        const dtVal = dtFilter.value;

        let data = reports;
        if (stVal !== "ALL") data = data.filter(r => r.state === stVal);
        if (dtVal !== "ALL") data = data.filter(r => r.district === dtVal);

        document.getElementById("valTotal").innerText = data.length;
        document.getElementById("valCrit").innerText = data.filter(r => ['Violence', 'Vote Rigging'].includes(r.issue)).length;

        Chart.helpers.each(Chart.instances, (i) => i.destroy());

        // Bar Chart
        const counts = {};
        data.forEach(r => { const k = (stVal === "ALL") ? r.state : r.district; counts[k] = (counts[k] || 0) + 1; });

        new Chart(document.getElementById("mainChart"), {
            type: 'bar',
            data: { labels: Object.keys(counts).slice(0, 10), datasets: [{ label: 'Incidents', data: Object.values(counts).slice(0, 10), backgroundColor: '#3b82f6', borderRadius: 4 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { grid: { color: 'rgba(255,255,255,0.1)' } } } }
        });

        // Pie Chart
        const types = {};
        data.forEach(r => types[r.issue] = (types[r.issue] || 0) + 1);
        new Chart(document.getElementById("pieChart"), {
            type: 'doughnut',
            data: { labels: Object.keys(types), datasets: [{ data: Object.values(types), backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'], borderWidth: 0 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }
        });
    }
    updateCharts();
}

// --- 6. ADMIN RENDERER ---
function renderAdmin(container) {
    container.innerHTML = `
        <div class="filter-bar">
            <div class="toggle-group" style="width:100%"><i class="fa-solid fa-search"></i>
                <input type="text" id="admSearch" class="pro-select" style="width:100%; padding-left:40px; cursor:text;" placeholder="${t('searchPlace')}">
            </div>
        </div>
        <div class="panel-card">
            <div class="panel-head"><h4>${t('liveFeed')}</h4></div>
            <div id="feedList" class="feed-list"></div>
        </div>
    `;

    const search = document.getElementById("admSearch");
    const list = document.getElementById("feedList");

    function render(q = "") {
        const reports = getReports().reverse().filter(r =>
            (r.state + r.district + r.subLocation + r.issue).toLowerCase().includes(q.toLowerCase())
        );

        if (reports.length === 0) { list.innerHTML = `<div style="padding:20px; text-align:center; color:#64748b;">${t('noData')}</div>`; return; }

        list.innerHTML = reports.map(r => `
            <div class="feed-item ${['Violence', 'Vote Rigging'].includes(r.issue) ? 'crit' : ''}">
                <div>
                    <strong style="color:var(--text-main); font-size:0.95rem;">${r.state}, ${r.district}</strong>
                    <div style="font-size:0.85rem; color:var(--text-muted); margin-top:2px;">${r.subLocation} • ${r.role}</div>
                </div>
                <div style="text-align:right">
                    <span class="badge ${['Violence', 'Vote Rigging'].includes(r.issue) ? 'crit' : 'norm'}">${r.issue}</span>
                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:5px;">${new Date(r.timestamp).toLocaleTimeString()}</div>
                </div>
            </div>
        `).join('');
    }
    search.addEventListener("input", (e) => render(e.target.value));
    render();
}

// --- 7. FORM RENDERER ---
function renderForm(container, role) {
    const title = role === 'citizen' ? t('submitTitle') : t('obsTitle');
    container.innerHTML = `
        <div class="panel-card" style="max-width:600px; margin:0 auto;">
            <div class="panel-head"><h4>${title}</h4></div>
            <form id="repForm">
                <div class="form-group"><label class="form-label">${t('lblState')}</label>
                    <select class="form-input" id="frmState" required><option value="">Select</option>${stateList.map(s => `<option>${s}</option>`).join('')}</select>
                </div>
                <div class="form-group"><label class="form-label">${t('lblDist')}</label>
                    <select class="form-input" id="frmDist" disabled required><option>Select State First</option></select>
                </div>
                <div class="form-group"><label class="form-label">${t('lblCity')}</label>
                    <input type="text" class="form-input" id="frmLoc" required placeholder="e.g. Ward 5">
                </div>
                <div class="form-group"><label class="form-label">${t('lblIssue')}</label>
                    <select class="form-input" id="frmIssue">
                        <option>Vote Rigging</option><option>Violence</option>
                        <option>EVM Malfunction</option><option>Logistics</option>
                        <option>Voter Suppression</option><option>Bribery</option>
                    </select>
                </div>
                <div class="form-group"><label class="form-label">${t('lblDesc')}</label>
                    <textarea class="form-input" id="frmDesc" rows="3" required></textarea>
                </div>
                <button type="submit" class="btn-submit">${t('btnSubmit')}</button>
            </form>
        </div>
    `;

    const st = document.getElementById("frmState");
    const dt = document.getElementById("frmDist");

    st.addEventListener("change", () => {
        dt.innerHTML = '<option value="">Select District</option>';
        dt.disabled = false;
        if (indiaData[st.value]) indiaData[st.value].forEach(d => dt.innerHTML += `<option>${d}</option>`);
    });

    document.getElementById("repForm").addEventListener("submit", (e) => {
        e.preventDefault();
        saveReport({
            role: role, state: st.value, district: dt.value,
            subLocation: document.getElementById("frmLoc").value,
            issue: document.getElementById("frmIssue").value,
            description: document.getElementById("frmDesc").value,
            timestamp: new Date().toISOString()
        });
        alert("Report Submitted Successfully!");
        document.getElementById("repForm").reset();
    });
}
