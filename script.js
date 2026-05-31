

function clearBtn1() 
{
    document.getElementById('search').value="";
}

////////////////////////////////////////////////////////
const addPro = () =>
{

    event.preventDefault()

    let product = document.getElementById('search').value;

  
    product = product.trim()
    
    if(!product)
    {
      alert('Please Enter your Product Correctly')
      return;
    }
    if (product.length < 3) {
        alert('Please Enter your Product range 3 more words ')
        return;
      }

      
    product = product.toLowerCase();
    product = product[0].toUpperCase() + product.substring(1)
    
    
      let user = {product}
      
      const users = JSON.parse(localStorage.getItem('Products')) || [] 
      
      let checkProduct = users.find((getProduct)=>{
        return getProduct.product === user.product
      })

      if (!checkProduct) {
        users.push(user)
        alert("Add your Product Successfully")
      } else {
        alert("Product Is Already Exist!")
      }
      
      
      
      
      //let FirstLetter= product.charAt(0).toUpperCase();
      //let SecondLetter= product.slice(1).toLowerCase();
      // let InCapitalize=FirstLetter+SecondLetter; 


 localStorage.setItem('Products',JSON.stringify(users))

document.getElementById('search').value="";

showValue()
document.getElementById('search').focus();
}


////////////////////////////////////////////////////////////////
function showValue() {
  const products = JSON.parse(localStorage.getItem('Products')) || []

  if(!products.length)
    {
        document.getElementById('output').innerHTML= "<h3 class = 'text-center text-white'>No Product Availalbe</h3>"
        return;
    }

    let showMe = "";

     for (let i = 0; i < products.length; i++) {
       let product = products[i]
       showMe += `<h6 class = 'text-center text-white' >${i+1} : ${product.product}</h6> `
}
   document.getElementById('output').innerHTML = showMe;

}

///////////////////////////////////////////////////////////////////////
const favPro = () => {
    event.preventDefault();

    let favProduct = document.getElementById('search').value.trim();
    let product = document.getElementById('search').value.trim();

    if (!product || !favProduct || product.length < 3 || favProduct.length < 3) {
        alert('Please Enter your Product Correctly');
        return;
    }

    product = product.toLowerCase();
    product = product[0].toUpperCase() + product.substring(1);

    favProduct = favProduct.toLowerCase();
    favProduct = favProduct[0].toUpperCase() + favProduct.substring(1);

    let users1 = JSON.parse(localStorage.getItem('FavProduct')) || [];
    let users = JSON.parse(localStorage.getItem('Products')) || [];


console.log(users1,users)

    let checkProduct = users.find(getProduct => getProduct.product === product);
    let checkProduct1 = users1.find(getProduct1 => getProduct1.favProduct === favProduct);

    if (!checkProduct) {
        users.push({ product });

        if (!checkProduct1) {
            users1.push({ favProduct });
            alert("Add your Product Successfully");
        }
    } else {
        alert("Product Is Already Exist!");
    }

    localStorage.setItem('FavProduct', JSON.stringify(users1));
    localStorage.setItem('Products', JSON.stringify(users));

console.log(checkProduct,checkProduct1)

    document.getElementById('search').value = "";
    showValue();
    document.getElementById('search').focus();
}

 

/////////////////////////////////////////
function seenPro()
{
    const users = JSON.parse(localStorage.getItem('FavProduct'))

    let html = '';
for(i=0 ; i < users.length; i++)
{
    let user = users[i]
     html += `<h6 class = 'text-center text-white'>${i+1} : ${user.favProduct}</h6> `
     
}
document.getElementById('output1').innerHTML=html; 

}

///////////////////////////////////////////////
const allDel  = () =>
{
localStorage.removeItem('FavProduct')
localStorage.removeItem('Products')
localStorage.removeItem('Select')


location.reload();
}  

//////////////////////////////////////



const Delete = () =>
{

  event.preventDefault();

 let productDelete = document.getElementById('search').value;

  if(!productDelete)
  {
    alert('Please Enter your name to delete the product')
    return;
  }

let Products = JSON.parse(localStorage.getItem('Products'))|| []

//console.log(Products)
//return;

let ProComapre = Products.filter((product) => {
    return product.product !== productDelete

  })
//console.log(ProComapre)
//return;
  localStorage.setItem('Products',JSON.stringify(ProComapre))

  alert("delete your Product Successfully")

  document.getElementById('search').value="";

  showValue()
  document.getElementById('search').focus();
}

////////////////////////////

const Select = () =>
{
    event.preventDefault();

    let SelectProduct = document.getElementById('search').value;
    SelectProduct = SelectProduct.trim();
   
    if(!SelectProduct)
    {
      alert('Please Enter your product Name to Select')
      return;
    }
   
    SelectProduct = SelectProduct.toLowerCase();
    SelectProduct = SelectProduct[0].toUpperCase() + SelectProduct.substring(1)
    

const Products = JSON.parse(localStorage.getItem('Products'))

         let ProSelect = Products.filter((getProduct) => {
    return getProduct.product === SelectProduct

  })

  
  
  if(ProSelect!==SelectProduct)
  {
    alert('Please Enter your Add Products to Select')
    return;
  }
  else
  {
    
    localStorage.setItem('Select',JSON.stringify(ProSelect))

  }
  

  //console.log(ProSelect)
    //return

  document.getElementById('search').value="";

  showValues()
  document.getElementById('search').focus();

}

function showValues() 
{
    const Products = JSON.parse(localStorage.getItem('Select'))

    let html = '';
for(i=0 ; i < Products.length; i++)
{
    let user2 = Products[i]
     html += `<h6 class = 'text-center text-white' >${i+1} : ${user2.product}</h6> `
     
}
document.getElementById('output2').innerHTML=html; 

}












