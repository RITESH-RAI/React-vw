import calculateTax from "./tax";
import { getEmployeeDetails } from "./employee";

function App() {
  const employee = getEmployeeDetails(101);
  const tax = calculateTax(employee.salary);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Employee Details</h2>
      <p>ID: {employee.id}</p>
      <p>Name: {employee.name}</p>
      <p>Salary: {employee.salary}</p>
      <p>Tax: {tax}</p>
    </div>
  );
}

export default App;
