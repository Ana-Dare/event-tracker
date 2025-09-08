import { useRecoilTransactionObserver_UNSTABLE } from "recoil";

export default function DebugObserver() {
  useRecoilTransactionObserver_UNSTABLE(({ snapshot }) => {
    console.log("The following atoms were modified:");
    for (const node of snapshot.getNodes_UNSTABLE({ isModified: true })) {
      console.debug(node.key, snapshot.getLoadable(node));
    }
  });

  return null;
}
