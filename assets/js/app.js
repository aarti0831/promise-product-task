const cl = console.log;

function snackBar(msg,icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 2000,
        showConfirmButton : false
    });
}

// Get Product ID

function getproductId(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;

            if (success){
                cl('Got product ID (from params)');
                let prodID =123;
                resolve(prodID);
            }else{
                let err = 'Something went wrong while fetching product ID';
                reject(err);
            }
        },1000)
    });
}

// Fetch PRoduct By ID 

function fetchproductByID(productID){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;

            if (success){
                cl('Product data is fetched successfully');
                resolve(productID)
            }else{
                let err = 'Something went wrong while fetching product detail';
                reject(err);
            }
        },900);
    });
}

// Fetch Product Reviews 

// Fetch Product Reviews

function fetchproductReviews(productID){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random() >= .5;

            if (success){
                cl('Product Review fetched successfully.');
                resolve(productID);
            }else{
                let err = 'Something went wrong while fetching product Review.';
                reject(err);
            }
        },700)
    })
}

//product details
function rendereproductdetail() {
    cl(`UI Done`);
}

//Promise Chaining

getproductId()
.then(pid=>{
    cl(pid);
    return fetchproductByID(pid);
})

.then(productId=>{
    return fetchproductReviews(productId);
})

.then(res =>{
    rendereproductdetail();
    snackBar('Product details fetched successfully.','success');
})

.catch(err=>{
    cl(err);
    snackBar(err,'error');
});