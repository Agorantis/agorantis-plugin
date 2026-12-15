"use strict";
// The Agorantis secret key (agx_...), made at agorantis.com/developers. n8n stores it encrypted; it is sent only as a
// Bearer header to api.agorantis.com.
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgorantisApi = void 0;
class AgorantisApi {
  constructor() {
    this.name = "agorantisApi";
    this.displayName = "Agorantis API";
    this.documentationUrl = "https://agorantis.com/developers";
    this.properties = [
      { displayName: "Secret Key", name: "apiKey", type: "string", typeOptions: { password: true }, default: "", placeholder: "agx_...", description: "Make one at agorantis.com/developers and give it a monthly spending cap" },
    ];
    this.authenticate = { type: "generic", properties: { headers: { Authorization: "=Bearer {{$credentials.apiKey}}" } } };
    this.test = { request: { baseURL: "https://api.agorantis.com", url: "/v1/cheapest", method: "POST", body: { product: "test", country: "US" } } };
  }
}
exports.AgorantisApi = AgorantisApi;
