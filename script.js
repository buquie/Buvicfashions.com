function handleClick() {
    console.log("Button clicked");
}

const button = document.getElementById('myButton');

button.addEventListener('click', handleClick);




































// button.addEventListener('click', function (){
//     button.textContent = "Clicked!";
//     alert("You clicked the button!");
// } );

// const form = document.getElementById('myform');
// const nameInput = document.getElementById('name');
// const nameError = document.getElementById('name-error');
// const emailInput = document.getElementById('email');
// const emailError = document.getElementById('email-error');
// const messageInput = document.getElementById('message');
// const messageError = document.getElementById('message-error');

// form.addEventListener('submit', function(event){
//     event.preventDefault();

//     let valid = true;
//     let inputArray = []

//     nameError.textContent = '';
//     emailError.textContent = '';
//     messageError.textContent = '';

//     if(nameInput.value.trim() === ''){
//         nameError.textContent = 'Name is required.';
//         valid = false;

//         setTimeout(() =>{
//             nameError.textContent = '';
//         }, 3000);

//     }else{
//         inputArray.push(nameInput.value);
//     }

//     if(emailInput.value.trim() === ''){
//         emailError.textContent = 'Email is required.';
//         valid = false;

//         const emailpattern = /@.*\.com/;
//         if(!emailpattern.test(emailInput.value)){
//             emailError.textContent = 'Please enter a valid email address.';
//             valid = false;

//             setTimeout(() =>{
//                 emailError.textContent = '';
//             }, 3000);
//         }else{
//             inputArray.push(emailInput.value);
//         }
//     }

//     if(messageInput.value.trim() === ''){
//         messageError.textContent = 'Message is required.';
//         valid = false;

//         setTimeout(() =>{
//             messageError.textContent = '';
//         }, 3000);
//     }else{
//         inputArray.push(messageInput.value);
//     }


//     if(valid){
//         console.log(inputArray);
//         form.reset();
//     }
// })

