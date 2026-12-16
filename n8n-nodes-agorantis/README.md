# n8n-nodes-agorantis

Agorantis in n8n: a product's cheapest in-stock prices across a country's stores, or its price at one store. Every price comes with its proof link and check time. Stores are ordered by price and check time only, never for money.

Install: Settings, Community nodes, Install, `n8n-nodes-agorantis`. Add an Agorantis API credential with a secret key from agorantis.com/developers, and give that key a monthly spending cap. Read-only: the node never buys or changes anything. A call that finds no price costs nothing. Prices: agorantis.com/pricing. MIT license.
