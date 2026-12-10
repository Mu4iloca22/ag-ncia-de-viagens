
const botao = document.querySelector('.btn-success')
const formulario = document.querySelector('#formPagamento')

const finalizarCompra = (evento) => {

    evento.preventDefault()

    const dadosFormulario = document.querySelector('#formulario')
    const mensagem = document.querySelector('#mensagem-sucesso')

    dadosFormulario.style.display = 'none'
    mensagem.style.display = 'block'

}

formulario.addEventListener('submit', finalizarCompra)
