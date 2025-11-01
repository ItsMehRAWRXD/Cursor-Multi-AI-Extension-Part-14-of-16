class TeamManager {
    constructor() {
        this.teams = new Map();
        this.activeUsers = new Map();
    }

    createTeam(name, ownerId) {
        const teamId = Date.now().toString();
        const team = {
            id: teamId,
            name,
            ownerId,
            members: [{ userId: ownerId, role: 'owner', joinedAt: new Date().toISOString() }],
            projects: [],
            createdAt: new Date().toISOString()
        };
        this.teams.set(teamId, team);
        return team;
    }

    addMember(teamId, userId, role = 'member') {
        const team = this.teams.get(teamId);
        if (team) {
            team.members.push({ userId, role, joinedAt: new Date().toISOString() });
        }
    }

    getTeam(teamId) {
        return this.teams.get(teamId);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = TeamManager;
}
