import Name from "./Components/Name";
import Price from "./Components/Price";
import Description from "./Components/Description";
import Image from "./Components/Image";
import Navigation from "./Components/Navigation";

const App = () => {
  const user = "Michael";
  return (
    <>
      <Navigation />
      <h2 className="text-center mt-3 mb-3">Hello, {user ? user : "there"}</h2>
      <div className="container d-flex justify-content-center py-4 bg-light rounded">
        <div
          className="card shadow-lg border-0 rounded-4"
          style={{ width: "22rem" }}
        >
          <Image />

          <div className="card-body p-4">
            <Name />

            <Price />

            <Description />

            <button className="btn btn-dark w-100 mt-3">Buy Now</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
