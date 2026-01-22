var inputelement=document.getElementById('input1');
var btnelement=document.getElementById('btn');
var ulelement=document.getElementById('ul');
var ulelement2=document.getElementById('ul2')


btnelement.addEventListener('click',function(){

    var getvalue= inputelement.value;
    console.log(getvalue);

    var lielement= document.createElement('li');
     console.log(lielement);
    lielement.innerText=getvalue;
    var deletebtn=document.createElement('button');
    deletebtn.innerText=('delete');

    lielement.appendChild(deletebtn);

    var done1=document.createElement('button');
    done1.innerText=('Done')

    lielement.appendChild(done1);

    ulelement.appendChild(lielement);

    

    deletebtn.addEventListener('click',function(){

        lielement.remove();
    }) 

    ulelement.appendChild(lielement);

    done1.addEventListener('click',function(){
        lielement.remove();
        ulelement2.appendChild(lielement);
        done1.remove();
    })
    
   
})