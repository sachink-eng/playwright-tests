class Employee {      //class
    eid: number;
    ename: string;
    deptno: number;


    
     constructor(eid: number, ename: string, deptno: number) {
        this.eid = eid;
        this.ename = ename;
        this.deptno = deptno;
    }

     display(): void {                   //method
        console.log(this.eid);
        console.log(this.ename);
        console.log(this.deptno);
    }
}

export const emp = new Employee(101, "John", 100);    //object creation


export class Employee1 {
    empId: number;
    empName: string;
    empDept: string;

    constructor(empId: number, empName: string, empDept: string) {
        this.empId = empId;
        this.empName = empName;
        this.empDept = empDept;
    }
}


//Generics

function identity<T>(value: T): T {
  return value;
}

identity(10);        // T = number
identity("hello");   // T = string
identity(true);      // T = boolean
identity({ a: 1 });  // T = object



