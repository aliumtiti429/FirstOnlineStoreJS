var inputEmail = document.getElementById('input-email')
var inputPass = document.getElementById('input-pass')
var BtnSend = document.getElementById('send')


var emailStorge = localStorage.getItem('Email')
var passStorge = localStorage.getItem('Password')


BtnSend.addEventListener('click', Send)

// function Send() {
//     // alert('test')

//     if (inputEmail.value === emailStorge && inputPass.value === passStorge) {
//        // alert('أصلييييي')

//        setTimeout(() => {
//             location = 'index.html'
//         },1000)


//     } else {
//        alert('اه يا هكر انت اه .... اي رجاع كتبها صح لمعلوماتك')
//     }
// }

function Send() {
    if (inputEmail.value === emailStorge && inputPass.value === passStorge) {
        localStorage.setItem('isLoggedIn', 'true')

        setTimeout(() => {
            location = '../index.html'
        }, 1000)
    } else {
        alert('اه يا هكر انت اه .... اي رجاع كتبها صح لمعلوماتك')
    }
}
