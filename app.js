import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

const firebaseConfig = {
    apiKey: "AIzaSyCgYX1nwmQeOisH7q9ab2AAgRY92AV_JBs",
    authDomain: "ag-vallkey.firebaseapp.com",
    projectId: "ag-vallkey",
    storageBucket: "ag-vallkey.firebasestorage.app",
    messagingSenderId: "130855818425",
    appId: "1:130855818425:web:f3b79bf42852bde07bf768",
    measurementId: "G-9K8EQ92HC1"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const loginForm = document.getElementById('login-form');
    const loggedInPanel = document.getElementById('logged-in-panel');
    const appContainer = document.getElementById('app-container');
    const settingsSidebar = document.getElementById('settings-sidebar');
    const btnSetting = document.getElementById('btn-setting');
    const btnCloseSettings = document.getElementById('btn-close-settings');
    const loginError = document.getElementById('login-error');

    // Authentication Elements
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const captchaInput = document.getElementById('captcha-input');
    const btnLogin = document.getElementById('btn-login');

    // Templates
    const landingTemplate = document.getElementById('landing-view-template').content;
    const dashboardTemplate = document.getElementById('dashboard-view-template').content;

    // View State
    let isLoggedIn = false;

    // Initialize View
    function renderView() {
        appContainer.innerHTML = '';
        if (isLoggedIn) {
            loginForm.style.display = 'none';
            loggedInPanel.style.display = 'flex';
            appContainer.appendChild(dashboardTemplate.cloneNode(true));
            populateDashboardEvents();
        } else {
            loginForm.style.display = 'flex';
            loggedInPanel.style.display = 'none';
            appContainer.appendChild(landingTemplate.cloneNode(true));
        }
    }

    // Attempt Login
    btnLogin.addEventListener('click', () => {
        const u = usernameInput.value;
        const p = passwordInput.value;
        const c = captchaInput.value;

        // Reset error
        loginError.style.display = 'none';
        loginError.textContent = '';

        if (!u || !p) {
            loginError.textContent = 'Please enter username and password.';
            loginError.style.display = 'block';
            return;
        }

        // Hardcoded verification as requested (Si000/abcd1234)
        if (u === 'Si000' && p === 'abcd1234') {
            isLoggedIn = true;
            renderView();
            document.body.style.backgroundColor = '#d2dce3';
        } else {
            loginError.textContent = 'Invalid username or password.';
            loginError.style.display = 'block';
        }
    });

    // Settings Panel Toggle
    btnSetting.addEventListener('click', () => {
        if (settingsSidebar.style.display === 'none' || settingsSidebar.style.display === '') {
            settingsSidebar.style.display = 'block';
        } else {
            settingsSidebar.style.display = 'none';
        }
    });

    btnCloseSettings.addEventListener('click', () => {
        settingsSidebar.style.display = 'none';
    });

    // Generate dummy events for dashboard
    function populateDashboardEvents() {
        const eventsList = document.getElementById('events-list');
        if (!eventsList) return;

        const fakeEvents = [
            { name: "Sydney Sixers SRL T20 v Perth Scorchers SRL T20", date: "07/02/2026", time: "14:30" },
            { name: "Kolkata Knight Riders SRL T20 v Rajasthan Royals SRL", date: "07/02/2026", time: "18:00" },
            { name: "Sydney Thunder SRL T20 v Melbourne Renegades SRL", date: "09/02/2026", time: "09:15" },
            { name: "Adelaide Strikers SRL T20 v Melbourne Stars SRL T20", date: "11/02/2026", time: "20:00" },
            { name: "Perth Scorchers SRL T20 v Adelaide Strikers SRL T20", date: "12/02/2026", time: "16:45" }
        ];

        fakeEvents.forEach(ev => {
            const row = document.createElement('div');
            row.className = 'event-row';
            row.innerHTML = `
                <div class="event-info">
                    <span class="event-name">${ev.name}</span>
                    <span class="event-date">${ev.date} ${ev.time}</span>
                </div>
                <div class="matched-vol">USD 0</div>
                <div class="odds-box back">1.85</div>
                <div class="odds-box back">2.10</div>
                <div class="odds-box lay">3.50</div>
            `;
            eventsList.appendChild(row);
        });
    }

    // Clock update
    const clock = document.getElementById('clock');
    if (clock) {
        setInterval(() => {
            const now = new Date();
            clock.textContent = 'GMT+5:30 ' + now.toLocaleTimeString();
        }, 1000);
    }

    // Render initial view
    renderView();
});
