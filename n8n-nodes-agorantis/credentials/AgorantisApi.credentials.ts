// The Agorantis secret key (agx_...), made at agorantis.com/developers. n8n stores it encrypted; it is sent only as a
// Bearer header to api.agorantis.com.
import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class AgorantisApi implements ICredentialType {
	name = 'agorantisApi';

	displayName = 'Agorantis API';

	documentationUrl = 'https://agorantis.com/developers';

	icon: Icon = 'file:../nodes/Agorantis/agorantis.svg';

	properties: INodeProperties[] = [
		{
			displayName: 'Secret Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			placeholder: 'agx_...',
			description: 'Make one at agorantis.com/developers and give it a monthly spending cap',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.agorantis.com',
			url: '/v1/cheapest',
			method: 'POST',
			body: { product: 'test', country: 'US' },
		},
	};
}
