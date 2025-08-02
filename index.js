let array = ['Images/img1.jpg','Images/img2.jpg','Images/img3.jpg','Images/img4.jpg','Images/img5.jpg','Images/img6.jpg'];
let count =0;
let source = document.getElementById('img');
let txt = document.getElementsByClassName('caption')[0];
txt.innerHTML = array[0];

function prev(){
    --count;
    if(count<0){
        count=array.length-1;
    }
    source.src=array[count];
    txt.innerHTML= array[count];
}

function next(){
    ++count;
    if(count>=array.length){
        count=0;
    }
    source.src=array[count];
    txt.innerHTML= array[count];
}
