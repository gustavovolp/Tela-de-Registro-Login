const addAccount = document.querySelector('#registerContForm')
const loginInput = document.querySelector('#username')
const senhaInput = document.querySelector('#password')
const labelLogin = document.querySelector('#loginLabel')
const span = document.querySelector('#error-message')


let usuarios = JSON.parse(localStorage.getItem('usuarios')) || []

function atualizarUser () {
    localStorage.setItem('usuarios', JSON.stringify(usuarios))
}

addAccount.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const usuarioJaExiste = usuarios.some(usuario => {
    return usuario.login === loginInput.value;})
    if(usuarioJaExiste === true){
        labelLogin.textContent = 'Login já existe!'
        span.style.display = 'block';
        return
    }
    
    const novoId = Date.now();
    const newUser = {
        id: novoId,
        login: loginInput.value,
        senha: senhaInput.value
    }

    usuarios.push(newUser);
    atualizarUser()

    addAccount.reset();

        
})