
const rowBody = document.getElementById('rowBody')
const btns = document.querySelectorAll(".nav-link");//nodelist



async function getGames(categoryName='shooter') {
  const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${categoryName}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '4d7d206457msh50ca4228635c8dfp155e43jsnadaa238660af',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
} ;

try {
	const response = await fetch(url, options);
	const result = await response.json();
	console.log(result);
  display(result)
} catch (error) {
	console.error(error);
}
}

function display(arr) {
  let box = ''
  for (let i = 0; i < arr.length; i++) {
    box += `
     <div class="col-sm-6 col-md-4 col-lg-3">
  <div class="card bg-black text-white h-100 rounded-4 shadow">
    <img src="${arr[i].thumbnail}" class="card-img-top rounded-top-4" alt="${arr[i].title}">
    <div class="card-body d-flex flex-column h-100">
      <h6 class="fw-bold">${arr[i].title}</h6>
      <p class="text-secondary mb-2">${arr[i].short_description}</p>
      
   
      <div class="d-flex justify-content-between align-items-center mt-auto">
        <p class="text-secondary mb-0">${arr[i].platform}</p>
        <button class="btn btn-warning btn-sm fw-bold rounded-pill">Free</button>
      </div>
    </div>
  </div>
</div>
`;
  }
  rowBody.innerHTML = box
}

function display(arr) {
  let box = '';
  for (let i = 0; i < arr.length; i++) {
    box += `
     <div class="col-sm-6 col-md-4 col-lg-3">
      <div class="card bg-black text-white h-100 rounded-4 shadow game-card" 
           data-bs-toggle="modal" 
           data-bs-target="#gameModal"
           data-title="${arr[i].title}" 
           data-description="${arr[i].short_description}" 
           data-platform="${arr[i].platform}" 
           data-genre="${arr[i].genre}" 
           data-status="${arr[i].status}" 
           data-image="${arr[i].thumbnail}">
        <img src="${arr[i].thumbnail}" class="card-img-top rounded-top-4" alt="${arr[i].title}">
        <div class="card-body d-flex flex-column h-100">
          <h6 class="fw-bold">${arr[i].title}</h6>
          <p class="text-secondary mb-2">${arr[i].short_description}</p>
          <div class="d-flex justify-content-between align-items-center mt-auto">
            <p class="text-secondary mb-0">${arr[i].platform}</p>
            <button class="btn btn-warning btn-sm fw-bold rounded-pill">Free</button>
          </div>
        </div>
      </div>
    </div>
    `;
  }
  rowBody.innerHTML = box;

  const gameCards = document.querySelectorAll('.game-card');
  gameCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-title');
      const description = card.getAttribute('data-description');
      const platform = card.getAttribute('data-platform');
      const genre = card.getAttribute('data-genre');
      const status = card.getAttribute('data-status');
      const image = card.getAttribute('data-image');

      document.getElementById('gameModalLabel').innerText = "Details Game";

      document.getElementById('modalBody').innerHTML = `
        <div class="row align-items-center">
          <div class="col-md-4">
            <img src="${image}" class="img-fluid rounded-3 shadow mb-3" alt="${title}">
          </div>
          <div class="col-md-8">
            <h3 class="fw-bold">Title: ${title}</h3>
            <p><strong>Category:</strong> <span class="badge bg-info">${genre}</span></p>
            <p><strong>Platform:</strong> <span class="badge bg-primary">${platform}</span></p>
            <p><strong>Status:</strong> <span class="badge bg-success">${status}</span></p>
            <p class="mt-3">${description}</p>
            <button class="btn btn-outline-warning mt-3">Show Game</button>
          </div>
        </div>
      `;
    });
  });
}







getGames();
let categoryName;
for (let i = 0; i < btns.length; i++) {
   btns[i].addEventListener('click',function(e){
       categoryName = e.target.innerHTML;
       getGames(categoryName)
       
   })
    
}







































// const rowBody = document.getElementById('rowBody')
// const btns = document.querySelectorAll(".nav-link");//nodelist
// const loading=document.getElementById('loading')
// async function getMeals(mealName='pizza') {
//     let data = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${mealName}`)
//     let meals = await data.json()   
//     let mealsArray = meals.recipes
//     display(mealsArray)
//     loading.classList.add('d-none')
//     console.log(mealsArray);

// }



// function display(arr) {
//     let box = ''
//     for (let i = 0; i < arr.length;i++){
//         box += ` <div class="col-md-3">
//             <div class="card h-75  " >
//               <img src="${arr[i].image_url}" class="card-img-top img-fluid object-fit-cover  h-75" alt="..." />
//               <div class="card-body">
//                 <p class="card-text">
//                 ${arr[i].title}
//                 </p>
//               </div>
//             </div>
//           </div>`;
//     }
//     rowBody.innerHTML = box
// }


// getMeals()


// let mealName;
// for (let i = 0; i < btns.length; i++) {
//    btns[i].addEventListener('click',function(e){
//        mealName = e.target.innerHTML;
//        getMeals(mealName)
       
//    })
    
// }