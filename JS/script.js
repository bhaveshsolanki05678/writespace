// ===============================
// 1. PUBLISH ARTICLE
// ===============================

const form = document.getElementById("articleForm");

if (form) {
    const authorInput = document.getElementById("authorName");
    const email = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const loggedUser = users.find(u => u.email === email);

    if (authorInput && loggedUser) {
        authorInput.value = loggedUser.name;
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!loggedUser) {
            alert("Please login first!");
            window.location.href = "login.html";
            return;
        }

        const title = document.getElementById("articleTitle").value.trim();
        const content = document.getElementById("articleContent").value.trim();

        if (!title || !content) {
            alert("Please fill all fields!");
            return;
        }

        const article = {
            title: title,
            author: loggedUser.name,
            authorEmail: loggedUser.email,
            content: content
        };

        const articles = JSON.parse(localStorage.getItem("articles")) || [];
        articles.push(article);

        localStorage.setItem("articles", JSON.stringify(articles));

        alert("Article Published Successfully!");
        window.location.href = "index.html";
    });
}


// ===============================
// 2. SHOW ARTICLES ON HOME PAGE
// ===============================

const articleBox = document.getElementById("publishedArticles");

if (articleBox) {
    const articles = JSON.parse(localStorage.getItem("articles")) || [];

    articleBox.innerHTML = "";

    articles.forEach(function(article, index) {
        const card = document.createElement("div");
        card.className = "article-card";

        const title = document.createElement("h3");
        title.textContent = article.title;

        const author = document.createElement("p");
        author.textContent = "By " + article.author;

        const content = document.createElement("p");
        content.textContent = article.content;

        const readMore = document.createElement("a");
        readMore.textContent = "Read More";
        readMore.href = "article.html?id=" + index;

        card.append(title, author, content, readMore);
        articleBox.appendChild(card);
    });
}


// ===============================
// 3. READ FULL ARTICLE
// ===============================

const fullArticle = document.getElementById("fullArticle");

if (fullArticle) {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const articles = JSON.parse(localStorage.getItem("articles")) || [];
    const article = articles[id];

    if (Number.isInteger(id) && id >= 0 && article) {
        fullArticle.innerHTML = "";

        const title = document.createElement("h1");
        title.textContent = article.title;

        const author = document.createElement("p");
        author.textContent = "By " + article.author;

        const content = document.createElement("p");
        content.textContent = article.content;

        fullArticle.append(title, author, content);
    } else {
        fullArticle.textContent = "Article not found.";
    }
}


// ===============================
// 4. SIGNUP
// ===============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const password = document.getElementById("signupPassword").value;

        if (!name || !email || !password) {
            alert("Please fill all fields!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(user =>
            user.email.toLowerCase() === email
        );

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account Created Successfully!");
        window.location.href = "login.html";
    });
}


// ===============================
// 5. LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(function(u) {
            return u.email.toLowerCase() === email && u.password === password;
        });

        if (user) {
            localStorage.setItem("loggedInUser", user.email);
            alert("Login Successful! Welcome " + user.name);
            window.location.href = "index.html";
        } else {
            alert("Invalid Email or Password!");
        }
    });
}


// ===============================
// 6. PROFILE DETAILS
// ===============================

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

if (profileName && profileEmail) {
    const email = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email);

    if (user) {
        profileName.textContent = user.name;
        profileEmail.textContent = user.email;
    } else {
        profileName.textContent = "Guest User";
        profileEmail.textContent = "Please Login First";
    }
}


// ===============================
// 7. MY ARTICLES
// ===============================

const myArticles = document.getElementById("myArticles");

if (myArticles) {
    const email = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const articles = JSON.parse(localStorage.getItem("articles")) || [];

    const user = users.find(u => u.email === email);

    myArticles.innerHTML = "";

    if (user) {
        const userArticles = articles.filter(function(article) {
            return article.authorEmail === user.email ||
                (!article.authorEmail && article.author === user.name);
        });

        if (userArticles.length === 0) {
            myArticles.textContent = "No articles published yet.";
        } else {
            userArticles.forEach(function(article) {
                const card = document.createElement("div");
                card.className = "article-card";

                const title = document.createElement("h3");
                title.textContent = article.title;

                const content = document.createElement("p");
                content.textContent = article.content;

                card.append(title, content);
                myArticles.appendChild(card);
            });
        }
    } else {
        myArticles.textContent = "Please login first.";
    }
}


// ===============================
// 8. LOGOUT
// ===============================

function logoutUser() {
    localStorage.removeItem("loggedInUser");

    alert("Logout Successful!");
    window.location.href = "login.html";
}


// ===============================
// 9. AUTHOR NAME AUTO-FILL
// ===============================

const authorInput = document.getElementById("authorName");

if (authorInput) {
    const email = localStorage.getItem("loggedInUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email);

    if (user) {
        authorInput.value = user.name;
    }
}

// Allow Logout link to call this function
window.logoutUser = logoutUser;
const resetForm = document.getElementById("resetForm");

if (resetForm) {
    resetForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email")
            .value.trim().toLowerCase();

        const newPassword = document.getElementById("newPassword").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(u =>
            u.email.toLowerCase() === email
        );

        if (!user) {
            alert("Email not registered!");
            return;
        }

        user.password = newPassword;

        localStorage.setItem("users", JSON.stringify(users));

        alert("Password Reset Successful!");

        window.location.href = "login.html";
    });
}
