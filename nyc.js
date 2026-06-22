document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('form-contato');
    const boxSucesso = document.getElementById('mensagem-sucesso');

    formulario.addEventListener('submit', function(evento) {
        
        evento.preventDefault();

        const entrada = document.getElementById('chave-secreta').value.trim().toLowerCase();

        if (entrada === '') {
            alert('Por favor, digite seu nome para abrir a surpresa!');
            return; 
        }

        if (entrada === 'piquituchinha' || entrada === 'nycole') {  
            
            boxSucesso.innerHTML = `
                <div style="font-size: 24px; margin-bottom: 10px;">🎉 PARABÉNS, MINHA PIQUITUCHINHA! 💖</div>
                <p style="font-weight: normal; margin-bottom: 15px; text-align: justify;">
                    Você descobriu o segredo!
                    Que o seu dia seja tão incrível quanto você é para mim. Obrigado por ser minha parceira de vida. Eu te amo muito! 🎂✨
                </p>
            `; 
            boxSucesso.className = 'alerta-sucesso'; 
            
            formulario.style.display = 'none';

        } else {
            alert('Acesso negado! Essa surpresa é exclusiva para a aniversariante. 😉');
            formulario.reset();
        }
    });

});