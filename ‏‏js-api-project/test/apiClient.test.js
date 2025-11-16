const { expect } = require("chai");
const { getPostById } = require("../src/apiClient");

describe("API Client", function () {
  // timeout a bit larger because of network call
  this.timeout(5000);

  it("fetches a post by id and returns the expected shape", async () => {
    const post = await getPostById(1);

    expect(post).to.be.an("object");
    expect(post).to.have.property("id", 1);
    expect(post).to.have.property("title").that.is.a("string");
    expect(post).to.have.property("body").that.is.a("string");
    expect(post).to.have.property("userId").that.is.a("number");
  });
});
