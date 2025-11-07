//POST
        function enviarDados(){
            const nome = document.getElementById('nome').value;
            const sobrenome = document.getElementById('sobrenome').value;
            const email = document.getElementById('email').value;
            const idade = document.getElementById('idade').value;
            const telefone = document.getElementById('telefone').value;
            const rua = document.getElementById('rua').value;
            const bairro = document.getElementById('bairro').value;
            const cidade = document.getElementById('cidade').value;
            const estado = document.getElementById('estado').value;
            const rg = document.getElementById('rg').value;
            
            fetch('http://localhost:3000/pessoas',{
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ nome: nome, sobrenome: sobrenome,email: email, idade: idade, telefone: telefone, rua: rua, bairro: bairro, cidade: cidade, estado: estado, rg: rg})
            })
            .then(response => response.json())
            .then(data => {
            
                // limpa os inputs do formulário
                document.getElementById('nome').value = '';
                document.getElementById('sobrenome').value = '';;
                document.getElementById('email').value = '';;
                document.getElementById('idade').value = '';;
                document.getElementById('telefone').value = '';;
                document.getElementById('rua').value = '';;
                document.getElementById('bairro').value = '';;
                document.getElementById('cidade').value = '';;
                document.getElementById('estado').value = '';;
                document.getElementById('rg').value = '';;
            });
            
        }

        //GET-PUT   
        function buscarDados() {
            const rg = document.getElementById('rgAtualizar').value;

            fetch('http://localhost:3000/pessoas')
                .then(response => response.json())
                .then(data => {
            const pessoaEncontrada = data.find(pessoa => pessoa.rg === rg);

                if (pessoaEncontrada) {
                    document.getElementById('id').value = pessoaEncontrada.id;
                    document.getElementById('nomeAtualizar').value = pessoaEncontrada.nome;
                    document.getElementById('sobrenomeAtualizar').value = pessoaEncontrada.sobrenome;
                    document.getElementById('emailAtualizar').value = pessoaEncontrada.email;
                    document.getElementById('idadeAtualizar').value = pessoaEncontrada.idade;
                    document.getElementById('telefoneAtualizar').value = pessoaEncontrada.telefone;
                    document.getElementById('ruaAtualizar').value = pessoaEncontrada.rua;
                    document.getElementById('bairroAtualizar').value = pessoaEncontrada.bairro;
                    document.getElementById('cidadeAtualizar').value = pessoaEncontrada.cidade;
                    document.getElementById('estadoAtualizar').value = pessoaEncontrada.estado;
                } else {
                    alert('Pessoa não encontrada!');
                }
                })
        }
        
          

        //PUT
            function atualizarDados() {
                const id = document.getElementById('id').value;

                const pessoaAtualizada = {
                    nome: document.getElementById('nomeAtualizar').value,
                    sobrenome: document.getElementById('sobrenomeAtualizar').value,
                    email: document.getElementById('emailAtualizar').value,
                    idade: document.getElementById('idadeAtualizar').value,
                    telefone: document.getElementById('telefoneAtualizar').value,
                    rua: document.getElementById('ruaAtualizar').value,
                    bairro: document.getElementById('bairroAtualizar').value,
                    cidade: document.getElementById('cidadeAtualizar').value,
                    estado: document.getElementById('estadoAtualizar').value,
                    rg: document.getElementById('rgAtualizar').value
                };

                fetch(`http://localhost:3000/pessoas/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(pessoaAtualizada)
                })
                .then(response => response.json())
                .then(data => {
                    alert('Dados atualizados com sucesso!');
                    document.querySelectorAll('input').forEach(input => input.value = '');
                })
                
            }

            
        //DELETE
        function deletarDados() {
            const rg = document.getElementById("rg").value;

            fetch('http://localhost:3000/pessoas')
                .then(response => response.json())
                .then(data => {
                    const pessoa = data.find(obj => obj.rg === rg);
                    if (!pessoa) {
                        alert('RG não encontrado!');
                        return;
                    }

                    return fetch(`http://localhost:3000/pessoas/${pessoa.id}`, { method: 'DELETE' });
                })
                .then(() => {
                    alert('Registro deletado com sucesso!');
                    document.getElementById('rg').value = '';
                })
          }

          //GET
          fetch('http://localhost:3000/pessoas')
            .then(response => response.json())
            .then(data => {
                const tabela = document.getElementById('tabela-corpo');
                tabela.innerHTML = ""; // limpa antes de popular
                data.forEach((objeto) => {
                    tabela.innerHTML += `
                        <tr>
                            <td>${objeto.id}</td>
                            <td>${objeto.nome}</td>
                            <td>${objeto.sobrenome}</td>
                            <td>${objeto.email}</td>
                            <td>${objeto.idade}</td>
                            <td>${objeto.telefone}</td>
                            <td>${objeto.rua}</td>
                            <td>${objeto.bairro}</td>
                            <td>${objeto.cidade}</td>
                            <td>${objeto.estado}</td>
                            <td>${objeto.rg}</td>
                        </tr>`;
                });
            })
        
          