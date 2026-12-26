"use strict";

import "../core/index.js";

//#region Response
declare module "undici-types" {
	export interface Response {
		/**
		 * Returns the response itself when its status is successful (200 to 299).
		 * @throws {Error} If the status is not successful; the message names the status and the address without its query, which may hold a key.
		 */
		ensure(): Response;
	}
}

Response.prototype.ensure = function (): Response {
	if (this.ok) return this;
	const [address] = this.url.split("?");
	throw new Error(`${this.status} from ${address.insteadEmpty("unknown address")}`);
};
//#endregion
