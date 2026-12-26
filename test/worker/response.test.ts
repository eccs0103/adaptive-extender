"use strict";

import "adaptive-extender/worker";
import { describe, it, expect } from "vitest";

describe("Response.prototype.ensure (worker)", () => {
	it("should return the same response for every successful status", async () => {
		for (const status of [200, 204, 299]) {
			const response = new Response(null, { status });
			expect(response.ensure()).toBe(response);
		}
		expect(await new Response("{\"a\":1}").ensure().json()).toEqual({ a: 1 });
	});

	it("should throw for every other status", () => {
		for (const status of [300, 304, 404, 503]) {
			const response = new Response(null, { status });
			expect(() => response.ensure()).toThrow(`${status} from unknown address`);
		}
	});

	it("should name the address without its query", () => {
		const response = new Response(null, { status: 403 });
		Object.defineProperty(response, "url", { value: "https://a.dev/search?key=secret" });
		expect(() => response.ensure()).toThrow(/^403 from https:\/\/a\.dev\/search$/);
	});
});
