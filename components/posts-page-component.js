import { USER_POSTS_PAGE } from "../routes.js";
import { renderHeaderComponent } from "./header-component.js";
import { posts, goToPage, user } from "../index.js";
import { likePost } from "../api.js";
import { formatDistance } from "../node_modules/date-fns/formatDistance.js";
import { subDays } from "../node_modules/date-fns/subDays.js";
import { formatDistanceToNow } from "../node_modules/date-fns/formatDistanceToNow.js";
import { ru } from "../node_modules/date-fns/locale/ru.js";

export function renderPostsPageComponent({ appEl }) {
  // @TODO: реализовать рендер постов из api
  console.log("Актуальный список постов:", posts);

  /**
   * @TODO: чтобы отформатировать дату создания поста в виде "19 минут назад"
   * можно использовать https://date-fns.org/v2.29.3/docs/formatDistanceToNow
   */

  const appHtml = posts
    .map((posts) => {
      formatDistance(subDays(new Date(), 3), new Date(), { addSuffix: true });
      const date = posts.createdAt;
      const dateAdd = formatDistanceToNow(date, {
        addSuffix: true,
        locale: ru,
      });

      return `              
      <li class="post">
        <div class="post-header" data-user-id=${posts.user.id}>
            <img src=${posts.user.imageUrl} class="post-header__user-image">
            <p class="post-header__user-name">${posts.user.name}</p>
        </div>
        <div class="post-image-container">
          <img class="post-image" src=${posts.imageUrl}>
        </div>
        <div class="post-likes">
          <button data-post-id=${posts.id} class="like-button">
            <img src="${posts.isLiked ? "./assets/images/like-active.svg" : "./assets/images/like-not-active.svg"}">
          </button>
          <p class="post-likes-text">
            Нравится: <strong>${posts.likes.length}</strong>
          </p>
        </div>
        <p class="post-text">
          <span class="user-name">${posts.user.name}</span>
          ${posts.description}
        </p>
        <p class="post-date">
          ${dateAdd}
        </p>
      </li>`;
    })
    .join("");

  appEl.innerHTML = `<div class="page-container">
                <div class="header-container"></div>
                <ul class="posts">${appHtml}</ul>
                </div>`;

  renderHeaderComponent({
    element: document.querySelector(".header-container"),
  });

  for (let userEl of document.querySelectorAll(".post-header")) {
    userEl.addEventListener("click", () => {
      goToPage(USER_POSTS_PAGE, {
        userId: userEl.dataset.userId,
      });
    });
  }

  for (let lakeEl of document.querySelectorAll(".like-button")) {
    lakeEl.addEventListener("click", () => {
      const postId = lakeEl.dataset.postId;
      console.log(postId);
      const post = posts.find((post) => post.id === postId);

      if (!user || !user._id) {
        alert("Пожалуйста, авторизуйтесь");
        return;
      }

      likePost(postId, post.isLiked)
        .then((data) => {
          const index = posts.findIndex((p) => p.id === postId);
          if (index !== -1) {
            posts[index] = {
              ...posts[index],
              isLiked: !posts[index].isLiked,
              likes: data.post.likes,
            };
          }
        })
        .then(() => {
          renderPostsPageComponent({ appEl });
        });
    });
  }
}
