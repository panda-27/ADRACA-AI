// Mock data for Client Portal

export const userProfile = {
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    company: "TechCorp Industries",
    role: "Platform Administrator",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    joinedDate: "2023-06-15",
    plan: "Enterprise",
};

export const dashboardMetrics = {
    activeProjects: 12,
    apiCalls: 2847293,
    costSavings: 125000,
    uptime: 99.97,
};

export const recentActivity = [
    { id: 1, type: "deploy", message: "Production deployment successful", project: "ERP Integration", time: "2 minutes ago", icon: "Rocket" },
    { id: 2, type: "api", message: "API rate limit increased", details: "10K → 50K req/min", time: "1 hour ago", icon: "Zap" },
    { id: 3, type: "alert", message: "High API usage detected", project: "Mobile App API", time: "3 hours ago", icon: "AlertCircle" },
    { id: 4, type: "success", message: "Backup completed successfully", details: "Database snapshot", time: "5 hours ago", icon: "Database" },
    { id: 5, type: "deploy", message: "Staging environment updated", project: "Customer Portal", time: "8 hours ago", icon: "Rocket" },
    { id: 6, type: "team", message: "New team member added", details: "John Doe joined", time: "1 day ago", icon: "UserPlus" },
];

export const projects = [
    {
        id: 1,
        name: "ERP Integration",
        status: "live",
        deployedDate: "2024-01-15",
        apiCalls: 450000,
        uptime: 99.99,
        description: "Main ERP system integration with real-time sync",
        endpoints: 12,
        lastDeploy: "2 days ago"
    },
    {
        id: 2,
        name: "Mobile App API",
        status: "live",
        deployedDate: "2024-02-01",
        apiCalls: 1200000,
        uptime: 99.95,
        description: "Backend API for iOS and Android applications",
        endpoints: 24,
        lastDeploy: "5 days ago"
    },
    {
        id: 3,
        name: "Customer Portal",
        status: "testing",
        deployedDate: "2024-03-10",
        apiCalls: 85000,
        uptime: 99.80,
        description: "Self-service customer dashboard",
        endpoints: 8,
        lastDeploy: "1 hour ago"
    },
    {
        id: 4,
        name: "Analytics Engine",
        status: "live",
        deployedDate: "2023-12-20",
        apiCalls: 680000,
        uptime: 99.98,
        description: "Real-time data processing and analytics",
        endpoints: 18,
        lastDeploy: "1 week ago"
    },
    {
        id: 5,
        name: "Payment Gateway",
        status: "live",
        deployedDate: "2024-01-25",
        apiCalls: 320000,
        uptime: 99.99,
        description: "Secure payment processing integration",
        endpoints: 6,
        lastDeploy: "3 days ago"
    },
    {
        id: 6,
        name: "Inventory Sync",
        status: "offline",
        deployedDate: "2024-02-15",
        apiCalls: 0,
        uptime: 0,
        description: "Warehouse inventory synchronization - under maintenance",
        endpoints: 10,
        lastDeploy: "2 weeks ago"
    },
];

export const apiKeys = [
    { id: 1, name: "Production API", key: "sk_live_4xK9mN2pQ7rT5vW8yZ", created: "2024-01-10", lastUsed: "2 minutes ago", calls: 1500000 },
    { id: 2, name: "Staging API", key: "sk_test_8aB3cD5eF7gH9jK2lM", created: "2024-02-05", lastUsed: "1 hour ago", calls: 450000 },
    { id: 3, name: "Development API", key: "sk_dev_6nP4qR8sT1uV3wX5yZ", created: "2024-03-01", lastUsed: "1 day ago", calls: 85000 },
];

export const apiUsageData = [
    { date: "Mon", calls: 380000, responseTime: 145 },
    { date: "Tue", calls: 420000, responseTime: 152 },
    { date: "Wed", calls: 390000, responseTime: 148 },
    { date: "Thu", calls: 450000, responseTime: 155 },
    { date: "Fri", calls: 480000, responseTime: 162 },
    { date: "Sat", calls: 320000, responseTime: 138 },
    { date: "Sun", calls: 280000, responseTime: 132 },
];

export const rateLimits = {
    current: 42500,
    limit: 50000,
    resetIn: "14 minutes",
};

export const resourceLinks = [
    { id: 1, title: "Getting Started", description: "Quick start guide for new users", icon: "BookOpen", category: "Guides", url: "#" },
    { id: 2, title: "API Reference", description: "Complete API documentation", icon: "Code2", category: "Documentation", url: "#" },
    { id: 3, title: "Integration Guides", description: "Step-by-step integration tutorials", icon: "Puzzle", category: "Guides", url: "#" },
    { id: 4, title: "Best Practices", description: "Tips for optimal performance", icon: "Lightbulb", category: "Guides", url: "#" },
    { id: 5, title: "SDK Downloads", description: "Client libraries for all platforms", icon: "Download", category: "Downloads", url: "#" },
    { id: 6, title: "Security Guide", description: "Security best practices", icon: "Shield", category: "Documentation", url: "#" },
];

export const videoTutorials = [
    { id: 1, title: "Platform Overview", duration: "5:30", thumbnail: "video1", views: 1250 },
    { id: 2, title: "API Integration Tutorial", duration: "12:45", thumbnail: "video2", views: 890 },
    { id: 3, title: "Deployment Best Practices", duration: "8:20", thumbnail: "video3", views: 645 },
];

export const currentPlan = {
    name: "Enterprise",
    price: 499,
    billingCycle: "monthly",
    features: [
        "Unlimited API calls",
        "24/7 Priority support",
        "Advanced analytics",
        "Custom integrations",
        "Dedicated account manager",
    ],
};

export const usageMeters = [
    { name: "API Calls", current: 2847293, limit: 5000000, unit: "calls" },
    { name: "Storage", current: 45.8, limit: 100, unit: "GB" },
    { name: "Projects", current: 12, limit: 50, unit: "projects" },
    { name: "Team Members", current: 8, limit: 25, unit: "users" },
];

export const invoices = [
    { id: "INV-2024-03", date: "2024-03-01", amount: 499, status: "paid", downloadUrl: "#" },
    { id: "INV-2024-02", date: "2024-02-01", amount: 499, status: "paid", downloadUrl: "#" },
    { id: "INV-2024-01", date: "2024-01-01", amount: 499, status: "paid", downloadUrl: "#" },
    { id: "INV-2023-12", date: "2023-12-01", amount: 299, status: "paid", downloadUrl: "#" },
];

export const teamMembers = [
    { id: 1, name: "Sarah Chen", email: "sarah.chen@example.com", role: "Admin", status: "active", joinedDate: "2023-06-15" },
    { id: 2, name: "John Doe", email: "john.doe@example.com", role: "Developer", status: "active", joinedDate: "2023-08-20" },
    { id: 3, name: "Emily Rodriguez", email: "emily.r@example.com", role: "Developer", status: "active", joinedDate: "2023-09-10" },
    { id: 4, name: "Michael Kim", email: "m.kim@example.com", role: "Analyst", status: "active", joinedDate: "2023-11-05" },
    { id: 5, name: "Lisa Wang", email: "lisa.w@example.com", role: "Developer", status: "invited", joinedDate: "2024-03-15" },
];

export const notificationSettings = {
    emailNotifications: true,
    deploymentAlerts: true,
    usageAlerts: true,
    securityAlerts: true,
    weeklyReports: false,
    marketingEmails: false,
};
