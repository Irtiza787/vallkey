// app.js - User/Player Platform
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getDatabase, ref, get, onValue } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";

// Firebase configuration (অ্যাডমিন ও এজেন্টের সাথে মিল রাখা হয়েছে)
const firebaseConfig = {
    apiKey: "AIzaSyCgYX1nwmQeOisH7q9ab2AAgRY92AV_JBs",
    authDomain: "ag-vallkey.firebaseapp.com",
    databaseURL: "https://ag-vallkey-default-rtdb.firebaseio.com/",
    projectId: "ag-vallkey",
    storageBucket: "ag-vallkey.appspot.com",
    messagingSenderId: "130855818425",
    appId: "1:130855818425:web:f3b79bf42852bde07bf768",
    measurementId: "G-9K8EQ92HC1"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const loginForm = document.getElementById('login-form');
    const loggedInPanel = document.getElementById('logged-in-panel');
    const appContainer = document.getElementById('app-container');
    const loginError = document.getElementById('login-error');
    const balanceDisplay = document.querySelector('.bal-value');

    // Authentication Input
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const btnLogin = document.getElementById('btn-login');

    // Templates
    const landingTemplate = document.getElementById('landing-view-template').content;
    const dashboardTemplate = document.getElementById('dashboard-view-template').content;

    let isLoggedIn = false;
    let currentUser = null;

    // ১. ভিউ রেন্ডারিং ফাংশন
    function renderView() {
        appContainer.innerHTML = '';
        if (isLoggedIn) {
            loginForm.style.display = 'none';
            loggedInPanel.style.display = 'flex';
            appContainer.appendChild(dashboardTemplate.cloneNode(true));
            populatePremiumEvents(); // প্রিমিয়াম গেম লোড
            startBalanceSync();      // ব্যালেন্স সিঙ্ক্রোনাইজেশন শুরু
        } else {
            loginForm.style.display = 'flex';
            loggedInPanel.style.display = 'none';
            appContainer.appendChild(landingTemplate.cloneNode(true));
        }
    }

    // ২. রিয়েল-টাইম ডাটাবেজ লগইন লজিক
    btnLogin.addEventListener('click', async () => {
        const u = usernameInput.value.trim();
        const p = passwordInput.value;

        if (!u || !p) {
            showError('Username and password required.');
            return;
        }

        const userRef = ref(db, 'users/' + u);
        const snapshot = await get(userRef);

        if (snapshot.exists()) {
            const userData = snapshot.val();
            if (userData.password === p) {
                isLoggedIn = true;
                currentUser = u;
                renderView();
                document.body.style.backgroundColor = '#d2dce3';
            } else {
                showError('Invalid password.');
            }
        } else {
            showError('User not found.');
        }
    });

    // ৩. রিয়েল-টাইম ব্যালেন্স আপডেট (অ্যাডমিন/এজেন্ট পয়েন্ট পাঠালে এখানে অটো আপডেট হবে)
    function startBalanceSync() {
        if (!currentUser) return;
        const balRef = ref(db, `users/${currentUser}/points`);
        onValue(balRef, (snapshot) => {
            const points = snapshot.val() || 0;
            if (balanceDisplay) {
                balanceDisplay.textContent = parseFloat(points).toFixed(2);
            }
        });
    }

    // ৪. প্রিমিয়াম গেম ডিসপ্লে ফাংশন
    function populatePremiumEvents() {
        const eventsList = document.getElementById('events-list');
        if (!eventsList) return;

        const premiumGames = [
            { name: "KKR vs MI (IPL T20)", status: "LIVE", vol: "1.2M", back: "1.92", lay: "1.94" },
            { name: "BD vs IND (Asia Cup)", status: "19:30", vol: "850K", back: "2.10", lay: "2.12" },
            { name: "Man City vs Arsenal", status: "LIVE", vol: "3.1M", back: "1.55", lay: "1.57" }
        ];

        eventsList.innerHTML = '';
        premiumGames.forEach(game => {
            const row = document.createElement('div');
            row.className = 'event-row';
            row.innerHTML = `
                <div class="event-info">
                    <span class="event-name" style="font-weight:700; color:#0284c7;">${game.name}</span>
                    <span class="event-date" style="color:${game.status === 'LIVE' ? 'red' : '#888'}">${game.status}</span>
                </div>
                <div class="matched-vol">${game.vol}</div>
                <div class="odds-box back">${game.back}</div>
                <div class="odds-box lay">${game.lay}</div>
                <div class="odds-box back">Draw</div>
            `;
            eventsList.appendChild(row);
        });
    }

    function showError(msg) {
        loginError.textContent = msg;
        loginError.style.display = 'block';
    }

    // ৫. ঘড়ি আপডেট
    setInterval(() => {
        const clock = document.getElementById('clock');
        if (clock) clock.textContent = 'GMT+5:30 ' + new Date().toLocaleTimeString();
    }, 1000);

    renderView();
});
