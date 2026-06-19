let prd=[];
let crt=[];
let prdCon=document.getElementById("prdCon");
let srch=document.getElementById("srch");
let cat=document.getElementById("cat");
let load=document.getElementById("load");

let ttlPrd=document.getElementById("ttlPrd");
let avgPr=document.getElementById("avgPr");
let highPr=document.getElementById("highPr");
let lowPr=document.getElementById("lowPr");

let crtPrd=document.getElementById("crtPrd");
let crtCnt=document.getElementById("crtCnt");
let ttlAmt=document.getElementById("ttlAmt");

getApi();
function getApi(){
    load.innerHTML="Loading Products...";
    fetch("https://fakestoreapi.com/products")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        prd=data;
        showPrd(prd);
        showStat();
    })
    .catch(function(err){
        load.innerHTML="Failed To Load Products";
        console.log(err);
    })
    .finally(function(){
        load.innerHTML="Products Loaded Successfully";
        setTimeout(function(){
            load.style.display="none";
        },1500);
    });
}
function showPrd(arr){
    prdCon.innerHTML="";
    if(arr.length===0){
        prdCon.innerHTML="<h2>No Products Found</h2>";
        return;
    }
    arr.forEach(function(item){
        let card=document.createElement("div");
        card.className="card";
        card.innerHTML=`
            <img src="${item.image}">
            <h3>${item.title}</h3>
            <h4>₹ ${item.price}</h4>
            <p><b>Category :</b> ${item.category}</p>
            <p><b>Rating :</b> ${item.rating.rate}</p>
            <button onclick="addCrt(${item.id})">
                Add To Cart
            </button>
        `;
        prdCon.append(card);
    });
}

function fltPrd(){
    let txt=srch.value.toLowerCase();
    let val=cat.value;
    let arr=prd.filter(function(item){
        let mt1=item.title.toLowerCase().includes(txt);
        let mt2=val==="all" || item.category===val;
        return mt1 && mt2;
    });
    showPrd(arr);
}
srch.addEventListener("keyup",fltPrd);
cat.addEventListener("change",fltPrd);

function showStat(){
    ttlPrd.innerHTML=prd.length;
    let ttl=prd.reduce(function(sum,item){
        return sum+item.price;
    },0);
    avgPr.innerHTML="₹ "+(ttl/prd.length).toFixed(2);
    let high=[...prd].sort(function(a,b){
        return b.price-a.price;
    });
    let low=[...prd].sort(function(a,b){
        return a.price-b.price;
    });
    highPr.innerHTML=high[0].title+"<br>₹ "+high[0].price;
    lowPr.innerHTML=low[0].title+"<br>₹ "+low[0].price;
}

function addCrt(id){
    let item=prd.find(function(p){
        return p.id===id;
    });
    let chk=crt.find(function(c){
        return c.id===id;
    });
    if(chk){
        chk.qty++;
    }
    else{
        item.qty=1;
        crt.push(item);
    }
    showCrt();
}

function showCrt(){
    crtPrd.innerHTML="";
    crtCnt.innerHTML=crt.length;
    let ttl=0;
    crt.forEach(function(item){
        ttl+=item.price*item.qty;
        let div=document.createElement("div");
        div.className="cItem";
        div.innerHTML=`
            <h4>${item.title}</h4>
            <p>Qty : ${item.qty}</p>
            <p>₹ ${(item.price*item.qty).toFixed(2)}</p>
            <button onclick="rmvCrt(${item.id})">
                Remove
            </button>
        `;
        crtPrd.append(div);
    });
    ttlAmt.innerHTML=ttl.toFixed(2);
}

function rmvCrt(id){
    let chk=crt.find(function(item){
        return item.id===id;
    });
    if(chk.qty>1){
        chk.qty--;
    }
    else{
        crt=crt.filter(function(item){
            return item.id!==id;
        });
    }
    showCrt();
}