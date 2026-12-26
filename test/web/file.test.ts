"use strict";

import "adaptive-extender/web";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

describe("File.prototype.download", () => {
	const { createObjectURL, revokeObjectURL } = URL;
	const address = "blob:https://a.dev/1";

	beforeEach(() => {
		URL.createObjectURL = vi.fn(() => address);
		URL.revokeObjectURL = vi.fn();
	});

	afterEach(() => {
		vi.restoreAllMocks();
		Object.assign(URL, { createObjectURL, revokeObjectURL });
	});

	it("should offer the file under its own name", () => {
		const links: string[][] = [];
		vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement): void {
			links.push([this.href, this.download]);
			expect(URL.revokeObjectURL).not.toHaveBeenCalled();
		});
		const file = new File(["text"], "notes.txt");
		file.download();
		expect(URL.createObjectURL).toHaveBeenCalledExactlyOnceWith(file);
		expect(links).toEqual([[address, "notes.txt"]]);
	});

	it("should release the address, also when the click fails", () => {
		const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => { });
		const file = new File(["text"], "notes.txt");
		file.download();
		expect(URL.revokeObjectURL).toHaveBeenCalledExactlyOnceWith(address);
		click.mockImplementation(() => { throw new Error("blocked"); });
		expect(() => file.download()).toThrow("blocked");
		expect(URL.revokeObjectURL).toHaveBeenCalledTimes(2);
	});
});
