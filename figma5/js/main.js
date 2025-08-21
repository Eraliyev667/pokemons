const poke = [{
        img: './image/074.png',
        name: 'Geodude',
        color: 'Gray',
        weight: '44kg',
        age: '43 age',
        like: '',
    },
    {
        img: './image/131.png',
        name: 'Lapras',
        color: 'Blue',
        weight: '485kg',
        age: '405 age',
        like: '',
    },
    {
        img: './image/324.png',
        name: 'Torkoal',
        color: 'Brown',
        weight: '177kg',
        age: '107 age',
        like: '',
    },
    {
        img: './image/427.png',
        name: 'Buneary',
        color: 'Brown',
        weight: '12kg',
        age: '15 age',
        like: '',
    },
    {
        img: './image/462.png',
        name: 'Magnezone',
        color: 'Gray',
        weight: '396kg',
        age: '45 age',
        like: '',
    },
    {
        img: './image/491.png',
        name: 'Darkrai',
        color: 'Black',
        weight: '111kg',
        age: '65 age',
        like: '',
    },
    {
        img: './image/971.png',
        name: 'Greavard',
        color: 'Silver',
        weight: '77kg',
        age: '245 age',
        like: '',
    },
    {
        img: './image/1018.png',
        name: 'Archaludon',
        color: 'White',
        weight: '123kg',
        age: '456 age',
        like: '',
    },
];

const pokemonBox = document.querySelector('.pokemonBox');


function pokemonBoxFunc(pokemon) {
    pokemon.forEach((item, index) => {
        pokemonBox.innerHTML += ` 
    <div class="card">
    <img class='imgName' src=${item.img}>
  <p>
    ${item.name} <i class="fa-solid fa-heart heartBtn" data-id='${index}'></i>
  </p>
  <p>
    ${item.color}
  </p>
    
  <p>
  ${item.weight}
  </p>
  <p>
  ${item.age}
  </p>
  <p>
  uiverse
</p></div>`;
    });
}

pokemonBoxFunc(poke);
const like = document.querySelector('.fa-solid');
like.addEventListener('click', function() {
    const getLike = localStorage.getItem('like') === 'true';
    if (getLike) {
        localStorage.setItem('like', 'false');
        like.style.color = 'red';

    } else {
        localStorage.setItem('like', 'true')
        like.style.color = 'white';
    }
});
if (localStorage.getItem('like') === 'false') {
    like.style.color = 'red';
} else {
    like.style.color = 'white';
}


const btnFilter = document.querySelector('.btn')
btnFilter.addEventListener('change', () => {
    pokemonBox.innerHTML = '';
    const filterValue = btnFilter.value;
    if (filterValue === 'age') {
        const filterAge = poke.filter((a) => {
            const parseAge = parseInt(a.age);
            return parseAge > 50;
        });
        pokemonBoxFunc(filterAge)
    } else if (filterValue === "weight") {
        const filterWeight = poke.filter((a) => {
            const parseWeight = parseInt(a.weight);
            return parseWeight > 50;
        });
        pokemonBoxFunc(filterWeight)
    } else {
        pokemonBoxFunc(poke)
    }
})
const sort = document.querySelector('.btn-sort')
sort.addEventListener('click', () => {
    pokemonBox.innerHTML = '';
    const sortAz = poke.sort((a, b) => {
        if (a.name < b.name) {
            return -1;
        } else if (a.name > b.name) {
            return 1;
        }
    })
    pokemonBoxFunc(sortAz)
})
document.querySelectorAll(".heartBtn").forEach((like) => {
    const id = like.getAttribute("data-id");
    console.log(id);

    like.addEventListener("click", () => {
        const isLiked = localStorage.getItem(`hasan-${id}`) === "true";

        if (isLiked) {
            localStorage.setItem(`hasan-${id}`, "false");
            like.style.color = "white";
        } else {
            localStorage.setItem(`hasan-${id}`, "true");
            like.style.color = "red";
        }
    });

    if (localStorage.getItem(`hasan-${id}`) === "true") {
        like.style.color = "red";
    } else {
        like.style.color = "White";
    }
});
const search = document.querySelector('.search')
search.addEventListener('input', (e) => {
    pokemonBox.innerHTML = ''
    inputValue = e.target.value.toLowerCase();
    const searchFilter = poke.filter((a) => {
        return a.name.toLowerCase().includes(inputValue);
    });
    pokemonBoxFunc(searchFilter);
})