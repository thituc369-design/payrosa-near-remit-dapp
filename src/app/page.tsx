import { Connect } from "./components/Connect";
import { Action } from "./components/Action";
export default function Home() {
  return (<><Connect /><div className="grid md:grid-cols-2 gap-4"><Action action="increment" /><Action action="get_num" /></div></>);
}