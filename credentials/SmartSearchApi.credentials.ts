import {
    ICredentialType,
    INodeProperties,
    IAuthenticateGeneric,
    ICredentialTestRequest
} from 'n8n-workflow';

export class SmartSearchApi implements ICredentialType {
    name = 'smartSearchApi';
    displayName = 'SmartSearch API';
    documentationUrl = 'https://www.cloudsway.ai';
    properties: INodeProperties[] = [
        {
            displayName: 'Endpoint',
            name: 'endpoint',
            type: 'string',
            default: '',
            placeholder: 'e.g., your-endpoint-name',
            description: 'The endpoint name for your SmartSearch API',
            required: true,
        },
        {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
            default: '',
            typeOptions: {
                password: true,
            },
            description: 'Your SmartSearch API key',
            required: true,
        },
    ];
    
    authenticate: IAuthenticateGeneric = {
        type: 'generic',
        properties: {
            headers: {
                'Authorization': '=Bearer {{$credentials.apiKey}}',
            },
        },
    };

    test: ICredentialTestRequest = {
        request: {
            baseURL: '={{`https://searchapi.xiaosuai.com/search/${$credentials.endpoint}`}}',
            url: '/smart',
            method: 'GET',
            headers: {
                'Authorization': '=Bearer {{$credentials.apiKey}}',
            },
            qs: {
                q: 'test query',
                count: 1
            },
        },
    };
}