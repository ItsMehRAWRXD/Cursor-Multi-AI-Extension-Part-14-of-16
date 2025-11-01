const EventBus = require('./EventBus');
const BedrockClient = require('../infrastructure/BedrockClient');
const CacheManager = require('../infrastructure/CacheManager');
const AmazonQService = require('../services/AmazonQService');
const ConversationManager = require('../services/ConversationManager');

class DependencyContainer {
    constructor(config) {
        this.config = config;
        this.services = new Map();
        this.initialize();
    }

    initialize() {
        const eventBus = EventBus.getInstance();
        const logger = console;

        this.register('eventBus', eventBus);
        this.register('logger', logger);
        this.register('config', this.config);

        this.register('cacheManager', new CacheManager());
        
        this.register('bedrockClient', new BedrockClient({
            logger,
            config: this.config,
            eventEmitter: eventBus
        }));

        this.register('conversationManager', new ConversationManager({
            logger,
            config: this.config,
            eventEmitter: eventBus
        }));

        this.register('amazonQService', new AmazonQService({
            logger,
            config: this.config,
            eventEmitter: eventBus,
            bedrockClient: this.get('bedrockClient'),
            conversationManager: this.get('conversationManager'),
            cacheManager: this.get('cacheManager')
        }));
    }

    register(name, service) {
        this.services.set(name, service);
    }

    get(name) {
        return this.services.get(name);
    }
}

module.exports = DependencyContainer;
