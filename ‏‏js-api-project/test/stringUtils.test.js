const { expect } = require("chai");
const { toTitleCase, isNonEmpty } = require("../src/stringUtils");

describe("stringUtils", () => {
  describe("toTitleCase", () => {
    it("converts lowercase sentence to title case", () => {
      const input = "hello world from chen";
      const result = toTitleCase(input);
      expect(result).to.equal("Hello World From Chen");
    });

    it("handles extra spaces gracefully", () => {
      const input = "   hello   world   ";
      const result = toTitleCase(input);
      expect(result).to.equal("Hello World");
    });

    it("returns empty string for invalid input", () => {
      expect(toTitleCase("")).to.equal("");
      expect(toTitleCase(null)).to.equal("");
      expect(toTitleCase(undefined)).to.equal("");
    });
  });

  describe("isNonEmpty", () => {
    it("returns true for non-empty strings", () => {
      expect(isNonEmpty("hello")).to.be.true;
      expect(isNonEmpty("  hi ")).to.be.true;
    });

    it("returns false for empty or non-string values", () => {
      expect(isNonEmpty("")).to.be.false;
      expect(isNonEmpty("   ")).to.be.false;
      expect(isNonEmpty(null)).to.be.false;
      expect(isNonEmpty(123)).to.be.false;
    });
  });
});
