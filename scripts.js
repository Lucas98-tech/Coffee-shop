const mapa = document.querySelector('#mapa')
const abrir = document.querySelector('#abrir-mapa')
const fechar = document.querySelector('#fechar-mapa')

abrir.addEventListener('click', () => mapa.showModal())
fechar.addEventListener('click', () => mapa.close())
mapa.addEventListener('close', () => abrir.focus())
mapa.addEventListener('click', evento => {
    if (evento.target !== mapa) return
    const caixa = mapa.getBoundingClientRect()
    if (evento.clientX < caixa.left || evento.clientX > caixa.right ||
        evento.clientY < caixa.top || evento.clientY > caixa.bottom) mapa.close()
})

// O navegador trata Escape e torna o restante da página inerte.
document.querySelector('#fim-mapa').addEventListener('focus', () => fechar.focus())
fechar.addEventListener('keydown', evento => {
    if (evento.shiftKey && evento.key === 'Tab') {
        evento.preventDefault()
        mapa.querySelector('iframe').focus()
    }
})
