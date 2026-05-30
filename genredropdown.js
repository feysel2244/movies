console.log("movies loaded");
export function genredropdown() {

const genress = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 9648, name: "Mystery" },
  { id: 27, name: "Horror" }
];

const dropdown = document.getElementById("dropdown");
const genreBtn = document.getElementById("genreBtn");

genress.forEach(genre => {
  const link = document.createElement("a");

  link.href = `genres.html?type=movie&genre=${genre.id}&name=${genre.name}`;

  link.textContent = genre.name;

  dropdown.appendChild(link);
});

genreBtn.addEventListener("click", () => {
  dropdown.classList.toggle("hidden");
});
}
export function search() {
  const genres = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western"
};

  const searchBtn = document.querySelector(".search-btn");
  const contain = document.querySelector(".container");
  const trending=document.querySelector(".trending")
  const genre=document.querySelector(".genre")
  const toprated=document.querySelector(".top-rated-alltime")
  const searchtitle=document.querySelector(".search-title")




  async function searchMovies() {
    const query = document.querySelector(".search-input").value;

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=9791679ca1505b194f4ab5e750f06de4&query=${query}`
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = await response.json();
      const result = data.results;

      contain.innerHTML = result.map(movie => `
        <div class="movie">
          <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title || movie.name}">
          <h2>${movie.title || movie.name}</h2>
          <p>Rating: ${movie.vote_average.toFixed(1)}</p>
          <p>Release Date: ${movie.release_date}</p>
          <p>Genre: ${movie.genre_ids.map(id=>genres[id]).join(", ")}</p>
          <button>+ Watchlist</button>
        </div>
      `).join("");

trending.style.display="none"
genre.style.display="none"
toprated.style.display="none"
searchtitle.textContent="Search Results"
      
    } catch (error) {
      console.log(error);
    }
  }

  searchBtn.addEventListener("click", searchMovies);
}
export function login(){
  const user =document.querySelector(".user")
  const dialog= document.querySelector(".login-dialog")
  const closebtn =document.querySelector(".close-btn")
  user.addEventListener("click",()=>{
  dialog.showModal()
})
  closebtn.addEventListener("click",()=>{
    dialog.close()
  })

}