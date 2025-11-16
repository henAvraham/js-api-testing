/**
 * Utility functions for working with strings.
 */

/**
 * Convert a string to title case.
 * "hello world" -> "Hello World"
 */
function toTitleCase(str) {
  if (!str || typeof str !== "string") return "";
  return str
    .split(" ")
    .filter((word) => word.length > 0)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
}

/**
 * Check if a string is a valid non-empty input.
 */
function isNonEmpty(str) {
  return typeof str === "string" && str.trim().length > 0;
}

module.exports = {
  toTitleCase,
  isNonEmpty,
};
