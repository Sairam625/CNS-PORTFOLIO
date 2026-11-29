# UPI Offline Mesh — CNS Course Project Portfolio

A high-performance, responsive React + Vite + Tailwind CSS portfolio website showcasing the **UPI Offline Mesh (Mesh-Routed Deferred Settlement for Offline UPI Payments)** project for the **Cryptography and Network Security (CNS)** course.

Live design inspired by and benchmarked against reference CNS portfolios with specialized FinTech, banking, and cryptography aesthetics.

---

## 🌟 Key Features

1. **FinTech & Indian Rupee (₹) Aesthetics**:
   - Live Indian Rupee currency badges (`CurrencyBadge`), animated mesh rupee packet tokens.
   - Core Banking Ledger view (Alice: ₹5,000, Bob: ₹1,000, Carol: ₹2,500, Dave: ₹500).
   - Optimistic Locking `@Version` badge indicators and digital passbook receipts.
   - Synthesized Web Audio API transaction chimes and security alerts.

2. **Interactive Cryptography Laboratory (`/security`)**:
   - Construct real payment instructions in browser.
   - Encrypt with RSA-OAEP 2048 + AES-256-GCM.
   - View wire byte layout (`[RSA key: 256B][IV: 12B][Ciphertext + Tag: 16B]`).
   - Test single-bit ciphertext tampering -> Triggers `AEADBadTagException` in real time.

3. **Live Mesh Network Lab (`/simulator`)**:
   - 5 Virtual Devices (`phone-alice`, `phone-stranger1`, `phone-stranger2`, `phone-stranger3`, `phone-bridge`).
   - Dynamic Bluetooth Low Energy (BLE) range slider (40px to 300px).
   - Packet Loss % slider and max retry configurations.
   - Physical Network Partition toggle (Group A vs Group B).
   - One-hop gossip propagation, TTL decrement, and 4G bridge upload with instant ACID ledger debit/credit.

4. **Executable Attack Simulator (`/attacks`)**:
   - **Ciphertext Tampering**: Bit-flipping in GCM tag caught before ledger impact.
   - **Replay Attack**: Duplicate SHA-256 hash collision detection in $O(1)$ pre-decryption cache.
   - **Expired Packet Attack**: Timestamp freshness window rejection ($> 86,400s$).
   - **Invalid Amount Attack**: Negative amount rejected by business settlement engine.

5. **Complete Technical Documentation**:
   - **Overview (`/project`)**: Problem of connectivity, UPI 123PAY vs Soundbox vs Mesh, RBAC matrix.
   - **Architecture (`/architecture`)**: 6-Tier layered architecture, mathematical gossip models.
   - **Workflow (`/workflow`)**: 7-stage interactive stepper from offline signing to banking settlement.
   - **Implementation (`/implementation`)**: Spring Boot directory tree, JPA models, interactive REST API explorer.
   - **Testing (`/testing`)**: Multi-threaded concurrency stress test (3 bridges simultaneous delivery race condition).
   - **Gallery (`/gallery`)**: High-fidelity interface previews of `dashboard.html` and the Mesh Lab.
   - **Team (`/team`)**: Team members, USNs, roles, faculty guide, department details.

---

## 🚀 How to Run Locally

### Option 1: Double-click script (Windows)
Double-click `start-portfolio.cmd` in the project root. It will start the server and open your default browser automatically.

### Option 2: Command Line
```bash
# Navigate to portfolio directory
cd portfolio

# Install dependencies (if not already installed)
pnpm install
# or: npm install

# Start development server
pnpm run dev
# or: npm run dev
```

The site will be available at: **http://localhost:5173/**

---

## 🌐 Deploy to Vercel (Free 1-Click Deployment)

Just like the reference site (`https://secure-e-commerce-cryptogrpahy-portfolio.vercel.app/`), you can deploy this website to Vercel in 1 minute:

1. Push this folder to your GitHub account (or drag & drop the `portfolio` folder on [vercel.com](https://vercel.com)).
2. Import project into Vercel.
3. Framework Preset: **Vite**
4. Root Directory: `portfolio` (or leave default if deploying repo of the portfolio folder).
5. Build Command: `pnpm run build` or `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**!

A `vercel.json` rewrite file is already included for smooth client-side routing.
