import React from "react";
import { Progress } from "antd";

const Analytic = ({ all }) => {
  const category = [
    "salary",
    "tip",
    "project",
    "food",
    "movie",
    "bills",
    "medical",
    "fee",
    "tax",
  ];
  const total = all.length;
  const totalincome = all.filter((e) => e.type === "income");
  const totalexpense = all.filter((e) => e.type === "expense");
  const avg = (totalincome.length / total) * 100;
  const avgexpense = (totalexpense.length / total) * 100;

  const totalturnover = all.reduce((acc, e) => acc + e.amount, 0);
  const totalincometover = totalincome.reduce((acc, e) => acc + e.amount, 0);
  const totalexpensetover = totalexpense.reduce((acc, e) => acc + e.amount, 0);

  const toalincometurnoverpercent = (totalincometover / totalturnover) * 100;
  const totalexturnoverpercent = (totalexpensetover / totalturnover) * 100;

  return (
    <>
      <div className="row m-3">
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">Total Transation : {total}</div>
            <div className="card-body">
              <h5>Income: {totalincome.length}</h5>
              <h5>Expense : {totalexpense.length}</h5>
              <div>
                <Progress
                  type="circle"
                  strokeColor={"red"}
                  className="mx-2"
                  percent={Number(avg.toFixed(0))}
                />
                <Progress
                  type="circle"
                  strokeColor={"blue"}
                  className="mx-2"
                  percent={Number(avgexpense.toFixed(0))}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">Total TurnOver : {totalturnover}</div>
            <div className="card-body">
              <h5>Income: {totalincometover}</h5>
              <h5>Expense : {totalexpensetover}</h5>
              <div>
                <Progress
                  type="circle"
                  strokeColor={"red"}
                  className="mx-2"
                  percent={Number(toalincometurnoverpercent.toFixed(0))}
                />
                <Progress
                  type="circle"
                  strokeColor={"blue"}
                  className="mx-2"
                  percent={Number(totalexturnoverpercent.toFixed(0))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-md-4">
          <h4>Category Income</h4>
          {category.map((cat) => {
            const amount = all
              .filter((tran) => tran.type === "income" && tran.category === cat)
              .reduce((acc, e) => acc + e.amount, 0);
              return(

              amount >0 && (
                <div className="card">
                <div className="card-body">
                    <h5>{cat}</h5>
                    <Progress percent={((amount/totalincometover)*100).toFixed(0)} />
                </div>

            </div>
              )
              )
          })}
        </div>
      </div>
    </>
  );
};

export default Analytic;
