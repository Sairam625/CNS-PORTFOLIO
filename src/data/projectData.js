// Comprehensive technical data for UPI Offline Mesh CNS Portfolio
export const projectMeta = {
  title: "UPI Offline Mesh",
  subtitle: "Secure Offline Payment Simulation Routed Through Device Mesh Networks",
  courseName: "Cryptography & Network Security (CNS)",
  courseCode: "21CS702",
  academicYear: "2026–2027",
  department: "Department of Computer Science & Engineering",
  institution: "KLE Technological University, Hubballi",
  github: {
    repoName: "Offline-upi-payment",
    url: "https://github.com/Prateek-S004/Offline-upi-payment.git",
    branch: "main"
  },
  stats: [
    { label: "Double-Spend Prevention", value: "100%", sub: "SHA-256 Hash + Atomic DB Lock", icon: "ShieldCheck" },
    { label: "Hybrid Cryptography", value: "AES-256 + RSA", sub: "GCM Authenticated + OAEP 2048", icon: "Lock" },
    { label: "Concurrency Resiliency", value: "0 Duplicates", sub: "Verified via 3-Bridge Race Test", icon: "Zap" },
    { label: "Zero-Internet Operation", value: "Mesh Gossiping", sub: "Hop-by-Hop BLE Emulation", icon: "Radio" },
    { label: "Max Daily Limit", value: "₹25,000", sub: "Thread-Safe Limit Validation", icon: "IndianRupee" },
  ]
};

export const demoAccounts = [
  { vpa: "sairam@demo", name: "Sairam H", role: "Primary Sender (Basement/Offline)", initialBalance: 5000.00, pin: "1111", avatar: `${import.meta.env.BASE_URL}assets/Sairam.png`, roll: "651" },
  { vpa: "prateek@demo", name: "Prateek S", role: "Merchant / Receiver", initialBalance: 1000.00, pin: "2222", avatar: `${import.meta.env.BASE_URL}assets/prateek.png`, roll: "506" },
  { vpa: "mahanth@demo", name: "Mahanth H", role: "BLE Mesh Relay #1", initialBalance: 2500.00, pin: "3333", avatar: `${import.meta.env.BASE_URL}assets/Mahanth.png`, roll: "501" },
  { vpa: "veeresh@demo", name: "Veeresh H", role: "BLE Mesh Relay #2", initialBalance: 2000.00, pin: "4444", avatar: `${import.meta.env.BASE_URL}assets/veeresh.png`, roll: "502" },
  { vpa: "bhavana@demo", name: "Bhavana K", role: "4G Bridge Gateway", initialBalance: 3000.00, pin: "5555", avatar: `${import.meta.env.BASE_URL}assets/Bhavana.png`, roll: "503" }
];

export const virtualDevices = [
  { id: "phone-sairam", name: "Sairam's Phone", type: "Sender Device (Basement)", hasInternet: false, x: 80, y: 120, group: "A", range: 180 },
  { id: "phone-mahanth", name: "Mahanth's Phone", type: "BLE Relay Node (Corridor)", hasInternet: false, x: 230, y: 70, group: "A", range: 180 },
  { id: "phone-veeresh", name: "Veeresh's Phone", type: "BLE Relay Node (Stairs)", hasInternet: false, x: 240, y: 190, group: "A", range: 180 },
  { id: "phone-bhavana", name: "Bhavana's Phone", type: "4G Gateway Bridge (Outside)", hasInternet: true, x: 390, y: 130, group: "B", range: 180 },
  { id: "phone-prateek", name: "Prateek's Phone", type: "Receiver Device (Merchant)", hasInternet: true, x: 540, y: 120, group: "B", range: 180 }
];

export const attackScenarios = [
  {
    id: "tamper",
    title: "Ciphertext Tampering Attack",
    category: "Integrity Violation",
    badge: "Auth Tag Failure",
    badgeColor: "red",
    objective: "An untrusted intermediary device intercepts the encrypted payment packet and alters payload bits (e.g., attempting to change ₹500 to ₹50,000).",
    executionSteps: [
      "Legitimate payment instruction created: ₹500 from Alice to Bob.",
      "Encrypted using AES-256-GCM with a 128-bit authentication tag.",
      "Untrusted hop node modifies the final byte of the ciphertext wire representation.",
      "Bridge forwards tampered packet to /api/bridge/ingest.",
      "AES-GCM decryption executes tag verification in Java runtime."
    ],
    backendDefense: "AES-GCM authenticated encryption produces an AEADBadTagException immediately upon single-bit mismatch. The packet is discarded before reaching the ledger or database.",
    simulatedResponse: {
      status: "REJECTED",
      httpCode: 400,
      reason: "ciphertext_integrity_check_failed",
      exception: "javax.crypto.AEADBadTagException: Tag mismatch!",
      ledgerImpact: "₹0 debited. Alice's and Bob's balances remain completely intact."
    }
  },
  {
    id: "replay",
    title: "Replay Attack (Duplicate Settlement)",
    category: "Replay & Double Spending",
    badge: "Idempotency Catch",
    badgeColor: "amber",
    objective: "Attacker captures an intercepted valid payment packet and resubmits it multiple times to credit the receiver repeatedly.",
    executionSteps: [
      "Alice sends ₹500 to Bob; first packet reaches bridge and settles normally.",
      "Attacker replays identical raw ciphertext payload to the bridge.",
      "Backend intercepts packet at BridgeIngestionService before decryption.",
      "SHA-256 hash computed over raw ciphertext: h = SHA-256(ciphertext).",
      "Atomic check in ConcurrentHashMap idempotency cache and DB unique index."
    ],
    backendDefense: "Ciphertext SHA-256 hash matching detects identical instruction. Atomic ConcurrentHashMap.putIfAbsent() and DB unique constraint on packet_hash drop the duplicate with zero redundant debit/credit.",
    simulatedResponse: {
      status: "DUPLICATE_DROPPED",
      httpCode: 200,
      reason: "duplicate_packet_already_processed",
      hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      ledgerImpact: "Payment rejected as duplicate. Receiver balance credited exactly once."
    }
  },
  {
    id: "expired",
    title: "Expired Packet (Stale Instruction)",
    category: "Freshness Violation",
    badge: "TTL & Window Check",
    badgeColor: "orange",
    objective: "A payment packet delayed in network queues or withheld by an adversary is delivered after the authorized freshness window has elapsed.",
    executionSteps: [
      "Simulator injects a packet with signedAt timestamp older than 86,400 seconds (24 hours).",
      "Packet arrives at bridge and is ingested into backend.",
      "Backend decrypts packet and reads signedAt instant.",
      "Instant.now() compared against signedAt + maxAgeSeconds (86400s)."
    ],
    backendDefense: "BridgeIngestionService validates signedAt timestamp freshness against system clock. Packets exceeding maximum age threshold are rejected before ledger debit.",
    simulatedResponse: {
      status: "REJECTED",
      httpCode: 400,
      reason: "packet_expired_freshness_window_exceeded",
      details: "Packet signedAt timestamp is 86,430s old (configured max: 86,400s).",
      ledgerImpact: "Rejected. Stale financial commitments cannot settle indefinitely."
    }
  },
  {
    id: "invalid",
    title: "Invalid Amount & Business Rule Attack",
    category: "Logic & Settlement Validation",
    badge: "Ledger Rule Check",
    badgeColor: "purple",
    objective: "Malicious user creates a cryptographically valid encrypted packet containing a negative amount (-₹500) or amount exceeding balance/daily limit.",
    executionSteps: [
      "Malicious client encrypts a payment instruction with amount = -₹500.00.",
      "Packet passes SHA-256 idempotency check and AES-GCM decryption cleanly.",
      "SettlementService receives verified plaintext instruction.",
      "Business domain rules check: amount.signum() <= 0 or amount > dailyLimit."
    ],
    backendDefense: "Demonstrates that cryptography only guarantees confidentiality and authenticity; business validation rules are mandatory to enforce financial invariants (positive amounts, sufficient funds, daily limit ₹25,000).",
    simulatedResponse: {
      status: "REJECTED",
      httpCode: 422,
      reason: "INVALID_AMOUNT",
      validation: "Amount must be strictly positive (> 0.00).",
      ledgerImpact: "Rejected. Cryptographic validity does not bypass banking ledger constraints."
    }
  }
];

export const comparisonData = [
  {
    feature: "Offline Capability",
    standardUpi: "None (Requires continuous active 4G/5G)",
    upiLite: "On-device wallet (Limited to ₹500, requires online sync)",
    upi123Pay: "Voice/USSD (Requires cellular GSM network bars)",
    soundbox: "Online only (Needs merchant Wi-Fi or 4G SIM)",
    ourMesh: "Full Mesh Offline (Operates in basements with zero bars)"
  },
  {
    feature: "Intermediate Trust Model",
    standardUpi: "Direct TLS to Bank Server",
    upiLite: "Direct TLS to Bank Server",
    upi123Pay: "Telco GSM Voice/SMS encryption",
    soundbox: "Soundbox connects to Payment Gateway",
    ourMesh: "Zero-Trust Mesh (Intermediates cannot read or alter packets)"
  },
  {
    feature: "Cryptographic Scheme",
    standardUpi: "TLS 1.2 / TLS 1.3",
    upiLite: "TLS 1.3 + Device Keystore",
    upi123Pay: "GSM A5/1 encryption (Legacy)",
    soundbox: "MQTT over TLS",
    ourMesh: "Hybrid RSA-OAEP 2048 + AES-256-GCM + SHA-256"
  },
  {
    feature: "Double-Spending Defense",
    standardUpi: "Synchronous Bank Database Locking",
    upiLite: "Local Device Ledger + Deferred Sync",
    upi123Pay: "Synchronous Core Banking",
    soundbox: "Online Cloud Ledger",
    ourMesh: "Ciphertext SHA-256 + Atomic Idempotency + Optimistic Lock"
  },
  {
    feature: "Hardware Requirement",
    standardUpi: "Smartphone with active data pack",
    upiLite: "Smartphone with UPI Lite App",
    upi123Pay: "Feature phone with GSM SIM",
    soundbox: "Dedicated hardware speaker box",
    ourMesh: "Standard smartphone with Bluetooth/Wi-Fi Direct"
  }
];

export const rbacMatrix = [
  {
    role: "Sender Device (Offline Phone)",
    environment: "Zero connectivity (Basement, tunnel, rural)",
    cryptographicKeys: "Server Public Key (cached), User PIN",
    privileges: "Create PaymentInstruction, encrypt with RSA+AES, inject into mesh.",
    restrictions: "Cannot read server private key; cannot settle transactions independently."
  },
  {
    role: "Intermediate Mesh Nodes (Stranger Phones)",
    environment: "Ad-hoc BLE / Wi-Fi mesh",
    cryptographicKeys: "None (Zero keys required)",
    privileges: "Receive raw encrypted byte envelope, forward to neighbors, decrement TTL.",
    restrictions: "Zero visibility into VPA, amount, or PIN. Single-bit tampering detected."
  },
  {
    role: "Bridge Gateway Device",
    environment: "Mesh boundary with active 4G/5G/Wi-Fi",
    cryptographicKeys: "None (Relay only)",
    privileges: "Accumulate held mesh packets and flush to /api/bridge/ingest.",
    restrictions: "Cannot modify payloads; duplicate uploads discarded automatically."
  },
  {
    role: "Banking Settlement Engine (Core Backend)",
    environment: "Secure Data Center / Cloud Banking Core",
    cryptographicKeys: "Server RSA Private Key (PKCS#12 Keystore)",
    privileges: "Compute SHA-256, decrypt AES key via RSA-OAEP, verify GCM tag, execute ACID ledger.",
    restrictions: "Enforces strict limits (daily max ₹25,000, transaction max ₹10,000)."
  }
];

export const technicalArchitectureLayers = [
  {
    id: "layer-client",
    title: "1. Offline Client Layer",
    tech: "Android Keystore / VirtualDevice Model",
    description: "Constructs PaymentInstruction JSON, signs timestamp, generates 256-bit AES session key and 12-byte IV, encrypts payload with AES-GCM, and wraps AES key with 2048-bit RSA-OAEP public key.",
    elements: ["PaymentInstruction", "SecureRandom IV", "AES-256-GCM", "RSA-OAEP Key Wrapper"]
  },
  {
    id: "layer-mesh",
    title: "2. Ad-Hoc Gossip Mesh Network",
    tech: "MeshSimulatorService (BLE GATT / Wi-Fi Direct simulation)",
    description: "Peer-to-peer decentralized relaying without infrastructure. Packets gossip across nearby virtual devices within configurable communication range (180px/10m) with TTL decrements.",
    elements: ["One-Hop Gossip Protocol", "TTL Decrement", "Partition Tolerance", "Packet Loss & Retry Engine"]
  },
  {
    id: "layer-bridge",
    title: "3. Internet Uplink Bridge",
    tech: "BridgeIngestionService & /api/bridge/ingest",
    description: "When an intermediate phone enters an area with cellular 4G/5G connectivity, it initiates an HTTPS ingestion POST to the backend banking endpoint.",
    elements: ["4G/5G Uplink", "Batch Flush", "Multi-Bridge Parallel Ingestion"]
  },
  {
    id: "layer-idempotency",
    title: "4. Pre-Decryption Idempotency Engine",
    tech: "IdempotencyService (ConcurrentHashMap + SHA-256)",
    description: "Computes SHA-256 of the raw ciphertext. Prevents expensive asymmetric RSA decryption attacks by rejecting previously seen packet hashes atomically.",
    elements: ["SHA-256 Ciphertext Hashing", "Atomic putIfAbsent", "24-Hour TTL Cache Window"]
  },
  {
    id: "layer-crypto",
    title: "5. Cryptographic Verification Core",
    tech: "HybridCryptoService & PKCS#12 ServerKeyHolder",
    description: "Unwraps AES key with server RSA private key. Decrypts AES-256-GCM ciphertext, verifies 128-bit authentication tag, and checks timestamp freshness window.",
    elements: ["PKCS#12 Keystore (upi-server.p12)", "AEAD Tag Verification", "Timestamp Freshness (86,400s)"]
  },
  {
    id: "layer-ledger",
    title: "6. ACID Ledger & Settlement Engine",
    tech: "SettlementService (Spring @Transactional + JPA Optimistic Lock)",
    description: "Executes atomic debit on sender and credit on receiver within a transactional database boundary. Protects concurrent balance integrity via @Version optimistic locking.",
    elements: ["@Transactional Debit/Credit", "@Version Optimistic Locking", "Daily Limit (₹25,000) Validation", "Audit Ledger"]
  }
];

export const testSuiteResults = [
  {
    testId: "TC-IDEMP-01",
    name: "Multi-Bridge Race Condition (3 Bridges Simultaneous Delivery)",
    method: "singlePacketDeliveredByThreeBridgesSettlesExactlyOnce()",
    concurrency: "3 simultaneous threads via ExecutorService + CountDownLatch",
    expected: "Exactly 1 settlement, 2 duplicate drops; Alice balance debited once",
    result: "PASSED",
    duration: "42ms",
    category: "Idempotency"
  },
  {
    testId: "TC-LIMIT-01",
    name: "Daily Transaction Cap Enforcement (₹25,000)",
    method: "concurrentPaymentsShouldNotExceedDailyLimit()",
    concurrency: "10 concurrent threads attempting ₹3,000 transfers each",
    expected: "Transfers allowed up to ₹25,000; remaining requests rejected",
    result: "PASSED",
    duration: "58ms",
    category: "Financial Limits"
  },
  {
    testId: "TC-LOCK-01",
    name: "Optimistic Locking Account Balance Conflict Prevention",
    method: "accountVersionConflictCheck()",
    concurrency: "2 simultaneous debits on single Account entity",
    expected: "OptimisticLockException handled cleanly without balance corruption",
    result: "PASSED",
    duration: "18ms",
    category: "Concurrency"
  },
  {
    testId: "TC-CRYPTO-01",
    name: "AES-GCM Authenticated Decryption & Tamper Rejection",
    method: "tamperedCiphertextFailsAuthentication()",
    concurrency: "Single-thread unit test",
    expected: "AEADBadTagException thrown on 1-bit modified ciphertext",
    result: "PASSED",
    duration: "12ms",
    category: "Cryptography"
  },
  {
    testId: "TC-REPLAY-01",
    name: "Ciphertext SHA-256 Hash Pre-Decryption Deduplication",
    method: "duplicatePacketHashRejection()",
    concurrency: "Sequential replay submission",
    expected: "IdempotencyService returns false on second claim attempt",
    result: "PASSED",
    duration: "4ms",
    category: "Security"
  },
  {
    testId: "TC-FRESH-01",
    name: "Timestamp Freshness Window Expiration (Max Age Check)",
    method: "staleInstructionRejected()",
    concurrency: "Synthetic packet with signedAt = now - 90,000s",
    expected: "BridgeIngestionService rejects with FRESHNESS_WINDOW_EXCEEDED",
    result: "PASSED",
    duration: "6ms",
    category: "Validation"
  }
];

export const teamMembers = [
  {
    name: "Sairam H",
    rollNo: "651",
    role: "Project Lead & Cryptography Architect",
    image: `${import.meta.env.BASE_URL}assets/Sairam.png`,
    initials: "SH",
    linkedin: "https://www.linkedin.com/",
    department: "Computer Science and Engineering (CSE)",
    institution: "KLE Technological University, Hubballi"
  },
  {
    name: "Prateek S",
    rollNo: "506",
    role: "Backend Architect & Cryptographic Systems",
    image: `${import.meta.env.BASE_URL}assets/prateek.png`,
    initials: "PS",
    linkedin: "https://www.linkedin.com/",
    department: "Computer Science and Engineering (CSE)",
    institution: "KLE Technological University, Hubballi"
  },
  {
    name: "Mahanth H",
    rollNo: "501",
    role: "Mesh Simulator & Network Routing Engineer",
    image: `${import.meta.env.BASE_URL}assets/Mahanth.png`,
    initials: "MH",
    linkedin: "https://www.linkedin.com/",
    department: "Computer Science and Engineering (CSE)",
    institution: "KLE Technological University, Hubballi"
  },
  {
    name: "Veeresh H",
    rollNo: "502",
    role: "Security Audit & Threat Modeling Lead",
    image: `${import.meta.env.BASE_URL}assets/veeresh.png`,
    initials: "VH",
    linkedin: "https://www.linkedin.com/",
    department: "Computer Science and Engineering (CSE)",
    institution: "KLE Technological University, Hubballi"
  },
  {
    name: "Bhavana K",
    rollNo: "503",
    role: "Testing & ACID Ledger Verification Specialist",
    image: `${import.meta.env.BASE_URL}assets/Bhavana.png`,
    initials: "BK",
    linkedin: "https://www.linkedin.com/",
    department: "Computer Science and Engineering (CSE)",
    institution: "KLE Technological University, Hubballi"
  }
];

export const projectGuide = {
  name: "Prof. Vidhya S H",
  designation: "Professor, Dept. of Computer Science & Engineering",
  institution: "KLE Technological University, Hubballi",
  specialization: "Network Security, Financial Cryptography & Distributed Systems"
};
