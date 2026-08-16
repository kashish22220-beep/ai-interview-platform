// ================================
// DASHBOARD JS
// ================================

const screenTriggers = document.querySelectorAll("[data-tab]");
const screenPanels = document.querySelectorAll(".screen-panel");
const topTabs = document.querySelectorAll(".view-tab[data-tab]");
const sidebarTabs = document.querySelectorAll(".menu-item[data-tab]");
const quickActions = document.querySelectorAll(".action-card[data-tab]");
const questionOptions = document.querySelectorAll(".answer-option");
const topicLinks = document.querySelectorAll(".topic-link");
const profileWrap = document.querySelector(".profile-wrap");
const profileModal = document.querySelector(".profile-modal");
const profileMenuItems = document.querySelectorAll(".profile-menu-item");
const profileCloseButtons = document.querySelectorAll("[data-profile-close]");
const SESSION_STORAGE_KEY = "aiInterviewSessions";

function createSeedSessions() {
    const now = new Date();
    const daysAgo = function (days) {
        const date = new Date(now);
        date.setDate(date.getDate() - days);
        return date.toISOString();
    };

    return [
        { id: 1, type: "test", title: "SQL mock test", topic: "Database", score: 74, durationMin: 25, completedAt: daysAgo(0) },
        { id: 2, type: "interview", title: "AI interview practice", topic: "Behavioral round", score: 82, durationMin: 18, completedAt: daysAgo(1) },
        { id: 3, type: "notes", title: "System design notes", topic: "Reading", score: 100, durationMin: 14, completedAt: daysAgo(2) },
        { id: 4, type: "test", title: "Frontend fundamentals", topic: "HTML/CSS", score: 88, durationMin: 30, completedAt: daysAgo(3) },
        { id: 5, type: "interview", title: "Backend engineer mock", topic: "Technical", score: 79, durationMin: 35, completedAt: daysAgo(4) }
    ];
}

function loadSessions() {
    const stored = localStorage.getItem(SESSION_STORAGE_KEY);

    if (!stored) {
        const seed = createSeedSessions();
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(seed));
        return seed;
    }

    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : createSeedSessions();
    } catch (error) {
        const seed = createSeedSessions();
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(seed));
        return seed;
    }
}

function formatDuration(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours === 0) {
        return `${minutes}m`;
    }

    return `${hours}h ${minutes}m`;
}

function formatRelativeDay(isoDate) {
    const now = new Date();
    const date = new Date(isoDate);
    const diffDays = Math.floor((now.setHours(0, 0, 0, 0) - date.setHours(0, 0, 0, 0)) / 86400000);

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    return `${diffDays} days ago`;
}

function calculateStreak(sessions) {
    const uniqueDays = new Set(
        sessions.map(function (session) {
            return new Date(session.completedAt).toDateString();
        })
    );

    let streak = 0;
    const cursor = new Date();

    while (uniqueDays.has(cursor.toDateString())) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
}

function updateDashboardStats(sessions) {
    const scoredSessions = sessions.filter(function (session) {
        return typeof session.score === "number";
    });
    const testsTaken = sessions.filter(function (session) {
        return session.type === "test";
    }).length;
    const avgScore = scoredSessions.length
        ? Math.round(scoredSessions.reduce(function (sum, session) {
            return sum + session.score;
        }, 0) / scoredSessions.length)
        : 0;
    const streak = calculateStreak(sessions);
    const totalMinutes = sessions.reduce(function (sum, session) {
        return sum + (session.durationMin || 0);
    }, 0);

    const testsTakenEl = document.getElementById("statTestsTaken");
    const testsDeltaEl = document.getElementById("statTestsDelta");
    const averageScoreEl = document.getElementById("statAverageScore");
    const averageDeltaEl = document.getElementById("statAverageDelta");
    const streakEl = document.getElementById("statCurrentStreak");
    const streakCaptionEl = document.getElementById("statStreakCaption");
    const practiceTimeEl = document.getElementById("statPracticeTime");

    if (testsTakenEl) testsTakenEl.textContent = String(testsTaken);
    if (testsDeltaEl) testsDeltaEl.textContent = `${Math.max(testsTaken - 1, 0)} this week`;
    if (averageScoreEl) averageScoreEl.textContent = `${avgScore}%`;
    if (averageDeltaEl) averageDeltaEl.textContent = `+${Math.max(avgScore - 75, 0)}% vs last week`;
    if (streakEl) streakEl.textContent = `${streak} days`;
    if (streakCaptionEl) streakCaptionEl.textContent = streak >= 3 ? "Keep it up!" : "Build consistency!";
    if (practiceTimeEl) practiceTimeEl.textContent = formatDuration(totalMinutes);
}

function renderRecentActivity(sessions) {
    const list = document.getElementById("recentActivityList");
    if (!list) return;

    const icons = {
        test: "📝",
        interview: "🎤",
        notes: "📚"
    };

    const sorted = sessions
        .slice()
        .sort(function (a, b) {
            return new Date(b.completedAt) - new Date(a.completedAt);
        })
        .slice(0, 3);

    list.innerHTML = sorted.map(function (session) {
        return `
            <div class="session">
                <span>${icons[session.type] || "📌"}</span>
                <div>
                    <b>${session.title}</b>
                    <small>${session.topic} • ${session.type === "test" ? "Test" : session.type === "interview" ? "Interview" : "Reading"}</small>
                </div>
                <strong>${session.score}%</strong>
                <span>${session.durationMin} min</span>
                <span>${formatRelativeDay(session.completedAt)}</span>
            </div>
        `;
    }).join("");
}

function buildChartData(sessions) {
    const scores = sessions
        .filter(function (session) {
            return typeof session.score === "number";
        })
        .slice()
        .sort(function (a, b) {
            return new Date(a.completedAt) - new Date(b.completedAt);
        })
        .map(function (session) {
            return session.score;
        });

    if (scores.length >= 5) {
        return scores.slice(-5);
    }

    return [48, 62, 55, 78, 69];
}

function activateScreen(tabName) {
    if (!tabName) return;

    screenPanels.forEach(function (panel) {
        panel.classList.toggle("active", panel.dataset.panel === tabName);
    });

    screenTriggers.forEach(function (trigger) {
        const matches = trigger.dataset.tab === tabName;
        if (trigger.classList.contains("view-tab") || trigger.classList.contains("menu-item")) {
            trigger.classList.toggle("active", matches);
        }
    });
}

function openProfileModal() {
    if (!profileModal) return;
    profileModal.classList.add("open");
    profileModal.setAttribute("aria-hidden", "false");
    if (profileWrap) {
        profileWrap.classList.remove("open");
    }
}

function closeProfileModal() {
    if (!profileModal) return;
    profileModal.classList.remove("open");
    profileModal.setAttribute("aria-hidden", "true");
}

screenTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {

        const href = trigger.getAttribute("href");

        // Agar actual HTML page ka link hai
        if (href && href !== "#") {
            return;
        }

        event.preventDefault();

        // If this is the mock-tests trigger, open the standalone mock-test page
        if (trigger.dataset && trigger.dataset.tab === "mock-tests") {
            window.location.href = "mock-test.html";
            return;
        }

        activateScreen(trigger.dataset.tab);
    });
});

if (quickActions.length) {
    quickActions.forEach(function (action) {
        action.addEventListener("click", function (event) {

            const href = action.getAttribute("href");

            if (href && href !== "#") {
                return;
            }

            event.preventDefault();

            // Quick actions that lead to the mock test page should open it
            if (action.dataset && action.dataset.tab === "mock-tests") {
                window.location.href = "mock-test.html";
                return;
            }

            activateScreen(action.dataset.tab);
        });
    });
}

const startInterview = document.getElementById("startInterview");

if (startInterview) {
    startInterview.addEventListener("click", function () {
        activateScreen("ai-interview");
    });
}

const openLiveSession = document.querySelector('.recent-activity a[data-tab="ai-interview"]');

if (openLiveSession) {
    openLiveSession.addEventListener("click", function (event) {
        event.preventDefault();
        activateScreen("ai-interview");
    });
}

if (questionOptions.length) {
    questionOptions.forEach(function (option) {
        option.addEventListener("click", function () {
            questionOptions.forEach(function (item) {
                item.classList.remove("active");
            });
            option.classList.add("active");
        });
    });
}

if (topicLinks.length) {
    topicLinks.forEach(function (topic) {
        topic.addEventListener("click", function () {
            topicLinks.forEach(function (item) {
                item.classList.remove("active");
            });
            topic.classList.add("active");
        });
    });
}

// ================================
// PROFILE
// ================================

const profile = document.querySelector(".profile");

if (profile) {
    profile.addEventListener("click", function () {
        if (profileWrap) {
            profileWrap.classList.toggle("open");
        }
    });

    profile.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (profileWrap) {
                profileWrap.classList.toggle("open");
            }
        }
    });
}

if (profileMenuItems.length) {
    profileMenuItems.forEach(function (item) {
        item.addEventListener("click", function () {
            openProfileModal();
        });
    });
}

if (profileCloseButtons.length) {
    profileCloseButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            closeProfileModal();
        });
    });
}

if (profileModal) {
    profileModal.addEventListener("click", function (event) {
        if (event.target === profileModal) {
            closeProfileModal();
        }
    });
}

// ================================
// NOTIFICATION
// ================================

const notification = document.querySelector(".notification");

if (notification) {
    notification.addEventListener("click", function () {
        activateScreen("mock-tests");
    });
}

// ================================
// PREMIUM BUTTON
// ================================

const premiumButton = document.querySelector(".premium-card button");

if (premiumButton) {
    premiumButton.addEventListener("click", function () {
        activateScreen("report");
    });
}

// ================================
// LIVE TIMER
// ================================

function startLiveTimer() {
    const timer = document.getElementById("liveTimer");
    if (!timer) return;

    const initial = timer.textContent.trim();
    const parts = initial.split(":").map(Number);
    let totalSeconds = (parts[0] || 0) * 60 + (parts[1] || 0);

    setInterval(function () {
        totalSeconds += 1;
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
        const seconds = (totalSeconds % 60).toString().padStart(2, "0");
        timer.textContent = `${minutes}:${seconds}`;
    }, 1000);
}

// ================================
// PERFORMANCE CHART (SVG)
// ================================

function drawPerformanceChart(data) {
    const svg = document.getElementById('performanceChart');
    if (!svg) return;

    const chartData = Array.isArray(data) && data.length ? data : [48, 62, 55, 78, 69];

    // viewBox dimensions
    const vbW = 500, vbH = 160;
    const padding = 28;

    // clear any existing children
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // draw horizontal grid lines (at 25%,50%,75%)
    [0.25, 0.5, 0.75].forEach(frac => {
        const y = padding + (1 - frac) * (vbH - padding * 2);
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', padding);
        line.setAttribute('x2', vbW - padding);
        line.setAttribute('y1', y);
        line.setAttribute('y2', y);
        line.classList.add('grid-line');
        svg.appendChild(line);
    });

    // compute points
    const step = (vbW - padding * 2) / (chartData.length - 1);
    const points = chartData.map((v, i) => {
        const x = padding + i * step;
        const y = padding + (1 - v / 100) * (vbH - padding * 2);
        return { x, y, v };
    });

    // build smooth path using simple quadratic smoothing
    let d = '';
    for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (i === 0) d += `M ${p.x} ${p.y}`;
        else {
            const prev = points[i - 1];
            const cx = (prev.x + p.x) / 2;
            d += ` Q ${prev.x} ${prev.y} ${cx} ${(prev.y + p.y) / 2}`;
            d += ` T ${p.x} ${p.y}`;
        }
    }

    // Create path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.classList.add('chart-path');
    svg.appendChild(path);

    // optionally add subtle filled area under the curve
    try {
        const areaD = d + ` L ${vbW - padding} ${vbH - padding} L ${padding} ${vbH - padding} Z`;
        const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        area.setAttribute('d', areaD);
        area.classList.add('chart-area');
        svg.insertBefore(area, path);
    } catch (e) {}

    // add point markers
    points.forEach(p => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', p.x);
        c.setAttribute('cy', p.y);
        c.setAttribute('r', 4);
        c.setAttribute('fill', 'white');
        c.setAttribute('stroke', 'var(--primary)');
        c.setAttribute('stroke-width', 2);
        c.classList.add('chart-point');
        svg.appendChild(c);
    });

    // animate path drawing
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    requestAnimationFrame(() => {
        path.style.transition = 'stroke-dashoffset 1100ms cubic-bezier(.2,.9,.2,1)';
        path.style.strokeDashoffset = '0';
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const sessions = loadSessions();
    activateScreen("dashboard");
    updateDashboardStats(sessions);
    renderRecentActivity(sessions);
    drawPerformanceChart(buildChartData(sessions));
    startLiveTimer();

    document.addEventListener("click", function (event) {
        if (!profileWrap || profileWrap.contains(event.target)) return;
        profileWrap.classList.remove("open");
    });
});