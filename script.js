
if (groupByUser.checked) {
let grouped = {};
result.forEach((p) => {
if (!grouped[p.userId]) grouped[p.userId] = [];
grouped[p.userId].push(p);
});


result = Object.values(grouped).flat();
}


return result;
}


function render() {
let data = applyTransformers(applySearch(posts));


const start = (page - 1) * limit;
const paginated = data.slice(start, start + limit);


feed.innerHTML = "";


if (paginated.length === 0) {
feed.innerHTML = "<p>No posts found</p>";
return;
}


paginated.forEach((post) => {
const div = document.createElement("div");
div.className = "post";


if (longPosts.checked && post.body.length > 120) {
div.classList.add("highlight");
}


div.innerHTML = `
<h3>${post.title}</h3>
<p>${post.body.slice(0, 100)}...</p>
<small>By ${getAuthorName(post.userId)}</small>
`;


div.addEventListener("click", () => openDetail(post));
feed.appendChild(div);
});


pageInfo.textContent = `Page ${page} of ${Math.ceil(data.length / limit)}`;
}


async function openDetail(post) {
const postComments = comments.filter((c) => c.postId === post.id);


modalBody.innerHTML = `
<h2>${post.title}</h2>
<p><strong>Author:</strong> ${getAuthorName(post.userId)}</p>
<p>${post.body}</p>
<h3>Comments (${postComments.length})</h3>
${postComments.map((c) => `<p><strong>${c.email}:</strong> ${c.body}</p>`).join("")}
`;


modal.classList.remove("hidden");
}


closeModal.addEventListener("click", () => modal.classList.add("hidden"));


prevBtn.onclick = () => {
if (page > 1) page--;
render();
};


nextBtn.onclick = () => {
page++;
render();
};


searchInput.addEventListener("input", debounce(render, 400));
searchMode.addEventListener("change", render);


longPosts.addEventListener("change", render);
hideUser.addEventListener("change", render);
groupByUser.addEventListener("change", render);
sortByComments.addEventListener("change", render);