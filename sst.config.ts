/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "danklco-com",
      home: "aws",
      state: {
        retention: 30,
      },
      removal: input?.stage === "prod" ? "retain" : "remove",
      providers: {
        aws: {
          region: "us-east-2",
        },
      },
    };
  },

  async run() {
    const { api } = await import("./infra/api");
    const { site } = await import("./infra/frontend");
    return {
      site: site.url,
      api: api.url,
    };
  },
});
