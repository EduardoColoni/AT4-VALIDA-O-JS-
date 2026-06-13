document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-contato");
    const btnEnviar = document.getElementById("btn-enviar");
    const btnLimpar = document.getElementById("btn-limpar");

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const telefone = document.getElementById("telefone");
    const preparo = document.getElementById("preparo");
    const mensagem = document.getElementById("mensagem");
    const graos = document.querySelectorAll('input[name="grao"]');

    function validateField(element, isValid, errorId, errorMsg) {
        const errorElement = document.getElementById(errorId);
        if (isValid) {
            element.classList.remove("erro");
            element.classList.add("sucesso");
            if(errorElement) errorElement.style.display = "none";
        } else {
            element.classList.remove("sucesso");
            element.classList.add("erro");
            if(errorElement) {
                errorElement.textContent = errorMsg;
                errorElement.style.display = "block";
            }
        }
        return isValid;
    }

    // Checa se todo o formulário está válido para liberar o botão de enviar
    function checkForm() {
        const isNomeValid = nome.value.trim().length >= 3;
        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        const isTelefoneValid = telefone.value.replace(/\D/g, '').length >= 10;
        const isPreparoValid = preparo.value !== "";
        const isMensagemValid = mensagem.value.trim().length >= 10;
        const isGraoSelected = document.querySelector('input[name="grao"]:checked') !== null;

        const erroGrao = document.getElementById("erro-grao");
        if (isGraoSelected) {
            if(erroGrao) erroGrao.style.display = "none";
        } else {
            if(form.classList.contains("interagido") && erroGrao) {
                erroGrao.style.display = "block";
            }
        }

        // Libera ou bloqueia o botão Submit
        if (isNomeValid && isEmailValid && isTelefoneValid && isPreparoValid && isMensagemValid && isGraoSelected) {
            btnEnviar.disabled = false;
        } else {
            btnEnviar.disabled = true;
        }
    }

    form.addEventListener("click", () => {
        form.classList.add("interagido");
        checkForm();
    });

    nome.addEventListener("input", function() {
        validateField(this, this.value.trim().length >= 3, "erro-nome", "O nome deve ter pelo menos 3 letras.");
        checkForm();
    });

    email.addEventListener("input", function() {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        validateField(this, regexEmail.test(this.value.trim()), "erro-email", "Digite um e-mail válido com @.");
        checkForm();
    });

    telefone.addEventListener("input", function(e) {
        let input = e.target.value.replace(/\D/g, ''); // Remove letras e símbolos
        let mask = '';
        
        if (input.length > 0) mask += '(' + input.substring(0, 2);
        if (input.length > 2) mask += ') ' + input.substring(2, 7);
        if (input.length > 7) mask += '-' + input.substring(7, 11);
        
        e.target.value = mask;
        
        validateField(this, input.length >= 10, "erro-telefone", "Digite um telefone válido.");
        checkForm();
    });

    preparo.addEventListener("change", function() {
        validateField(this, this.value !== "", "erro-preparo", "Selecione um método de preparo.");
        checkForm();
    });

    mensagem.addEventListener("input", function() {
        validateField(this, this.value.trim().length >= 10, "erro-mensagem", "A mensagem é muito curta (min. 10 caracteres).");
        checkForm();
    });

    graos.forEach(grao => {
        grao.addEventListener("change", function() {
            checkForm();
        });
    });

    // Limpar validações visuais ao resetar
    btnLimpar.addEventListener("click", () => {
        setTimeout(() => {
            document.querySelectorAll(".sucesso, .erro").forEach(el => {
                el.classList.remove("sucesso", "erro");
            });
            document.querySelectorAll(".mensagem-erro").forEach(el => {
                el.style.display = "none";
            });
            form.classList.remove("interagido");
            checkForm();
        }, 10);
    });

    // Executa a primeira checagem para travar o botão
    checkForm();
});