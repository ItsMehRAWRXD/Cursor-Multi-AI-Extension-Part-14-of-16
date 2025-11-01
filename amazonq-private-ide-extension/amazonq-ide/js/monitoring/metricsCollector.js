class MetricsCollector {
    constructor() {
        this.metrics = {
            activeUsers: 0,
            apiRequests: 0,
            errorRate: 0,
            responseTime: [],
            memoryUsage: 0,
            cpuUsage: 0
        };
        this.startCollection();
    }

    trackRequest(duration) {
        this.metrics.apiRequests++;
        this.metrics.responseTime.push(duration);
        if (this.metrics.responseTime.length > 1000) {
            this.metrics.responseTime.shift();
        }
    }

    trackError() {
        this.metrics.errorRate++;
    }

    trackUser(action) {
        if (action === 'connect') this.metrics.activeUsers++;
        if (action === 'disconnect') this.metrics.activeUsers--;
    }

    getMetrics() {
        const avgResponseTime = this.metrics.responseTime.length > 0
            ? this.metrics.responseTime.reduce((a, b) => a + b, 0) / this.metrics.responseTime.length
            : 0;

        return {
            activeUsers: this.metrics.activeUsers,
            apiRequests: this.metrics.apiRequests,
            errorRate: this.metrics.errorRate,
            avgResponseTime: Math.round(avgResponseTime),
            memoryUsage: process.memoryUsage().heapUsed / 1024 / 1024,
            cpuUsage: process.cpuUsage().user / 1000000
        };
    }

    startCollection() {
        setInterval(() => {
            this.metrics.memoryUsage = process.memoryUsage().heapUsed;
            this.metrics.cpuUsage = process.cpuUsage().user;
        }, 5000);
    }

    reset() {
        this.metrics.apiRequests = 0;
        this.metrics.errorRate = 0;
        this.metrics.responseTime = [];
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = MetricsCollector;
}
