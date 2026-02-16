var hidden=true
const winningscore=10
const ScaleElements =100
var nbtntext="Next"
var move=0
var cardindex=0
var cardsideup=true
var winNum

function randdefiner(){
    // setzt den Cursor an eine Zufaellige Stelle
    randN=Math.floor(Math.random()*50)
    for(i=0;i<5;i++){
        if (randN-2+i<50){
            if (randN-2+i<1){
                document.getElementById(`definer${i}`).value=randN-2+i+50
            }else{
                document.getElementById(`definer${i}`).value=randN-2+i
            } 
        }else{
            document.getElementById(`definer${i}`).value=randN-2+i-50
        }
       
    }
    winNum=randN
}
randdefiner()



var inslider =document.getElementById("slider")
var displaypro= document.getElementById("dispro")

inslider.oninput= function(){
    displaypro.innerHTML= this.value-100
}
// function check(){

//     if (document.getElementById("slider").value==document.getElementById("definer").value){
//         console.log("yes")
//     }
// }
var rtext= document.getElementById("rtext")
var ltext= document.getElementById("ltext")
var eigkarte= document.getElementById("eigkarte")

function schuffelcards(array){
    newarray=[]
    for(i=array.length;i>0;i--){
    index=Math.floor(Math.random()*array.length)
    randompart=array[index]
    newarray.push(randompart)   
    array.splice(index,1)
    }
    return newarray
}
var eig_schuffeld=schuffelcards(eigenschaften)


function newcards(){
    cardindex=cardindex+2
    if(cardindex >eig_schuffeld.length-1){
        cardindex=0
    }
    rtext.innerHTML=eig_schuffeld[cardindex][0]
    ltext.innerHTML=eig_schuffeld[cardindex][1]
    cardsideup=true
}
function switshcard(){
    if(eigkarte.classList.contains("switch")!=true){
        eigkarte.classList.add("switch")
        setTimeout(() => {
            newcards()
        }, 500);
        setTimeout(()=>{
            eigkarte.classList.remove("switch")
        }, 1000)
    }
}
function cardflip(){
    if(eigkarte.classList.contains("flip")!=true){
        eigkarte.classList.add("flip")
        setTimeout(() => {
            if(cardsideup){
                rtext.innerHTML=eig_schuffeld[cardindex+1][0]
                ltext.innerHTML=eig_schuffeld[cardindex+1][1]
                cardsideup=false
            }else{
                rtext.innerHTML=eig_schuffeld[cardindex][0]
                ltext.innerHTML=eig_schuffeld[cardindex][1]
                cardsideup=true
            }
        }, 500);
        setTimeout(()=>{
            eigkarte.classList.remove("flip")
        }, 1000)
    }
}
newcards()

function fmove(){
    if (hidden){
        document.getElementById("navbt").classList.add("navbuttonelapse2")
        setTimeout(()=>{document.getElementById("navbt").classList.remove("navbuttonelapse2")}, 5000)
        document.getElementById("hidebox").classList.remove("hide")
        document.getElementById("hidebox").classList.add("show")
        setTimeout(() => {
            hidden=false
        }, 4000);
    }else{
        document.getElementById("navbt").classList.add("navbuttonelapse")
        setTimeout(()=>{document.getElementById("navbt").classList.remove("navbuttonelapse")}, 5000)
        document.getElementById("hidebox").classList.remove("show")
        document.getElementById("hidebox").classList.add("hide")
        setTimeout(() => {
            hidden=true
        }, 4000);
    }


}

function scorebox(box,color){
    const deci=10111
    for(i=0;i<winningscore;i++){
        const num=deci-i
        const marker = document.createElement("div")
        marker.style.color=color
        marker.innerHTML=`&#x${num.toString(16)};`
        marker.classList.add("scoremaker")
        box.appendChild(marker)
    }
    
}
function loadgame(){
    const rScorbox=document.getElementById("rScorebox")
    const lScorbox=document.getElementById("lScorebox")

    scorebox(rScorbox,"darkred")
    scorebox(lScorbox,"darkblue")
}
function rendscale(){
    const scalebox1= document.getElementById("Scala1")
    const scalebox2= document.getElementById("Scala2")
    for(i=0;i<ScaleElements+1;i++){
        const marker = document.createElement("div")
        const mark = document.createElement("div")
        marker.innerHTML=`|`
        marker.style.flex=1
        marker.style.textAlign="center"
        mark.style.flex=1
        mark.style.textAlign="center"
        if(i%10==0&&i!=0&&i!=100){
            mark.innerHTML=`${i}%`
            marker.style.color="red"
        }
        scalebox1.appendChild(marker)
        scalebox2.appendChild(mark)
    }
}
rendscale()
loadgame()

// function preperation()
// function selectiontime()
// function conclusion()


document.getElementById("navbt").addEventListener("mousedown",()=>{
    if(document.getElementById("hidebox").classList.contains("hide")==false){
        document.getElementById("navbt").classList.add("navbuttona")
        console.log("yes")
    }else{
        document.getElementById("navbt").classList.add("navbuttona2")
    }
    tnextmove = setTimeout(()=>{fmove()}, 3000)
    document.getElementById("navbt").innerHTML=3
    tnextmove2 = setTimeout(()=>{document.getElementById("navbt").innerHTML=2}, 1000)
    tnextmove3 = setTimeout(()=>{document.getElementById("navbt").innerHTML=1}, 2000)

})
document.getElementById("navbt").addEventListener("mouseup",()=>{
    document.getElementById("navbt").classList.remove("navbuttona")
    document.getElementById("navbt").classList.remove("navbuttona2")
    clearTimeout(tnextmove)
    clearTimeout(tnextmove2)
    clearTimeout(tnextmove3)
    document.getElementById("navbt").innerHTML=nbtntext
})
document.getElementById("navbt").addEventListener("mouseleave",()=>{
    document.getElementById("navbt").classList.remove("navbuttona")
    document.getElementById("navbt").classList.remove("navbuttona2")
    clearTimeout(tnextmove)
    clearTimeout(tnextmove2)
    clearTimeout(tnextmove3)
    document.getElementById("navbt").innerHTML=nbtntext
})


function nextmove(){
    if (move==0){
        
    }
}
document.addEventListener("mouseup",(e)=>{
    //console.log((e.y/window.innerHeight)*100)
    evaluate()
})




function evaluate(){
    sliderNum=document.getElementById("slider").value
    contrlnum=Math.abs(winNum*2-sliderNum)
    if(contrlnum<2){
        console.log(3)
    }else if(contrlnum<4){
        console.log(2)
    }else if(contrlnum<6){
        console.log(1)
    }else{
        console.log("loser")
    }
    
}

function nextperson(){
    randdefiner()
    newcards()
}







