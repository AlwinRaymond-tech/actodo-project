import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";
import { useLocation } from "react-router-dom"

function Landing() {
    const data = useLocation();
    const username = data.state?.user || "User";

  return (
    <div className ="bg-black p-10">
      <div className="bg-[#efefef] p-10 border rounded-md">
        {/* Header */}
        <Header name={username} />

        {/* Card */}
        <div className="flex justify-between gap-7 my-5 flex-wrap">

          <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Card bgcolor={"#FD6663"} title={"December"} subtitle={"06:05:2025"} />
          <Card bgcolor={"#FCA201"} title={"Build using"} subtitle={"React"} />
          <div>

          </div>
        </div>

        {/* TodoContainer */}
        <TodoContainer />

      </div>
    </div>
  );
}


export default Landing;
