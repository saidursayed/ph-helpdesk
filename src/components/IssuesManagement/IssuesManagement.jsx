import React, { use, useState } from "react";
import Container from "../Container/Container";
import TogglesBtn from "../TogglesBtns/TogglesBtn";
import CountBox from "../CountBox/CountBox";
import Card from "../Card/Card";

const IssuesManagement = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);

  const filteredData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);

  return (
    <div>
      {/* Box */}
      <CountBox data={data} setToggleStatus={setToggleStatus}></CountBox>

      {/* Toggle Buttons */}
      <TogglesBtn
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      ></TogglesBtn>

      <Container>
        {filteredData.length == 0 ? (
          <h2 className="font-bold text-xl text-center mb-9 text-purple-500 shadow-2xs">No Data</h2>
        ) : (
          <div className="grid grid-cols-3 gap-3 mb-12">
            {filteredData.map((issue, ind) => {
              return (
                <Card
                  key={ind}
                  issue={issue}
                  data={data}
                  setData={setData}
                ></Card>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
};

export default IssuesManagement;
