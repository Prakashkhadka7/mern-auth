import { createRemoteJWKSet, errors, jwtVerify } from "jose";
import { errorHandler } from "./error.js";

// Must match projectId in client/src/firebase.js. It's a public identifier.
const PROJECT_ID = "mern-auth-fe332";

const googleKeys = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);

// Returns the claims of a genuine Firebase ID token issued to this project for
// a Google account with a verified email. Throws otherwise.
export const verifyGoogleToken = async (idToken) => {
  const rejected = errorHandler(401, "Google couldn't confirm this sign-in. Please try again.");
  if (typeof idToken !== "string") throw rejected;

  let claims;
  try {
    const { payload } = await jwtVerify(idToken, googleKeys, {
      algorithms: ["RS256"],
      issuer: `https://securetoken.google.com/${PROJECT_ID}`,
      audience: PROJECT_ID,
      requiredClaims: ["sub", "exp", "iat"],
    });
    claims = payload;
  } catch (error) {
    // Failing to download Google's keys is our problem, not a bad token.
    if (error instanceof errors.JOSEError && !(error instanceof errors.JWKSTimeout)) throw rejected;
    throw errorHandler(503, "Google sign-in isn't available right now. Please try again shortly.");
  }

  const viaGoogle = claims.firebase?.sign_in_provider === "google.com";
  if (!viaGoogle || !claims.email || claims.email_verified !== true) throw rejected;
  return claims;
};
