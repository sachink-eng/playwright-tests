import { Employee1, emp as exportedEmp } from "./Class";

// Use the exported emp object and create a new Employee1
exportedEmp.display();

const emp1 = new Employee1(123, "JOHN", "BA");
console.log('Employee1 instance:', emp1.empId, emp1.empName, emp1.empDept);