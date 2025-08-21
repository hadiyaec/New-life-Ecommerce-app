import React from "react";
import OfferProduct from "./OfferProduct";

export default function OfferCard(props:any) {
  const img1 = props.image1;

  return (
    <div>
      <div>
        <div
          className="container text-center"
          style={{
            margin: "4px",
            justifyContent: "space-around",
            marginRight: "5px",
            width: "11rpm",
            marginBottom:"10px",
            marginTop:"10px",
           
          }}
        >
            <h5>{img1.title}</h5><br></br>
          <div
            className="row row-cols-2"
            style={{
              margin: "4px",
              boxShadow: "4px 3px 3px gray",
              height: "300px",
              borderLeft:"1px solid	rgb(242, 242, 242)"
            }}
          >
            <div className="col">
              <img src={img1.image1} height={"90px"} />
              <br></br>
              <p>{img1.t1}</p>
            </div>
            <div className="col">
              <img src={img1.image2} height={"90px"} />
              <br></br>
              <p>{img1.t2}</p>
            </div>

            <div className="col">
              <img src={img1.image3} height={"90px"} />
              <br></br>
              <p>{img1.t3}</p>
            </div>
            <div className="col">
              <img src={img1.image4} height={"90px"} />
              <br></br>
              <p>{img1.t4}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
