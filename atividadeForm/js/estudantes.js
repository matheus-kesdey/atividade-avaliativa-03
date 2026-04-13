const params = new URLSearchParams(window.location.search);

if (params.has("cpf")) {
    const estudante = {
        nome: params.get("nome"),
        cpf: params.get("cpf"),
        nascimento: params.get("nascimento"),
        curso: params.get("curso"),
        email: params.get("email"),
        telefone: params.get("telefone"),
        endereco: params.get("endereco"),
        cidade: params.get("cidade"),
        estado: params.get("estado"),
        interesses: params.getAll("interesses")
    };

    const lista = JSON.parse(localStorage.getItem("estudantes")) || [];
    lista.push(estudante);
    localStorage.setItem("estudantes", JSON.stringify(lista));
}

const estudantes = JSON.parse(localStorage.getItem("estudantes")) || [];
const dadosDiv = document.getElementById("dadosEstudante");
const tabela = document.getElementById("tabelaEstudantes");

if (estudantes.length > 0) {
    const ultimo = estudantes[estudantes.length - 1];

    dadosDiv.innerHTML = `
        <p><strong>Nome:</strong> ${ultimo.nome}</p>
        <p><strong>CPF:</strong> ${ultimo.cpf}</p>
        <p><strong>Data de nascimento:</strong> ${ultimo.nascimento}</p>
        <p><strong>Curso:</strong> ${ultimo.curso}</p>
        <p><strong>Áreas de interesse:</strong> ${ultimo.interesses.join(", ")}</p>
        <p><strong>E-mail:</strong> ${ultimo.email}</p>
        <p><strong>Telefone:</strong> ${ultimo.telefone}</p>
        <p><strong>Endereço:</strong> ${ultimo.endereco}</p>
        <p><strong>Cidade/UF:</strong> ${ultimo.endereco}/${ultimo.estado}</p>
      `;

    estudantes.forEach(est => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${est.cpf}</td>
          <td>${est.nome}</td>
          <td>${est.nascimento}</td>
          <td>${est.curso}</td>
          <td>${est.interesses.join(", ")}</td>
        `;
        tabela.appendChild(tr);
    });
}