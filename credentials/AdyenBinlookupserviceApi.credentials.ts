import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AdyenBinlookupserviceApi implements ICredentialType {
        name = 'N8nDevAdyenBinlookupserviceApi';

        displayName = 'Adyen Binlookupservice API';

        icon: Icon = { light: 'file:../nodes/AdyenBinlookupservice/adyen-binlookupservice.svg', dark: 'file:../nodes/AdyenBinlookupservice/adyen-binlookupservice.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://pal-test.adyen.com/pal/servlet/BinLookup/v54',
                        required: true,
                        placeholder: 'https://pal-test.adyen.com/pal/servlet/BinLookup/v54',
                        description: 'The base URL of your Adyen Binlookupservice API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-API-Key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
