// Agorantis node (declarative): two read-only operations against api.agorantis.com. Every price comes with its proof
// link and check time; stores are ordered by price and check time only, never for money.
import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class Agorantis implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Agorantis',
		name: 'agorantis',
		icon: 'file:agorantis.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Product prices and stock at stores, each with its proof and check time',
		defaults: { name: 'Agorantis' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [{ name: 'agorantisApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.agorantis.com',
			headers: { 'Content-Type': 'application/json' },
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				default: 'cheapest',
				options: [
					{
						name: 'Cheapest in a Country',
						value: 'cheapest',
						action: 'Find the cheapest prices in a country',
						routing: { request: { method: 'POST', url: '/v1/cheapest' } },
					},
					{
						name: 'Price at a Store',
						value: 'priceAt',
						action: 'Get the price at one store',
						routing: { request: { method: 'POST', url: '/v1/price-at' } },
					},
				],
			},
			{
				displayName: 'Product',
				name: 'product',
				type: 'string',
				required: true,
				default: '',
				description: 'Name, brand and size, or a barcode',
				routing: { send: { type: 'body', property: 'product' } },
			},
			{
				displayName: 'Country',
				name: 'country',
				type: 'string',
				required: true,
				default: 'US',
				description: 'Two-letter country code',
				displayOptions: { show: { operation: ['cheapest'] } },
				routing: { send: { type: 'body', property: 'country' } },
			},
			{
				displayName: 'Store',
				name: 'shop',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'store.example',
				description: "The store's domain",
				displayOptions: { show: { operation: ['priceAt'] } },
				routing: { send: { type: 'body', property: 'shop' } },
			},
		],
	};
}
