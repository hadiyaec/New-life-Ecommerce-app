import Image from "next/image";
import styles from "./page.module.css";
import OfferProduct from "./components/home/OfferProduct";

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        id="carouselExampleAutoplaying"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <Image
              src={'/images/ban1.jpg'}
              className="d-block w-100"
              alt="..."
              height={480}
              width={700}
            />
          </div>
          <div className="carousel-item">
             <Image
              src={'/images/ban2.jpg'}
              className="d-block w-100"
              alt="..."
              height={480}
              width={700}
            />
          </div>
          <div className="carousel-item">
             <Image
              src={'/images/ban4.jpg'}
              className="d-block w-100"
              alt="..."
              height={480}
              width={700}
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
       <div
        style={{
          margin: "5px",
          marginTop: "5px",
          boxShadow: "4px 3px 4px gray",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div>
          <h3>Starting ₹199 | New Life Brands & more</h3>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-around",
          }}
        >
          <div className="card" style={{ width: "12rem", margin: "9px" }}>
            <a href="#">
              <Image src={'/images/bedsheet.jpg'} className="card-img-top" alt="..." height={118} width={190}/>
            </a>
            <div className="card-body">
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                <p className="card-text">Starting ₹199 | Bedsheets</p>
              </a>
            </div>
          </div>
          <div className="card" style={{ width: "12rem", margin: "9px" }}>
            <a href="#">
              <Image src={'/images/curtains.jpg'} className="card-img-top" alt="..." height={118} width={190}/>
            </a>
            <div className="card-body">
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                <p className="card-text">Starting ₹199 | Curtains</p>
              </a>
            </div>
          </div>
          <div className="card" style={{ width: "12rem", margin: "9px" }}>
            <a href="#">
              <Image src={'/images/homedecor.jpg'} className="card-img-top" alt="..." height={118} width={190}/>
            </a>
            <div className="card-body">
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                <p className="card-text">Up to 60% off | Home decor</p>
              </a>
            </div>
          </div>
          <div className="card" style={{ width: "12rem", margin: "9px" }}>
            <a href="#">
              <Image src={'/images/iron.jpg'} className="card-img-top" alt="..." height={118} width={190} />
            </a>
            <div className="card-body">
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                <p className="card-text">Minimun 40% off | Ironing board </p>
              </a>
            </div>
          </div>
          <div className="card" style={{ width: "12rem", margin: "9px" }}>
            <a href="#">
              <Image src={'/images/bath.jpg'} className="card-img-top" alt="..." height={118} width={190}/>
            </a>
            <div className="card-body">
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                <p className="card-text">
                  Up to 50% off | Bathroom accessories
                </p>
              </a>
            </div>
          </div>
          <div className="card" style={{ width: "12rem", margin: "9px" }}>
            <a href="#">
              <Image src={'/images/clean.jpg'} className="card-img-top" alt="..." height={118} width={190} />
            </a>
            <div className="card-body">
              <a
                href="#"
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                }}
              >
                <p className="card-text">Under ₹199 | Cleaning supplies</p>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div>
        <OfferProduct />
      </div>
      </div>
  )
    
}
