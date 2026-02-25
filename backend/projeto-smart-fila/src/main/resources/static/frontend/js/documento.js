const URL_BASE = "http://localhost:8080/api/documentos";
const form = document.querySelector('#documentoForm');
const corpoTabela = document.querySelector('#corpoTabela');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.querySelector('#documentoId').value;
    // Se tiver ID, a lógica de edição assume em outro arquivo ou via condição
    if (id) return; 

    const documento = {
        cpf: document.querySelector('#cpf').value,
        rg: document.querySelector('#rg').value
    };

    await fetch(URL_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(documento)
    });
    
    form.reset();
    listarAlunos();
});

async function carregarParaEditar(id) {
    const res = await fetch(`${URL_BASE}/${id}`);
    const a = await res.json();
    
    document.querySelector('#documentoId').value = a.id
    document.querySelector('#cpf').value = a.cpf
    document.querySelector('#rg').value = a.rg;
    document.querySelector('#btnSalvar').innerText = "Atualizar";
}

// Lógica de envio do PUT (Intercepta o form se houver ID)
form.addEventListener('submit', async (e) => {
    const id = document.querySelector('#documentoId').value;
    if (!id) return;

    e.preventDefault();
    const documento = {
        nome: document.querySelector('#cpf').value,
        turma: document.querySelector('#rg').value,
    };

    await fetch(`${URL_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(documento)
    });

    document.querySelector('#documentoId').value = '';
    document.querySelector('#btnSalvar').innerText = "Salvar";
    form.reset();
    listarDocumentos();
});

async function listarDocumentos() {
    const res = await fetch(URL_BASE);
    const documento = await res.json();
    corpoTabela.innerHTML = '';
    documento.forEach(a => {
        corpoTabela.innerHTML += `
            <tr>
                <td>${a.cpf}</td>
                <td>${a.rg}</td>
                <td>
                    <button onclick="carregarParaEditar(${a.id})">Editar</button>
                    <button onclick="executarExclusao(${a.id})">Excluir</button>
                </td>
            </tr>`;
    });
}
window.onload = listarDocumentos;