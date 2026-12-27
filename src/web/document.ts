"use strict";

import "../core/index.js";

//#region Document
declare global {
	export interface Document {
		/**
		 * Creates an SVG element with the specified tag name.
		 * @param name The tag name of the element to create.
		 */
		createElementSVG<K extends keyof SVGElementTagNameMap>(name: K): SVGElementTagNameMap[K];
	}
}

Document.prototype.createElementSVG = function <K extends keyof SVGElementTagNameMap>(name: K): SVGElementTagNameMap[K] {
	return this.createElementNS("http://www.w3.org/2000/svg", name);
};
//#endregion
