document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('form-contato');
    const tabela = document.getElementById('corpo-tabela');

    // Carregar contatos do localStorage se existirem
    let contatos = JSON.parse(localStorage.getItem('contatos')) || [];

    // Função para atualizar a tabela
    function atualizarTabela() {
        // Limpar tabela
        tabela.innerHTML = '';

        if (contatos.length === 0) {
            // Se não houver contatos, exibir mensagem
            const emptyRow = document.createElement('tr');
            emptyRow.className = 'empty-row';
            emptyRow.innerHTML = '<td colspan="3" class="empty-message">Nenhum contato cadastrado ainda.</td>';
            tabela.appendChild(emptyRow);
        } else {
            // Adicionar cada contato à tabela
            contatos.forEach((contato, index) => {
                const row = document.createElement('tr');

                const cellNome = document.createElement('td');
                cellNome.textContent = contato.nome;

                const cellTelefone = document.createElement('td');
                cellTelefone.textContent = contato.telefone;

                const cellAcoes = document.createElement('td');
                const btnExcluir = document.createElement('button');
                btnExcluir.textContent = 'Excluir';
                btnExcluir.className = 'btn-excluir';
                btnExcluir.onclick = function () {
                    excluirContato(index);
                };

                cellAcoes.appendChild(btnExcluir);

                row.appendChild(cellNome);
                row.appendChild(cellTelefone);
                row.appendChild(cellAcoes);

                tabela.appendChild(row);
            });
        }
    }

    // Função para adicionar contato
    function adicionarContato(nome, telefone) {
        contatos.push({ nome, telefone });
        localStorage.setItem('contatos', JSON.stringify(contatos));
        atualizarTabela();
    }

    // Função para excluir contato
    function excluirContato(index) {
        if (confirm('Tem certeza que deseja excluir este contato?')) {
            contatos.splice(index, 1);
            localStorage.setItem('contatos', JSON.stringify(contatos));
            atualizarTabela();
        }
    }

    // Event listener para o formulário
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();

        if (nome && telefone) {
            adicionarContato(nome, telefone);

            // Limpar o formulário
            form.reset();
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });

    // Inicializar a tabela
    atualizarTabela();
});