import { Suspense } from "react";
import Footer from "./components/Footer/Footer";
import IssuesManagement from "./components/IssuesManagement/IssuesManagement";
import Navbar from "./components/Navbar/Navbar";

const fetchIssues = async () => {
  const result = await fetch("/public/data.json");
  return result.json();
};

function App() {

  const fetchPromise = fetchIssues();

  return (
    <>
      <Navbar></Navbar>

      <Suspense fallback={"loading..."}>
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>
      
      <Footer></Footer>
    </>
  );
}

export default App;
