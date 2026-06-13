import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { generalDescription } from './resources/general';

export class AdyenBinlookupservice implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Adyen Binlookupservice',
                name: 'N8nDevAdyenBinlookupservice',
                icon: { light: 'file:./adyen-binlookupservice.svg', dark: 'file:./adyen-binlookupservice.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'BIN Lookup API retrieves cost estimates and 3D Secure versions for a given BIN.',
                defaults: { name: 'Adyen Binlookupservice' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAdyenBinlookupserviceApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "General",
					"value": "General",
					"description": ""
				}
			],
			"default": ""
		},
		...generalDescription
                ],
        };
}
