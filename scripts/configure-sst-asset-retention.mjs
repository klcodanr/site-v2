import { execFileSync } from "node:child_process";

const region = process.env.AWS_REGION ?? process.env.AWS_DEFAULT_REGION;
const appName = process.env.SST_APP_NAME ?? "danklco-com";
const expectedAccountId = process.env.EXPECTED_AWS_ACCOUNT_ID;

if (!region) {
  throw new Error("AWS_REGION or AWS_DEFAULT_REGION must be configured.");
}

if (!/^\d{12}$/.test(expectedAccountId ?? "")) {
  throw new Error("EXPECTED_AWS_ACCOUNT_ID must be configured with a 12-digit AWS account ID.");
}

function aws(args) {
  return execFileSync("aws", args, { encoding: "utf8" }).trim();
}

function getAssetBucket() {
  const bucketNames = JSON.parse(aws(["s3api", "list-buckets", "--query", "Buckets[].Name", "--output", "json"]));
  const candidates = bucketNames.filter((name) => name.startsWith("sst-asset-"));
  const matches = candidates.filter((bucket) => {
    const location = JSON.parse(aws(["s3api", "get-bucket-location", "--bucket", bucket, "--region", region, "--output", "json"])).LocationConstraint;
    const bucketRegion = location === null ? "us-east-1" : location === "EU" ? "eu-west-1" : location;
    return bucketRegion === region;
  });

  if (matches.length !== 1) {
    throw new Error(`Expected one SST asset bucket in ${region}; found ${matches.length}.`);
  }

  return matches[0];
}

function getExistingRules(bucket) {
  try {
    const config = JSON.parse(aws(["s3api", "get-bucket-lifecycle-configuration", "--bucket", bucket, "--region", region, "--output", "json"]));
    return config.Rules ?? [];
  } catch (error) {
    if (String(error.stderr).includes("NoSuchLifecycleConfiguration")) return [];
    throw error;
  }
}

const accountId = aws(["sts", "get-caller-identity", "--query", "Account", "--output", "text"]);
if (accountId !== expectedAccountId) {
  throw new Error(`Refusing to configure S3 lifecycle rules in unexpected account ${accountId}.`);
}

const assetBucket = getAssetBucket();
const managedRule = {
  ID: `${appName}-sourcemaps-90d`,
  Filter: {
    Prefix: `sourcemap/arn:aws:logs:${region}:${accountId}:log-group:/aws/lambda/${appName}-`,
  },
  Status: "Enabled",
  Expiration: { Days: 90 },
};

const existingRules = getExistingRules(assetBucket).filter((rule) => rule.ID !== managedRule.ID);
aws(["s3api", "put-bucket-lifecycle-configuration", "--bucket", assetBucket, "--region", region, "--lifecycle-configuration", JSON.stringify({ Rules: [...existingRules, managedRule] })]);
console.log(`Configured 90-day ${appName} sourcemap retention for ${assetBucket}.`);
