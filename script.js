let books = JSON.parse(localStorage.getItem("books")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

const links = document.querySelectorAll(".sidebar a");
const sections = document.querySelectorAll(".section");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    const target = link.getAttribute("data-section");
    sections.forEach(s => s.classList.remove("active"));
    document.getElementById(target).classList.add("active");
  });
});

document.getElementById("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const category = document.getElementById("category").value;
  const cover = document.getElementById("cover").value || "https://via.placeholder.com/150x200?text=No+Cover";

  books.push({ title, author, category, cover, borrowed: false });
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
  e.target.reset();
});

function renderBooks() {
  const list = document.getElementById("bookList");
  list.innerHTML = "";
  const search = document.getElementById("searchInput").value.toLowerCase();
  const filter = document.getElementById("categoryFilter").value;

  books
    .filter(b => 
      (b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search)) &&
      (filter === "all" || b.category === filter)
    )
    .forEach((book, index) => {
      const card = document.createElement("div");
      card.className = "book-card";
      card.innerHTML = `
        <img src="${book.cover}" alt="${book.title}">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <button onclick="toggleBorrow(${index})">
          ${book.borrowed ? "Return" : "Borrow"}
        </button>
      `;
      list.appendChild(card);
    });
}

function toggleBorrow(index) {
  books[index].borrowed = !books[index].borrowed;
  const action = books[index].borrowed ? "Borrowed" : "Returned";
  history.push(`${action} "${books[index].title}" by ${books[index].author} on ${new Date().toLocaleString()}`);
  localStorage.setItem("books", JSON.stringify(books));
  localStorage.setItem("history", JSON.stringify(history));
  renderBooks();
  renderHistory();
}
function renderHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";
  history.slice().reverse().forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

document.getElementById("searchInput").addEventListener("input", renderBooks);
document.getElementById("categoryFilter").addEventListener("change", renderBooks);

renderBooks();
renderHistory();
