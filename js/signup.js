// localStorage.clear();

// عم خزن عنصر
// localStorage.setItem('FirstName','Ali')

//عم جيب القيمة
// localStorage.getItem('FirstName')
// console.log(localStorage.getItem('FirstName'))

//فضي الداتا من المخزن
// localStorage.clear();


var inputFname = document.getElementById('input-fname')
var inputLname = document.getElementById('input-lname')
var inputEmail = document.getElementById('input-email')
var inputPass = document.getElementById('input-pass')
var BtnSend = document.getElementById('send')


BtnSend.addEventListener('click', Send)

function Send() {
    // alert('test')

    if (inputFname.value === '' || inputLname.value === '' || inputEmail.value === '' || inputPass.value === '') {
        alert('عبين معلمي')
    } else {
        // alert('معلم والله')
        localStorage.setItem('FirstName',inputFname.value)
        localStorage.setItem('LastName' ,inputLname.value)
        localStorage.setItem('Email'    ,inputEmail.value)
        localStorage.setItem('Password' ,inputPass.value)


        setTimeout(() => {
            location = 'login.html'
        },1000)

    }

}