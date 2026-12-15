// Where each CodeXa site lives. Override with NEXT_PUBLIC_MAIN_URL / NEXT_PUBLIC_AUTH_URL / NEXT_PUBLIC_DASH_URL.
const dev = process.env.NODE_ENV !== "production";
const clean = (u) => u.replace(/\/+$/, "");

module.exports = {
  MAIN_URL: clean(process.env.NEXT_PUBLIC_MAIN_URL || (dev ? "http://localhost:3001" : "https://codxa-agency.online")),
  AUTH_URL: clean(process.env.NEXT_PUBLIC_AUTH_URL || (dev ? "http://localhost:3002" : "https://auth.codxa-agency.online")),
  DASH_URL: clean(process.env.NEXT_PUBLIC_DASH_URL || (dev ? "http://localhost:3003" : "https://dash.codxa-agency.online")),
};
