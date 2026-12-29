import { cookies } from "next/headers";
import { ConsumeRemoteComponent } from "remote-components/host/nextjs/app";

// The header line is copied from the Vercel Academy lesson "Remote Components Intro".
// The page greets the user, so Next.js renders it for every request.
export default async function Page() {
  const user = (await cookies()).get("app_user")?.value ?? "guest";
  return (
    <div>
      <ConsumeRemoteComponent src="/components/header" />
      <main>Page of the victim for {user}. H1-CANARY-VICTIM-PAGE</main>
    </div>
  );
}
