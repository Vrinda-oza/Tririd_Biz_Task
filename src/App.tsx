
import "./App.css";

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <h3>Vendors / Supplier</h3>
        <div className="header-buttons">
          <button className="add-btn"> Add</button>
          <button className="back-btn">Back</button>
        </div>
      </header>

      <div className="container">
        <div className="searchbar">
          <input type="text" placeholder="Search vendor..." />
          <div>
            <button>Import</button>
            <button>Export</button>
          </div>
        </div>

        <div className="grid-scroll">
          <div className="vendor-grid grid-header">
            <div>Ledger</div>
            <div>Business Info</div>
            <div>Contact Name</div>
            <div>City</div>
            <div>State</div>
            <div>Contact</div>
            <div>Balance</div>
            <div>Actions</div>
          </div>

          <div className="vendor-grid">
            <div>1</div>
            <div>ABC Traders
              <div className="business-name">Abc company Private limited </div>
            </div>
            <div>Rahul</div>
            <div>Ahmedabad</div>
            <div>Gujarat</div>
            <div>9876543210</div>
            <div>₹5,000</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>2</div>
            <div>Shree Enterprise
              <div className="business-name">Shree Enterprise Private limited </div>
            </div>
            <div>Amit</div>
            <div>Surat</div>
            <div>Gujarat</div>
            <div>9876543211</div>
            <div>₹3,500</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>3</div>
            <div>Global Suppliers
              <div className="business-name">Global Suppliers Private limited </div>
            </div>
            <div>Priya</div>
            <div>Mumbai</div>
            <div>Maharashtra</div>
            <div>9876543212</div>
            <div>₹7,200</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>4</div>
            <div>Shivam Traders
              <div className="business-name">Shivam Traders Private limited </div>
            </div>
            <div>Neha</div>
            <div>Vadodara</div>
            <div>Gujarat</div>
            <div>9876543213</div>
            <div>₹2,000</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>5</div>
            <div>Krishna Agencies
              <div className="business-name">Krishna Agencies Private limited </div>
            </div>
            <div>Rohan</div>
            <div>Rajkot</div>
            <div>Gujarat</div>
            <div>9876543214</div>
            <div>₹4,800</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>6</div>
            <div>Prime Distributors
              <div className="business-name">Prime Distributors Private limited </div>
            </div>
            <div>Karan</div>
            <div>Pune</div>
            <div>Maharashtra</div>
            <div>9876543215</div>
            <div>₹6,100</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>7</div>
            <div>Modern Supplies
              <div className="business-name">Modern Supplies Private limited </div>
            </div>
            <div>Meera</div>
            <div>Jaipur</div>
            <div>Rajasthan</div>
            <div>9876543216</div>
            <div>₹1,900</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>8</div>
            <div>National Traders
              <div className="business-name">National Traders Private limited </div>
            </div>
            <div>Arjun</div>
            <div>Delhi</div>
            <div>Delhi</div>
            <div>9876543217</div>
            <div>₹8,000</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>9</div>
            <div>Sunrise Enterprise
              <div className="business-name">Sunrise Enterprise Private limited </div>
            </div>
            <div>Pooja</div>
            <div>Indore</div>
            <div>Madhya Pradesh</div>
            <div>9876543218</div>
            <div>₹2,700</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>

          <div className="vendor-grid">
            <div>10</div>
            <div>Perfect Traders
              <div className="business-name">Perfect Traders Private limited </div>
            </div>
            <div>Vishal</div>
            <div>Nashik</div>
            <div>Maharashtra</div>
            <div>9876543219</div>
            <div>₹3,200</div>
            <div className="actions">
              <button>Edit</button><button>Delete</button><button>Add</button>
            </div>
          </div>
        </div>

        <div className="pagination">
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>Next</button>
        </div>
      </div>

      <footer>© 2026 Vendor Management</footer>
    </div>
  );
}

export default App;
