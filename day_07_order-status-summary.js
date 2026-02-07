const orders = [
  { id: 1, amount: 500, status: "delivered" },
  { id: 2, amount: 1200, status: "pending" },
  { id: 3, amount: 800, status: "delivered" },
  { id: 4, amount: 300, status: "cancelled" },
  { id: 5, amount: 700, status: "pending" }
];


function getOrderSummary(orders) {
   if(!Array.isArray(orders) || orders.length === 0)
    return {deliveredTotal: 0, pendingTotal: 0 }

   const result = orders.reduce((total, order)=>{
        if(typeof order.amount !== "number"){
            return total;
        }
        if(order.status === "delivered"){
            total.deliveredTotal = total.deliveredTotal + order.amount;
            return total;
        } 
        if(order.status === "pending"){
            total.pendingTotal = total.pendingTotal + order.amount;
            return total;
        }

        return total;
   }, {deliveredTotal: 0, pendingTotal: 0})
   return result;
}

console.log(getOrderSummary(orders))
// { deliveredTotal: 1300, pendingTotal: 1900 }

console.log(getOrderSummary([]))
// { deliveredTotal: 0, pendingTotal: 0 }

console.log(getOrderSummary(null))
// { deliveredTotal: 0, pendingTotal: 0 }
