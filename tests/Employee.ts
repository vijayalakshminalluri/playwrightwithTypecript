import { triggerAsyncId } from "node:async_hooks"

export class Employee
{
      // property : key
      readonly eid:number
      readonly ename:string
      private esal: number
      public eaddress: string
      static company="qedge"
      // create constructor
      constructor(empid:number,empname:string,empsal:number,empadd:string)
      {
        this.eid=empid
        this.ename=empname
        this.esal=empsal
        this.eaddress=empadd
      }

      // methods

      public empInfo()
      {
        console.log(`Emp id::${this.eid}`)
        console.log(`Emp Name::${this.ename}`)
        console.log(`Emp Sal::${this.esal}`)
        console.log(`EMP Address::${this.eaddress}`)
        console.log(`Employee company::${Employee.company}`)
      }

    public static displayComapanyName()
    {
        console.log(`company Name::${Employee.company}`)
    }
}

// // Caling methods from Employee class
// // Caling Non static method by using object\
// const emp=new Employee(5611,'Vijaya',145000,'kukatpally')
// emp.empInfo()
// Employee.displayComapanyName()
// // Calling specific property from non static method
// console.log(emp.eid)