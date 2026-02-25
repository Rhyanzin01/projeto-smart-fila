const URL_BASE = "http://localhost:8080/api/turma";
const form = document.querySelector('#turmaForm');
const corpoTabela = document.querySelector('#corpoTabela');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.querySelector('#turmaId').value;
    // Se tiver ID, a lógica de edição assume em outro arquivo ou via condição
    if (id) return; 

    const aluno = {
        nome: document.querySelector('#turma').value,
    };

    await fetch(URL_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(turma)
    });
    
    form.reset();
    listarTurma();
});

async function carregarParaEditar(id) {
    const res = await fetch(`${URL_BASE}/${id}`);
    const a = await res.json();
    
    document.querySelector('#alunoId').value = a.id;
    document.querySelector('#nome').value = a.nome;
    document.querySelector('#turma').value = a.turma;
    document.querySelector('#ra').value = a.ra;
    document.querySelector('#btnSalvar').innerText = "Atualizar";
}

// Lógica de envio do PUT (Intercepta o form se houver ID)
form.addEventListener('submit', async (e) => {
    const id = document.querySelector('#alunoId').value;
    if (!id) return;

    e.preventDefault();
    const aluno = {
        nome: document.querySelector('#nome').value,
        turma: document.querySelector('#turma').value,
        ra: document.querySelector('#ra').value
    };

    await fetch(`${URL_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(aluno)
    });

    document.querySelector('#alunoId').value = '';
    document.querySelector('#btnSalvar').innerText = "Salvar";
    form.reset();
    listarAlunos();
});

async function listarAlunos() {
    const res = await fetch(URL_BASE);
    const alunos = await res.json();
    corpoTabela.innerHTML = '';
    alunos.forEach(a => {
        corpoTabela.innerHTML += `
            <tr>
                <td>${a.ra}</td>
                <td>${a.nome}</td>
                <td>${a.turma}</td>
                <td>
                    <button onclick="carregarParaEditar(${a.id})">Editar</button>
                    <button onclick="executarExclusao(${a.id})">Excluir</button>
                </td>
            </tr>`;
    });
}
window.onload = listarAlunos;