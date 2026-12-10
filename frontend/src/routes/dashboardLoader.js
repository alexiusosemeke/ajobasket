import { redirect } from "react-router-dom";
import { authService } from "../services/authService.js";

export async function requireCustomerSession({ request }) {
  const user = await authService.getCurrentUser();
  if (!user) {
    const requestedPath = new URL(request.url).pathname;
    throw redirect(`/auth/login?returnTo=${encodeURIComponent(requestedPath)}`);
  }
  return { user };
}
