import { INodeType, INodeTypeDescription, NodeConnectionType } from 'n8n-workflow';

export class SmartSearch implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'SmartSearch',
        name: 'SmartSearch',
        icon: 'file:SmartSearch.svg',
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"]}}',
        description: 'Performs web searches using SmartSearch API',
        defaults: {
            name: 'SmartSearch',
        },
        inputs: [NodeConnectionType.Main],
        outputs: [NodeConnectionType.Main],
        credentials: [
            {
                name: 'SmartSearchApi',
                required: true,
            },
        ],
        requestDefaults: {
            baseURL: '={{`https://searchapi.xiaosuai.com/search/${$credentials.serverKey.split("-")[0]}`}}',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        },
        properties: [
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                options: [
                    {
                        name: 'Smart Search',
                        value: 'SmartSearch',
                        description: 'Perform a web search using SmartSearch',
                        action: 'Perform a web search using SmartSearch',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/smart',
                            },
                        },
                    },
                ],
                default: 'SmartSearch',
            },
            {
                displayName: 'Query',
                name: 'query',
                type: 'string',
                default: '',
                required: true,
                description: 'The search query',
                routing: {
                    request: {
                        qs: {
                            q: '={{$value}}',
                        },
                    },
                },
            },
            {
                displayName: 'Additional Fields',
                name: 'additionalFields',
                type: 'collection',
                placeholder: 'Add Field',
                default: {},
                options: [
                    {
                        displayName: 'Count',
                        name: 'count',
                        type: 'number',
                        default: 10,
                        description: 'Number of results to return',
                        routing: {
                            request: {
                                qs: {
                                    count: '={{$value}}',
                                },
                            },
                        },
                    },
                    {
                        displayName: 'Offset',
                        name: 'offset',
                        type: 'number',
                        default: 0,
                        description: 'Offset for pagination',
                        routing: {
                            request: {
                                qs: {
                                    offset: '={{$value}}',
                                },
                            },
                        },
                    },
                    {
                        displayName: 'Language',
                        name: 'setLang',
                        type: 'string',
                        default: 'en',
                        description: 'Language for the search',
                        routing: {
                            request: {
                                qs: {
                                    mkt: '={{$value}}',
                                },
                            },
                        },
                    },
                    {
                        displayName: 'Safe Search',
                        name: 'safeSearch',
                        type: 'options',
                        options: [
                            {
                                name: 'Strict',
                                value: 'Strict',
                            },
                            {
                                name: 'Moderate',
                                value: 'Moderate',
                            },
                            {
                                name: 'Off',
                                value: 'Off',
                            },
                        ],
                        default: 'Strict',
                        description: 'Safe search level',
                        routing: {
                            request: {
                                qs: {
                                    safeSearch: '={{$value}}',
                                },
                            },
                        },
                    },
                ],
            },
        ],
    };
}