import {
    ICredentialType,
    INodeProperties,
    IAuthenticateGeneric,
} from 'n8n-workflow';

export class SmartSearchApi implements ICredentialType {
    name = 'smartSearchApi';
    displayName = 'SmartSearch API';
    documentationUrl = '';
    properties: INodeProperties[] = [
        {
            displayName: 'Server Key',
            name: 'serverKey',
            type: 'string',
            default: '',
            placeholder: 'endpoint-apikey',
            description: 'The API key format is endpoint-apikey',
            required: true,
        },
    ];
    
    authenticate: IAuthenticateGeneric = {
        type: 'generic',
        properties: {
            headers: {
                'Authorization': '=Bearer {{$credentials.serverKey.split("-")[1]}}',
                'pragma': 'no-cache',
            },
        },
    };
}