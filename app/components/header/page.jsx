import { ExposeRemoteComponent } from "remote-components/remote/nextjs/app";

export default function Page() {
  return (
    <ExposeRemoteComponent>
      <h2>H1-OWN-HEADER</h2>
    </ExposeRemoteComponent>
  );
}
