class RBACManager {
    constructor() {
        this.roles = {
            admin: ['read', 'write', 'delete', 'manage_users', 'manage_settings'],
            developer: ['read', 'write', 'execute', 'debug'],
            viewer: ['read']
        };
        this.userRole = null;
    }

    setUserRole(role) {
        if (this.roles[role]) {
            this.userRole = role;
            return true;
        }
        return false;
    }

    hasPermission(permission) {
        if (!this.userRole) return false;
        return this.roles[this.userRole].includes(permission);
    }

    canAccess(resource, action) {
        const permissionMap = {
            files: { read: 'read', write: 'write', delete: 'delete' },
            settings: { read: 'read', write: 'manage_settings' },
            users: { read: 'read', write: 'manage_users', delete: 'manage_users' }
        };
        
        const required = permissionMap[resource]?.[action];
        return required ? this.hasPermission(required) : false;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = RBACManager;
}
