import type { INodeProperties } from 'n8n-workflow';

export const generalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					]
				}
			},
			"options": [
				{
					"name": "Post Get 3 Ds Availability",
					"value": "Post Get 3 Ds Availability",
					"action": "Check if 3D Secure is available",
					"description": "Verifies whether 3D Secure is available for the specified BIN or card brand. For 3D Secure 2, this endpoint also returns device fingerprinting keys.\n\nFor more information, refer to [3D Secure 2](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get3dsAvailability"
						}
					}
				},
				{
					"name": "Post Get Cost Estimate",
					"value": "Post Get Cost Estimate",
					"action": "Get a fees cost estimate",
					"description": ">This API is available only for merchants operating in Australia, the EU, and the UK.\n\nUse the Adyen Cost Estimation API to pre-calculate interchange and scheme fee costs. Knowing these costs prior actual payment authorisation gives you an opportunity to charge those costs to the cardholder, if necessary.\n\nTo retrieve this information, make the call to the `/getCostEstimate` endpoint. The response to this call contains the amount of the interchange and scheme fees charged by the network for this transaction, and also which surcharging policy is possible (based on current regulations).\n\n> Since not all information is known in advance (for example, if the cardholder will successfully authenticate via 3D Secure or if you also plan to provide additional Level 2/3 data), the returned amounts are based on a set of assumption criteria you define in the `assumptions` parameter.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/getCostEstimate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /get3dsAvailability",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "Additional Data",
			"name": "additionalData",
			"type": "json",
			"default": "{}",
			"description": "This field contains additional data, which may be required for a particular request.\n\nThe `additionalData` object consists of entries, each of which includes the key and value.",
			"routing": {
				"send": {
					"property": "additionalData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "Brands",
			"name": "brands",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of brands.",
			"routing": {
				"send": {
					"property": "brands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "Card Number",
			"name": "cardNumber",
			"type": "string",
			"default": "",
			"description": "Card number or BIN.",
			"routing": {
				"send": {
					"property": "cardNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merchant Account",
			"name": "merchantAccount",
			"type": "string",
			"default": "",
			"description": "The merchant account identifier.",
			"routing": {
				"send": {
					"property": "merchantAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "Recurring Detail Reference",
			"name": "recurringDetailReference",
			"type": "string",
			"default": "",
			"description": "A recurring detail reference corresponding to a card.",
			"routing": {
				"send": {
					"property": "recurringDetailReference",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "Shopper Reference",
			"name": "shopperReference",
			"type": "string",
			"default": "",
			"description": "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
			"routing": {
				"send": {
					"property": "shopperReference",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for BasicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (header: X-API-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get 3 Ds Availability"
					]
				}
			}
		},
		{
			"displayName": "POST /getCostEstimate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Amount",
			"name": "amount",
			"type": "json",
			"default": "{}",
			"description": "The transaction amount used as a base for the cost estimation.",
			"routing": {
				"send": {
					"property": "amount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Assumptions",
			"name": "assumptions",
			"type": "json",
			"default": "{}",
			"description": "Assumptions made for the expected characteristics of the transaction, for which the charges are being estimated.",
			"routing": {
				"send": {
					"property": "assumptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Card Number",
			"name": "cardNumber",
			"type": "string",
			"default": "",
			"description": "The card number (4-19 characters) for PCI compliant use cases. Do not use any separators.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.",
			"routing": {
				"send": {
					"property": "cardNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Encrypted Card Number",
			"name": "encryptedCardNumber",
			"type": "string",
			"default": "",
			"description": "Encrypted data that stores card information for non PCI-compliant use cases. The encrypted data must be created with the Checkout Card Component or Secured Fields Component, and must contain the `encryptedCardNumber` field.\n\n> Either the `cardNumber` or `encryptedCardNumber` field must be provided in a payment request.",
			"routing": {
				"send": {
					"property": "encryptedCardNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merchant Account",
			"name": "merchantAccount",
			"type": "string",
			"default": "",
			"description": "The merchant account identifier you want to process the (transaction) request with.",
			"routing": {
				"send": {
					"property": "merchantAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Merchant Details",
			"name": "merchantDetails",
			"type": "json",
			"default": "{}",
			"description": "Additional data for merchants who don't use Adyen as the payment authorisation gateway.",
			"routing": {
				"send": {
					"property": "merchantDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Recurring",
			"name": "recurring",
			"type": "json",
			"default": "{}",
			"description": "The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/online-payments/tokenization).",
			"routing": {
				"send": {
					"property": "recurring",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Selected Recurring Detail Reference",
			"name": "selectedRecurringDetailReference",
			"type": "string",
			"default": "",
			"description": "The `recurringDetailReference` you want to use for this cost estimate. The value `LATEST` can be used to select the most recently stored recurring detail.",
			"routing": {
				"send": {
					"property": "selectedRecurringDetailReference",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Shopper Interaction",
			"name": "shopperInteraction",
			"type": "options",
			"default": "Ecommerce",
			"description": "Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the card holder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.",
			"options": [
				{
					"name": "Ecommerce",
					"value": "Ecommerce"
				},
				{
					"name": "Cont Auth",
					"value": "ContAuth"
				},
				{
					"name": "Moto",
					"value": "Moto"
				},
				{
					"name": "POS",
					"value": "POS"
				}
			],
			"routing": {
				"send": {
					"property": "shopperInteraction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Shopper Reference",
			"name": "shopperReference",
			"type": "string",
			"default": "",
			"description": "Required for recurring payments. \nYour reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters.\n> Your reference must not include personally identifiable information (PII), for example name or email address.",
			"routing": {
				"send": {
					"property": "shopperReference",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for BasicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (header: X-API-Key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"General"
					],
					"operation": [
						"Post Get Cost Estimate"
					]
				}
			}
		},
];
