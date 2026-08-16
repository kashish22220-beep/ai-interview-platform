const appState = {
	stats: {
		totalUsers: 1284,
		activeToday: 362,
		testsTaken: 5430,
		interviewsConducted: 1190,
		avgScore: 74.6
	},
	signupTrend: [18, 24, 29, 33, 28, 41, 47, 45, 52, 58, 61, 66],
	topicsAttempted: [
		{ topic: "Java", count: 620 },
		{ topic: "SQL", count: 540 },
		{ topic: "System Design", count: 430 },
		{ topic: "JavaScript", count: 390 }
	],
	users: [
		{
			id: 1,
			name: "Aarav Sharma",
			email: "aarav@example.com",
			signupDate: "2026-06-12",
			status: "active",
			tests: ["Java Basics - 82", "SQL Joins - 75"],
			interviews: ["Backend (78)", "HR (80)"]
		},
		{
			id: 2,
			name: "Diya Mehta",
			email: "diya@example.com",
			signupDate: "2026-07-01",
			status: "inactive",
			tests: ["OOP Concepts - 67"],
			interviews: ["PM (72)"]
		},
		{
			id: 3,
			name: "Kabir Khan",
			email: "kabir@example.com",
			signupDate: "2026-07-20",
			status: "blocked",
			tests: ["System Design - 49"],
			interviews: ["Backend (45)"]
		}
	],
	mockTests: [
		{
			id: 1,
			topic: "Java Programming",
			description: "Core Java, OOP, Collections, Exception Handling and more.",
			questions: 10,
			difficulty: "Easy",
			duration: 10,
			icon: "☕"
		},
		{
			id: 2,
			topic: "Spring Boot",
			description: "Spring Core, REST API, JPA, Hibernate and MVC.",
			questions: 10,
			difficulty: "Medium",
			duration: 10,
			icon: "🌱"
		},
		{
			id: 3,
			topic: "SQL & Database",
			description: "SQL queries, joins, normalization and database concepts.",
			questions: 10,
			difficulty: "Medium",
			duration: 10,
			icon: "🗄️"
		}
	],
	notes: [
		{
			id: 1,
			topic: "Java",
			title: "Collections Overview",
			content: "<p>ArrayList, LinkedList, HashMap basics.</p>",
			status: "published"
		}
	],
	roles: ["Backend", "PM", "HR"],
	systemPrompt: "You are an AI interviewer. Ask role-specific, practical questions and provide concise feedback.",
	logs: [
		{
			user: "Aarav Sharma",
			role: "Backend",
			date: "2026-08-09",
			score: 78,
			transcript: "Asked on APIs, DB transactions, and scaling strategy."
		},
		{
			user: "Diya Mehta",
			role: "PM",
			date: "2026-08-10",
			score: 72,
			transcript: "Focused on product metrics and trade-off analysis."
		}
	]
};

function byId(id) {
	return document.getElementById(id);
}

function setupNavigation() {
	const navButtons = document.querySelectorAll(".nav-btn");
	const sections = document.querySelectorAll(".section");

	navButtons.forEach((button) => {
		button.addEventListener("click", () => {
			navButtons.forEach((btn) => btn.classList.remove("active"));
			sections.forEach((section) => section.classList.remove("active"));
			button.classList.add("active");
			byId(button.dataset.section).classList.add("active");
		});
	});
}

function renderStatsCards() {
	const cards = [
		{ label: "Total Users", value: appState.stats.totalUsers },
		{ label: "Active Today", value: appState.stats.activeToday },
		{ label: "Tests Taken", value: appState.stats.testsTaken },
		{ label: "Interviews Conducted", value: appState.stats.interviewsConducted }
	];

	byId("statsCards").innerHTML = cards
		.map((card) => `<div class="stat-card"><h5>${card.label}</h5><p>${card.value}</p></div>`)
		.join("");

	byId("avgScoreMetric").textContent = `${appState.stats.avgScore}%`;
}

function drawSignupTrendChart() {
	const canvas = byId("signupTrendChart");
	const ctx = canvas.getContext("2d");
	const points = appState.signupTrend;
	const width = canvas.width;
	const height = canvas.height;
	const leftPad = 40;
	const rightPad = 20;
	const topPad = 20;
	const bottomPad = 30;
	const maxVal = Math.max(...points) + 10;
	const minVal = 0;

	ctx.clearRect(0, 0, width, height);

	ctx.strokeStyle = "#d9edf9";
	ctx.lineWidth = 1;
	for (let i = 0; i <= 4; i += 1) {
		const y = topPad + ((height - topPad - bottomPad) / 4) * i;
		ctx.beginPath();
		ctx.moveTo(leftPad, y);
		ctx.lineTo(width - rightPad, y);
		ctx.stroke();
	}

	const xStep = (width - leftPad - rightPad) / (points.length - 1);

	ctx.strokeStyle = "#1E88E5";
	ctx.lineWidth = 2;
	ctx.beginPath();

	points.forEach((value, index) => {
		const x = leftPad + xStep * index;
		const y = topPad + ((maxVal - value) / (maxVal - minVal)) * (height - topPad - bottomPad);
		if (index === 0) {
			ctx.moveTo(x, y);
		} else {
			ctx.lineTo(x, y);
		}
	});
	ctx.stroke();

	ctx.fillStyle = "#1565C0";
	points.forEach((value, index) => {
		const x = leftPad + xStep * index;
		const y = topPad + ((maxVal - value) / (maxVal - minVal)) * (height - topPad - bottomPad);
		ctx.beginPath();
		ctx.arc(x, y, 3, 0, Math.PI * 2);
		ctx.fill();
	});
}

function renderTopicBars() {
	const maxValue = Math.max(...appState.topicsAttempted.map((item) => item.count));
	byId("topicsBars").innerHTML = appState.topicsAttempted
		.map((item) => {
			const width = Math.round((item.count / maxValue) * 100);
			return `
				<div class="bar-row">
					<span>${item.topic}</span>
					<div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div>
					<strong>${item.count}</strong>
				</div>
			`;
		})
		.join("");
}

function renderUsers() {
	const query = byId("userSearch").value.trim().toLowerCase();
	const status = byId("userStatusFilter").value;

	const filtered = appState.users.filter((user) => {
		const searchHit = user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query);
		const statusHit = status === "all" || user.status === status;
		return searchHit && statusHit;
	});

	byId("usersTableBody").innerHTML = filtered
		.map(
			(user) => `
			<tr>
				<td>${user.name}</td>
				<td>${user.email}</td>
				<td>${user.signupDate}</td>
				<td><span class="status ${user.status}">${user.status}</span></td>
				<td>
					<button data-action="view" data-id="${user.id}">View History</button>
					<button data-action="toggle-block" data-id="${user.id}">${user.status === "blocked" ? "Unblock" : "Block"}</button>
					<button data-action="delete" data-id="${user.id}">Delete</button>
				</td>
			</tr>
		`
		)
		.join("");
}

function showUserHistory(userId) {
	const user = appState.users.find((item) => item.id === userId);
	if (!user) {
		return;
	}
	byId("selectedUserLabel").textContent = `Showing history for ${user.name}`;
	byId("userTestsHistory").innerHTML = user.tests.map((test) => `<li>${test}</li>`).join("");
	byId("userInterviewsHistory").innerHTML = user.interviews.map((interview) => `<li>${interview}</li>`).join("");
}

function setupUsersEvents() {
	byId("userSearch").addEventListener("input", renderUsers);
	byId("userStatusFilter").addEventListener("change", renderUsers);

	byId("usersTableBody").addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof HTMLButtonElement)) {
			return;
		}
		const userId = Number(target.dataset.id);
		const action = target.dataset.action;
		const user = appState.users.find((item) => item.id === userId);

		if (!user) {
			return;
		}

		if (action === "view") {
			showUserHistory(userId);
		}

		if (action === "toggle-block") {
			user.status = user.status === "blocked" ? "active" : "blocked";
			renderUsers();
		}

		if (action === "delete") {
			appState.users = appState.users.filter((item) => item.id !== userId);
			renderUsers();
			byId("selectedUserLabel").textContent = "Select a user to view individual history.";
			byId("userTestsHistory").innerHTML = "";
			byId("userInterviewsHistory").innerHTML = "";
		}
	});
}

function renderMockTests() {
	byId("mockTestsGrid").innerHTML = appState.mockTests
		.map(
			(test) => `
			<div class="mock-card">
				<div class="mock-icon">${test.icon}</div>
				<h4>${test.topic}</h4>
				<p>${test.description}</p>
				<div class="mock-meta">
					<span>${test.questions} Questions</span>
					<span>⏱ ${test.duration} min</span>
				</div>
				<div class="mock-difficulty ${test.difficulty.toLowerCase()}">${test.difficulty}</div>
				<div class="mock-actions">
					<button class="primary" data-action="edit" data-id="${test.id}">Edit</button>
					<button data-action="delete" data-id="${test.id}">Delete</button>
				</div>
			</div>
		`
		)
		.join("");
}

function resetMockTestForm() {
	byId("mockTestId").value = "";
	byId("mockTestForm").reset();
}

function setupMockTestsEvents() {
	byId("mockTestForm").addEventListener("submit", (event) => {
		event.preventDefault();
		const id = byId("mockTestId").value;
		const payload = {
			topic: byId("testTopic").value.trim(),
			description: byId("testDescription").value.trim(),
			questions: Number(byId("testQuestions").value),
			difficulty: byId("testDifficulty").value,
			duration: Number(byId("testDuration").value),
			icon: byId("testIcon").value.trim()
		};

		if (id) {
			const index = appState.mockTests.findIndex((test) => test.id === Number(id));
			appState.mockTests[index] = { ...appState.mockTests[index], ...payload };
		} else {
			appState.mockTests.push({
				id: Date.now(),
				...payload
			});
		}

		resetMockTestForm();
		renderMockTests();
	});

	byId("mockTestReset").addEventListener("click", resetMockTestForm);

	byId("mockTestsGrid").addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof HTMLButtonElement)) {
			return;
		}

		const testId = Number(target.dataset.id);
		const test = appState.mockTests.find((item) => item.id === testId);
		if (!test) {
			return;
		}

		if (target.dataset.action === "edit") {
			byId("mockTestId").value = String(test.id);
			byId("testTopic").value = test.topic;
			byId("testDescription").value = test.description;
			byId("testQuestions").value = test.questions;
			byId("testDifficulty").value = test.difficulty;
			byId("testDuration").value = test.duration;
			byId("testIcon").value = test.icon;
		}

		if (target.dataset.action === "delete") {
			appState.mockTests = appState.mockTests.filter((item) => item.id !== testId);
			renderMockTests();
		}
	});
}

function renderNotes() {
	byId("notesTableBody").innerHTML = appState.notes
		.map(
			(note) => `
			<tr>
				<td>${note.topic}</td>
				<td>${note.title}</td>
				<td><span class="status ${note.status}">${note.status}</span></td>
				<td>
					<button data-action="edit" data-id="${note.id}">Edit</button>
					<button data-action="delete" data-id="${note.id}">Delete</button>
				</td>
			</tr>
		`
		)
		.join("");
}

function saveNote(status) {
	const id = byId("noteId").value;
	const payload = {
		topic: byId("noteTopic").value.trim(),
		title: byId("noteTitle").value.trim(),
		content: byId("noteContent").innerHTML.trim(),
		status
	};

	if (!payload.topic || !payload.title || !payload.content) {
		return;
	}

	if (id) {
		const index = appState.notes.findIndex((note) => note.id === Number(id));
		appState.notes[index] = { ...appState.notes[index], ...payload };
	} else {
		appState.notes.push({ id: Date.now(), ...payload });
	}

	resetNoteForm();
	renderNotes();
}

function resetNoteForm() {
	byId("noteId").value = "";
	byId("noteForm").reset();
	byId("noteContent").innerHTML = "";
}

function setupNotesEvents() {
	document.querySelectorAll(".editor-toolbar button").forEach((button) => {
		button.addEventListener("click", () => {
			const command = button.dataset.cmd;
			document.execCommand(command, false, null);
			byId("noteContent").focus();
		});
	});

	byId("saveDraftBtn").addEventListener("click", () => saveNote("draft"));
	byId("publishNoteBtn").addEventListener("click", () => saveNote("published"));
	byId("noteReset").addEventListener("click", resetNoteForm);

	byId("notesTableBody").addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof HTMLButtonElement)) {
			return;
		}
		const noteId = Number(target.dataset.id);
		const note = appState.notes.find((item) => item.id === noteId);
		if (!note) {
			return;
		}

		if (target.dataset.action === "edit") {
			byId("noteId").value = String(note.id);
			byId("noteTopic").value = note.topic;
			byId("noteTitle").value = note.title;
			byId("noteContent").innerHTML = note.content;
		}

		if (target.dataset.action === "delete") {
			appState.notes = appState.notes.filter((item) => item.id !== noteId);
			renderNotes();
		}
	});
}

function renderRoles() {
	byId("rolesWrap").innerHTML = appState.roles
		.map((role) => `<span class="chip">${role}<button data-role="${role}" title="Remove">×</button></span>`)
		.join("");
}

function renderLogs() {
	byId("logsTableBody").innerHTML = appState.logs
		.map(
			(log) => `
			<tr>
				<td>${log.user}</td>
				<td>${log.role}</td>
				<td>${log.date}</td>
				<td>${log.score}</td>
				<td>${log.transcript}</td>
			</tr>
		`
		)
		.join("");
}

function setupInterviewEvents() {
	byId("systemPrompt").value = appState.systemPrompt;

	byId("addRoleBtn").addEventListener("click", () => {
		const role = byId("newRoleInput").value.trim();
		if (!role || appState.roles.includes(role)) {
			return;
		}
		appState.roles.push(role);
		byId("newRoleInput").value = "";
		renderRoles();
	});

	byId("rolesWrap").addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof HTMLButtonElement)) {
			return;
		}
		const role = target.dataset.role;
		appState.roles = appState.roles.filter((item) => item !== role);
		renderRoles();
	});

	byId("savePromptBtn").addEventListener("click", () => {
		appState.systemPrompt = byId("systemPrompt").value;
	});
}

function renderFlaggedSessions() {
	const flagged = appState.logs
		.filter((log) => log.score < 60)
		.map((log) => ({ user: log.user, sessionType: log.role, score: log.score, reason: "Low score" }));

	byId("flaggedTableBody").innerHTML = flagged
		.map(
			(item) => `
			<tr>
				<td>${item.user}</td>
				<td>${item.sessionType}</td>
				<td>${item.score}</td>
				<td>${item.reason}</td>
			</tr>
		`
		)
		.join("");
}

function setupReportEvents() {
	byId("exportReportBtn").addEventListener("click", () => {
		const rows = [
			["Metric", "Value"],
			["Total Users", appState.stats.totalUsers],
			["Active Today", appState.stats.activeToday],
			["Tests Taken", appState.stats.testsTaken],
			["Interviews Conducted", appState.stats.interviewsConducted],
			["Average Score", `${appState.stats.avgScore}%`]
		];

		const csv = rows.map((row) => row.join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "platform-report.csv";
		link.click();
		URL.revokeObjectURL(url);
	});
}

function setupSettingsEvents() {
	byId("apiForm").addEventListener("submit", (event) => {
		event.preventDefault();
	});

	byId("profileForm").addEventListener("submit", (event) => {
		event.preventDefault();
	});
}

function initDashboard() {
	setupNavigation();

	renderStatsCards();
	drawSignupTrendChart();
	renderTopicBars();

	renderUsers();
	setupUsersEvents();

	renderMockTests();
	setupMockTestsEvents();

	renderNotes();
	setupNotesEvents();

	renderRoles();
	renderLogs();
	setupInterviewEvents();

	renderFlaggedSessions();
	setupReportEvents();

	setupSettingsEvents();
}

document.addEventListener("DOMContentLoaded", initDashboard);
