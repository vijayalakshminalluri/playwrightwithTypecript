 export class Demo
{
   public addition()
   {
       console.log('Addition')
   }
   public static subtraction()
   {

       console.log('Subtraction')
   }
   //to call non static method need to creaate object
    
}
const obj =new Demo
obj.addition()
// to call satic method using class name
Demo.subtraction()