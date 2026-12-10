
const http = require('http');

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>UptimeWatch | Monitoring Dashboard</title>

        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                background: #0b1120;
                color: #e2e8f0;
            }

            .layout {
                display: flex;
                min-height: 100vh;
            }

            /* Sidebar */

            .sidebar {
                width: 240px;
                background: #111a2e;
                padding: 30px 20px;
                border-right: 1px solid #253047;
            }

            .logo {
                font-size: 23px;
                font-weight: bold;
                color: #60a5fa;
                margin-bottom: 45px;
            }

            .nav-title {
                color: #64748b;
                font-size: 11px;
                margin-bottom: 15px;
                letter-spacing: 2px;
            }

            .nav-item {
                padding: 13px;
                margin-bottom: 8px;
                border-radius: 8px;
                color: #94a3b8;
                cursor: pointer;
            }

            .nav-item.active {
                background: #1e3a5f;
                color: #60a5fa;
            }

            /* Main dashboard */

            .main {
                flex: 1;
                padding: 35px;
                min-width: 0;
            }

            .topbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 35px;
                gap: 15px;
            }

            h1 {
                font-size: 28px;
                margin-bottom: 8px;
            }

            .subtitle {
                color: #94a3b8;
                font-size: 14px;
            }

            .button {
                background: #2563eb;
                color: white;
                padding: 12px 18px;
                border: none;
                border-radius: 8px;
                font-weight: bold;
                cursor: pointer;
            }

            .button:hover {
                background: #3b82f6;
            }

            /* Statistics */

            .stats {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 18px;
                margin-bottom: 30px;
            }

            .card {
                background: #151f33;
                border: 1px solid #253047;
                padding: 23px;
                border-radius: 12px;
            }

            .card p {
                color: #94a3b8;
                font-size: 13px;
                margin-bottom: 15px;
            }

            .card h2 {
                font-size: 28px;
            }

            .green {
                color: #4ade80;
            }

            .blue {
                color: #60a5fa;
            }

            .purple {
                color: #c084fc;
            }

            /* Website table */

            .section {
                background: #151f33;
                border: 1px solid #253047;
                border-radius: 12px;
                padding: 25px;
                overflow-x: auto;
            }

            .section h2 {
                font-size: 18px;
                margin-bottom: 25px;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                min-width: 500px;
            }

            th {
                color: #64748b;
                font-size: 12px;
                padding: 14px;
                border-bottom: 1px solid #253047;
            }

            td {
                padding: 18px 14px;
                border-bottom: 1px solid #253047;
                font-size: 14px;
            }

            .status {
                color: #4ade80;
                background: #123526;
                padding: 6px 10px;
                border-radius: 20px;
                font-size: 12px;
            }

            .footer {
                color: #64748b;
                text-align: center;
                margin-top: 35px;
                font-size: 12px;
            }

            @media (max-width: 900px) {
                .stats {
                    grid-template-columns: repeat(2, 1fr);
                }

                .sidebar {
                    width: 190px;
                }
            }

            @media (max-width: 600px) {
                .sidebar {
                    display: none;
                }

                .main {
                    padding: 20px;
                }

                .topbar {
                    align-items: flex-start;
                    flex-direction: column;
                }

                .stats {
                    grid-template-columns: 1fr;
                }
            }

        </style>
    </head>

    <body>

        <div class="layout">

            <aside class="sidebar">

                <div class="logo">◉ UptimeWatch</div>

                <p class="nav-title">MENU</p>

                <div class="nav-item active">▦ Dashboard</div>
                <div class="nav-item">◎ Monitors</div>
                <div class="nav-item">◷ Incidents</div>
                <div class="nav-item">⚙ Settings</div>

            </aside>

            <main class="main">

                <div class="topbar">

                    <div>
                        <h1>Dashboard</h1>
                        <p class="subtitle">
                            Monitor your website performance.
                        </p>
                    </div>

                    <button class="button">
                        + Add Website
                    </button>

                </div>

                <div class="stats">

                    <div class="card">
                        <p>Total Monitors</p>
                        <h2>08</h2>
                    </div>

                    <div class="card">
                        <p>Operational</p>
                        <h2 class="green">07</h2>
                    </div>

                    <div class="card">
                        <p>Average Uptime</p>
                        <h2 class="blue">99.9%</h2>
                    </div>

                    <div class="card">
                        <p>Avg Response Time</p>
                        <h2 class="purple">124 ms</h2>
                    </div>

                </div>

                <div class="section">

                    <h2>Website Monitors</h2>

                    <table>

                        <thead>
                            <tr>
                                <th>WEBSITE</th>
                                <th>STATUS</th>
                                <th>UPTIME</th>
                                <th>RESPONSE</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>google.com</td>
                                <td><span class="status">● Online</span></td>
                                <td>99.99%</td>
                                <td>85 ms</td>
                            </tr>

                            <tr>
                                <td>github.com</td>
                                <td><span class="status">● Online</span></td>
                                <td>99.95%</td>
                                <td>120 ms</td>
                            </tr>

                            <tr>
                                <td>amazon.com</td>
                                <td><span class="status">● Online</span></td>
                                <td>99.90%</td>
                                <td>145 ms</td>
                            </tr>

                            <tr>
                                <td>example.com</td>
                                <td><span class="status">● Online</span></td>
                                <td>99.80%</td>
                                <td>110 ms</td>
                            </tr>

                        </tbody>

                    </table>

                </div>

                <div class="footer">
                    UptimeWatch © 2026 | Website Monitoring Platform
                </div>

            </main>

        </div>

    </body>
    </html>
    `);

});

server.listen(3000, () => {
    console.log("UptimeWatch running at http://localhost:3000 - CI/CD test");
});
