const api = 'https://rickandmortyapi.com/api/character'

const state = {
  persons: []
}

async function initializeContent () {
  try {
    const response = await fetch(api)
    const data = await response.json()
    console.log(data)
    for(let i = 0; i < Math.min(20, data.results.length); i++) {
      state.persons.push({
        id: data.results[i].id,
        name: data.results[i].name,
        status: data.results[i].status,
        species: data.results[i].species,
        type: data.results[i].type,
        urlImg: data.results[i].image,
        gender: data.results[i].gender,
      })
    }

    renderPerson()
    console.log(state)
  } catch (err) {
    console.error(`Произошла ошибка: ${err}`)
  }

}

async function renderPerson() {
    const content = document.querySelector('.card-container')

    state.persons.forEach(person => {
        const card = `
          <div class="card">
          <div class="card-image"> 
            <img src="${person.urlImg}" alt="${person.name}">
          </div>
          <div class="card-content">
            <h1>${person.name}</h1>
            <div class="status">
              <div class="status-${person.status}"></div>
              <p>${person.status}</p>
            </div>
            <p>${person.type}</p>
            <p>Пол: ${person.gender}</p>
          </div>
        </div>
        `
        const div = document.createElement('div')
        div.innerHTML = card.trim()
        content.appendChild(div.firstChild)
    })
}

initializeContent()