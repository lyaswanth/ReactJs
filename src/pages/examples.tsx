import { ExampleStyles } from "../styles/example";
import Header from "../components/Header/Header";

const Examples = () => {
  return (
    <>
      <Header />
      <ExampleStyles>
        <div className="explample-page">
          <h1>Welcome to the  Page</h1>
        <div className="main-content">
          <h2>About This Page</h2>
          <p>This is a simple example of an HTML document structure.</p>
        </div>
        <div className="features">
          <h2>Features</h2>
          <ul>
            <li>Header Section</li>
            <li>Main Content Area</li>
            <li>Footer Section</li>
          </ul>
        </div>  
        </div>
      <div className="footer">
        <p>© 2026 Example Company</p>
      </div>
      </ExampleStyles>
    </>
  );
};

export default Examples;

