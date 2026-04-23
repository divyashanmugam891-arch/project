let cart=[];

function addToCart(item,price){
    cart.push({item,price});
    alert(item+" Added to Cart");
    localStorage.setItem("cart",JSON.stringify(cart));
}

function showCart(){
    let data=JSON.parse(localStorage.getItem("cart")) || [];
    let output=" ";
    let total= 0;

    data.forEach(d=>{
        output+=`<li>${d.item} - Rs. ${d.price}</li>`;
        total+=d.price;
    });

    document.getElementById("cartItems").innerHTML=output;
    document.getElementById("total").innerHTML="Total - Rs. "+total;
}

function login(){
    alert("Login Success");
    window.location="dashboard.html";
}

function orderSuccess(){
    alert("Payment Successful");
    localStorage.removeItem("cart");
    window.location="success.html";
}
function Table(){
    alert("Booked Successful");
    window.location="index.html";
}
    