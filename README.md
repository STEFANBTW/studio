# Orient Internal Omni Dashboard (God Mode)

## 🏛️ The Manifesto
The Orient Command Center is a high-stakes, role-based governance platform designed for the multi-division luxury lifestyle corporation. It is engineered to transform corporate data into decisive action while maintaining a premium, authoritative aesthetic.

---

## 👑 Role-Based Access Control (RBAC)
The dashboard dynamically reconfigures itself based on three distinct levels of authority:

1.  **CEO / General Manager (Boss)**
    *   **Scope:** Global.
    *   **Capabilities:** View total ₦ revenue aggregation, authorize CapEx requests, manage global users, and audit every division node.
2.  **Head of Division (HOD)**
    *   **Scope:** Division-Specific (e.g., Bakery, Water).
    *   **Capabilities:** Approve staff operational requests, manage division P&L, escalate high-impact changes to the CEO.
3.  **Operational Staff**
    *   **Scope:** Task-Specific.
    *   **Capabilities:** Execute standard workflows, log inventory status, and submit approval requests for sensitive actions.

---

## 🛡️ The ActionGuard Protocol
Every button in the system is protected by the **ActionGuard**. It intercepts user intent:
*   **Direct Execution:** If the user has sufficient authority for the action sensitivity (Low/High).
*   **Routed Request:** If authority is insufficient, the action is automatically wrapped in a request and sent to the superior's inbox for approval.

---

## 🏗️ The 6-Division Ecosystem

### 🍞 Bakery
*   **Custom Cake Queue:** Kanban management for 3D Configurator orders.
*   **Wholesale Portal:** Tracking B2B contracts for external cafes.
*   **Artisan Inventory:** Stock control for specialized ingredients like Raspberry Velvet.

### 🍽️ Dining
*   **Reservation Map:** VIP table assignment and occupancy monitoring.
*   **Sommelier Vault:** Inventory tracking for high-value vintage wines.
*   **Kitchen Display (KDS):** Real-time ticket management for chefs.

### 🎮 Games
*   **VR Telemetry:** Real-time health monitoring for Lagos Saber and Sahara Heat rigs.
*   **Tournament Director:** Bracket management for the Cyber Odyssey series.

### 🍸 Lounge
*   **Velvet Rope:** Digital guest list with VIP flagging and check-in.
*   **Bottle Service:** High-precision spirit inventory tracking.

### 🛒 Market
*   **Product Master:** SKU management with bulk pricing tools.
*   **Pick & Pack:** Logistics fulfillment for supermarket delivery.
*   **Expiry Tracker:** Automated alerts for perishable produce.

### 💧 Water
*   **Fleet Command:** Logistics map for delivery trucks and route optimization.
*   **Quality Logbook:** Daily pH/TDS readings to ensure purity compliance.

---

## 🧠 Intelligence & Experience
*   **AI Anomaly Detection:** Powered by Google Gemini (Genkit) to scan for operational risks.
*   **Scroll Reveal:** Premium, slow-sync animations (1.2s) that minimize cognitive stress.
*   **Mission Control:** A prioritized "Action Hub" that tells the user exactly what needs attention now.
*   **Slate & Gold Aesthetic:** A luxury dark-mode theme reflecting the Orient brand identity.

---

## 🛠️ Tech Stack
*   **Framework:** Next.js 15 (App Router)
*   **Styling:** Tailwind CSS + ShadCN UI
*   **Animations:** Framer Motion
*   **Analytics:** Recharts
*   **AI:** Genkit + Google AI Plugin
*   **State:** React Context API (RBAC Engine)
