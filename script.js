const apiData = {
  pilotos: {
    endpoint: '/api/pilotos',
    descricao: 'Informações dos pilotos da Red Bull Racing.',
    items: [
      {
        nome: 'Max Verstappen',
        numero: 1,
        nacionalidade: 'Holandês',
        titulos: 3,
        destaque: 'Campeão mundial de 2021, 2022 e 2023',
      },
      {
        nome: 'Sergio Pérez',
        numero: 11,
        nacionalidade: 'Mexicano',
        titulos: 0,
        destaque: 'Especialista em corridas de recuperação',
      },
    ],
  },
  carros: {
    endpoint: '/api/carros',
    descricao: 'Modelos e especificações do carro de corrida.',
    items: [
      {
        modelo: 'RB19',
        motor: 'Honda RBPT 1.6L V6 Turbo Hybrid',
        chassis: 'Fibra de carbono de última geração',
        destaque: 'Desenvolvido para máxima velocidade em curvas',
      },
      {
        modelo: 'RB18',
        motor: 'Honda RBPT 1.6L V6 Turbo Hybrid',
        chassis: 'Design aerodinâmico de baixa resistência',
        destaque: 'Vencedor de várias etapas em 2022',
      },
    ],
  },
  resultados: {
    endpoint: '/api/resultados',
    descricao: 'Resultados recentes da temporada e estatísticas da equipe.',
    items: [
      {
        temporada: 2024,
        vitorias: 15,
        poles: 9,
        campeonatos: 2,
        maiorDestaque: 'Domínio em circuitos de alta velocidade',
      },
      {
        temporada: 2023,
        vitorias: 14,
        poles: 11,
        campeonatos: 2,
        maiorDestaque: 'Performance consistente no campeonato',
      },
    ],
  },
};

const buttons = document.querySelectorAll('.api-btn');
const apiContent = document.getElementById('api-content');
const apiJson = document.getElementById('api-json');

function renderEndpoint(key) {
  const data = apiData[key];
  apiContent.innerHTML = '';

  const heading = document.createElement('div');
  heading.className = 'card';
  heading.innerHTML = `
    <h3>Endpoint: ${data.endpoint}</h3>
    <p>${data.descricao}</p>
  `;
  apiContent.appendChild(heading);

  data.items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = Object.entries(item)
      .map(([keyName, value]) => `<p><strong>${formatKey(keyName)}:</strong> ${value}</p>`)
      .join('');
    apiContent.appendChild(card);
  });

  apiJson.textContent = JSON.stringify(data, null, 2);
}

function formatKey(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (char) => char.toUpperCase())
    .replace(/_/g, ' ');
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    renderEndpoint(button.dataset.endpoint);
  });
});

renderEndpoint('pilotos');
