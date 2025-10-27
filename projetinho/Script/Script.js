let nomeTarefa = '';

const form = document.getElementById('form');


form.addEventListener('submit', (e) => {
    e.preventDefault();
    nomeTarefa = document.querySelector('.nomeTarefa').value.trim();

    dataCriacao = "Criado em: " + today + "de" + monthString + "de" + year;

    total++;

    const lista = document.getElementById('lista-tarefa');

    const tarefaitem = document.createElement('div');
    tarefaitem.className = 'tarefa-item';

    const item_tarefa = document.createElement('div');
    item_tarefa.className = 'inputbox';

    const input = document.createElement('input');
    input.className = 'checkbox';
    input.type = 'checkbox';

    const tarefa_inteira = document.createElement('div');
    tarefa_inteira.className = 'tarefa_inteira';

    const nomeTarefa = document.createElement('p');
    nomeTarefa.className = 'nomeTarefa';

    const dataTarefa = document.createElement('p');
    dataTarefa.className = 'dataTarefa';

    const button = document.createElement('button');
    button.className = 'lixeira';
    button.type = 'button';

    const imagem = document.createElement('img');
	imagem.src = "Assets/trash.png";
	button.appendChild(imagem);

    item_tarefa.appendChild(input);
    tarefa_inteira.appendChild(nomeTarefa);
    tarefa_inteira.appendChild(dataTarefa);
    tarefaitem.appendChild(tarefa_inteira);
    tarefaitem.appendChild(item_tarefa);
    tarefaitem.appendChild(button);
    lista.appendChild(tarefaitem);



    
})