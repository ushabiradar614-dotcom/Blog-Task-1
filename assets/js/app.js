
const blog1=document.getElementById('blog1')
const titlevalue=document.getElementById('titlevalue')
const blogcontent=document.getElementById('blogcontent')





let blogArr=[]





function Onblogsubmithandlaer(eve){
    eve.preventDefault()

    let obj={
        title:titlevalue.value,
        content:blogcontent.value
    }

   
    blog1.reset()


    Getdata1(obj)
    .then(result=>{


          return Fetchdata1()       

        
    })

    .then(result=>{
        Templeting(result)

         Swal.fire({
            title:result,
            icon:'success',
            timer:800
        })
    })



    .catch(err=>{


        Swal.fire({
            title:err,
            icon:'error',
            timer:800
        })
    })
}




function Getdata1(para){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let error=Math.random() > .4 ? false:true

            if(!error){
                 blogArr.push(para)
                let data='Blog Created Successfully'
                resolve(data)
            }else{
                let msg='Blog Contetn wrong'
                reject(msg)
            }
        }, 800);
    })
}




function Fetchdata1(para){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let error=Math.random() > .4  ? false:true

            if(!error){
                let data=blogArr
                resolve(data)
            }else{
                let msg='Invalid Data Fatch'
                reject(msg)
            }
        }, 800);
    })
}




function Templeting(arr){
    let result=``

    arr.forEach(ele => {
        result+=`
        
        
             <div class="card mb-5">
                <div class="card-header">
                   ${ele.title}
                </div>
                <div class="card-body">
                    ${ele.content}
                </div>
            </div>
         
        `
    });

    document.getElementById('card1').innerHTML=result;

}




blog1.addEventListener('submit', Onblogsubmithandlaer)