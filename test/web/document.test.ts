"use strict";

import "adaptive-extender/web";
import { describe, it, expect } from "vitest";

describe("Document extensions", () => {
	describe("createElementSVG", () => {
		it("should create an element of the SVG type", () => {
			const circle = document.createElementSVG("circle");
			expect(circle).toBeInstanceOf(SVGElement);
			expect(circle.namespaceURI).toBe("http://www.w3.org/2000/svg");
			expect(circle.tagName).toBe("circle");
		});
	});
});
